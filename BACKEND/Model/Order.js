import mongoose from "mongoose";
 const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },

  items: [

    {
    
      productId: {  
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Product",
    },
    quantity: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },

  }
  
],

totalAmount: {
  type: Number,
  required: true,
},
address: {
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: false,
  },
  postalCode: {
  type: String,
  required: true,
  },
  city: {
  type: String,
  required: true,
  },
   street: {
  type: String,
  required: true,
  },
  country: {
  type: String,
  required: true,
  },

},

paymentId: {
  type: String,
  required: true,
},
razorpayOrderId: {
  type: String,
  unique: true,
  sparse: true,
},
paymentStatus: {
  type: String,
  enum: ["pending", "paid"],
  default: "pending",
},
status: {
  type: String,
  enum: ["pending", "shipped", "delivered", "cancelled"],
  default: "pending",
},
 }

 )

 export default mongoose.model("Order", orderSchema);