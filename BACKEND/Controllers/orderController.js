import Order from "../Model/Order.js";
import sendEmail from "../utils/sendEmail.js";

export const createOrder = async (req, res) => {
  try {
    const { items, totalAmount, address, paymentId } = req.body;

    if (!items || items.length === 0 || !totalAmount || !address || !paymentId) {
      return res.status(400).json({ message: "Invalid Order Data" });
    }
    const order = new Order({
      user: req.user._id,
      items,
      totalAmount,
      address,
      paymentId,
    });
    await order.save();
    await sendEmail(
      req.user.email,
      "Order Confirmation",
      `Your order with ID ${order._id} has been successfully placed. Total Amount: INR ${totalAmount}.`
    );

    res.status(201).json({ message: "Order created successfully", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// GET all orders (Admin only)
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
       .populate("items.productId");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// GET orders for the logged-in user

export const myOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      
      .populate("items.productId", "name price");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["pending", "shipped", "delivered", "cancelled"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid order status" });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    await order.save();
    res.json({ order, message: "Order status updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export default {
  createOrder,
  myOrders,
  getAllOrders,
  updateOrderStatus,
};
