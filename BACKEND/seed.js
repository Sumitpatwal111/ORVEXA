import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './db.js';
import Product from './Model/Product.js';

dotenv.config();

const products = [
  {
    id: '67a100000000000000000001',
    name: 'Auralite Wireless Headphones',
    description: 'Comfortable over-ear headphones with rich sound and a foldable design for everyday listening.',
    price: 6499,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    category: 'Audio',
    stock: 24,
  },
  {
    id: '67a100000000000000000002',
    name: 'Tempo Everyday Watch',
    description: 'A clean, versatile wristwatch with a simple dial that works from weekdays to weekends.',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    category: 'Accessories',
    stock: 18,
  },
  {
    id: '67a100000000000000000003',
    name: 'Luma Desk Light',
    description: 'A compact, adjustable desk lamp that brings focused light to your workspace or reading nook.',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    category: 'Home',
    stock: 31,
  },
  {
    id: '67a100000000000000000004',
    name: 'Keyform Compact Keyboard',
    description: 'A space-saving keyboard with a comfortable layout for work, study, and everyday browsing.',
    price: 4499,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    category: 'Tech',
    stock: 16,
  },
  {
    id: '67a100000000000000000005',
    name: 'Roam Daily Backpack',
    description: 'A lightweight everyday backpack with room for your essentials, commute, or weekend plans.',
    price: 3999,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    category: 'Accessories',
    stock: 22,
  },
  {
    id: '67a100000000000000000006',
    name: 'Pulse Portable Speaker',
    description: 'A portable Bluetooth speaker with a compact profile for music at home or on the go.',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
    category: 'Audio',
    stock: 27,
  },
];

try {
  await connectDB();

  const result = await Product.bulkWrite(
    products.map(({ id, ...product }) => ({
      updateOne: {
        filter: { _id: new mongoose.Types.ObjectId(id) },
        update: { $set: product },
        upsert: true,
      },
    })),
  );

  console.log(
    `Seeded ${result.upsertedCount} new products; updated ${result.modifiedCount} existing seed products.`,
  );
} catch (error) {
  console.error('Product seeding failed:', error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
