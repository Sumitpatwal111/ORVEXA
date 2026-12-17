import mongoose from 'mongoose';
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,

    },
    price: {
      type: Number,
      required: true,
    },
    image: {
      type: String,   
  },
    category: {
      type: String,
      required: true, 
    },
    stock: {
      type: Number,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    ratings: {
      type: Number,
      default: 0,
  },
  numberOfReviews: {
      type: Number,
      default: 0,
  },

    }


);


export default mongoose.model('Product', productSchema);