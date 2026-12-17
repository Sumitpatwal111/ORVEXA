import Order from "../Model/Order.js";
import Product from "../Model/Product.js";
import User from "../Model/User.js";

const getAnalytics = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments({});
    const totalProducts = await Product.countDocuments({});
    const totalUsers = await User.countDocuments({ role: "user" });
    const orders = await Order.find({}).populate(
      "items.productId",
      "name price",
    );

    const totalRevenue = await orders.reduce(
      (acc, order) => acc + order.totalAmount,
      0,
    );

    res.status(200).json({
      totalOrders,
      totalProducts,
      totalUsers,
      revenue: totalRevenue,
    });
  } catch (error) {
    console.error("Error fetching analytics:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export { getAnalytics };
