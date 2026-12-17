import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import connectDB from './db.js'; 
import userRoutes from './Routes/user.js';
import productRoutes from './Routes/productRoute.js';
import orderRoutes from './Routes/orderRoutes.js';
import paymentRoutes from './Routes/paymentRoutes.js';
import analyticsRoutes from './Routes/analyticsRoutes.js';

dotenv.config();

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

connectDB();

// Middleware
app.use(cors(
  {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true, // Allow credentials (cookies, authorization headers, etc.)

  }
));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.send('Orvexa is running successfully!');
});
// User Routes
app.use('/api/auth',userRoutes);
//product routes
app.use('/api/products', productRoutes);
//order routes
app.use('/api/orders', orderRoutes);
// payment routes

app.use('/api/payments', paymentRoutes);

//analytics routes
app.use('/api/analytics', analyticsRoutes);

if (process.env.NODE_ENV === 'production') {
  const frontendBuild = path.resolve(__dirname, '../frontend/build');
  app.use(express.static(frontendBuild));
  app.get('/{*path}', (req, res) => {
    res.sendFile(path.join(frontendBuild, 'index.html'));
  });
}
 
// Start the server

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});