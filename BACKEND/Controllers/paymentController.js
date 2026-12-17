import Razorpay from "razorpay";
import crypto from "node:crypto";
import dotenv from "dotenv";
import Product from "../Model/Product.js";
import Order from "../Model/Order.js";
import sendEmail from "../utils/sendEmail.js";
dotenv.config();

const getRazorpay = () => {
  const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = process.env;
  if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
    return null;
  }

  return {
    client: new Razorpay({
      key_id: RAZORPAY_KEY_ID,
      key_secret: RAZORPAY_KEY_SECRET,
    }),
    keyId: RAZORPAY_KEY_ID,
    secret: RAZORPAY_KEY_SECRET,
  };
};

const normalizeAddress = (address) => {
  const fields = ["fullName", "email", "street", "city", "postalCode", "country"];
  if (!address || fields.some((field) => typeof address[field] !== "string" || !address[field].trim())) {
    return null;
  }

  const normalized = Object.fromEntries(fields.map((field) => [field, address[field].trim()]));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized.email)) {
    return null;
  }

  return normalized;
};

const CreateOrder = async (req, res) => {
  try {
    const razorpay = getRazorpay();
    if (!razorpay) {
      return res.status(503).json({ message: "Payments are not configured on the server" });
    }

    const address = normalizeAddress(req.body.address);
    const items = req.body.items;
    if (!address || !Array.isArray(items) || items.length === 0 || items.length > 50) {
      return res.status(400).json({ message: "Valid delivery details and cart items are required" });
    }

    const quantities = new Map();
    for (const item of items) {
      const productId = String(item?.productId || "");
      const quantity = Number(item?.quantity);
      if (!/^[a-f\d]{24}$/i.test(productId) || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ message: "Cart contains an invalid product or quantity" });
      }
      if (quantities.has(productId)) {
        return res.status(400).json({ message: "Cart contains duplicate products" });
      }
      quantities.set(productId, quantity);
    }

    const products = await Product.find({ _id: { $in: [...quantities.keys()] } });
    if (products.length !== quantities.size) {
      return res.status(400).json({ message: "One or more products are no longer available" });
    }

    let amountInPaise = 0;
    const orderItems = products.map((product) => {
      const quantity = quantities.get(String(product._id));
      const priceInPaise = Math.round(Number(product.price) * 100);
      if (!Number.isFinite(priceInPaise) || priceInPaise < 1 || quantity > product.stock) {
        return null;
      }
      amountInPaise += priceInPaise * quantity;
      return { productId: product._id, quantity, price: priceInPaise / 100 };
    });

    if (orderItems.some((item) => item === null)) {
      return res.status(400).json({ message: "A product is out of stock or has an invalid price" });
    }

    if (!Number.isSafeInteger(amountInPaise) || amountInPaise < 1) {
      return res.status(400).json({ message: "Order total is invalid" });
    }

    const options = {
      amount: amountInPaise,
      currency: "INR",
      receipt: crypto.randomBytes(10).toString("hex"),
    };

    const paymentOrder = await razorpay.client.orders.create(options);
    await Order.create({
      user: req.user._id,
      items: orderItems,
      totalAmount: amountInPaise / 100,
      address,
      paymentId: paymentOrder.id,
      razorpayOrderId: paymentOrder.id,
      paymentStatus: "pending",
    });

    res.status(201).json({
      order: paymentOrder,
      keyId: razorpay.keyId,
      items: orderItems,
    });
  } catch (error) {
    console.error("Payment order creation failed:", error);
    res.status(500).json({ message: error.message || "Unable to create payment order" });
  }
};

const VerifyPayment = async (req, res) => {
  try {
    const razorpay = getRazorpay();
    if (!razorpay) {
      return res.status(503).json({ message: "Payments are not configured on the server" });
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: "Payment verification details are incomplete" });
    }

    const order = await Order.findOne({
      razorpayOrderId: razorpay_order_id,
      user: req.user._id,
    });
    if (!order) {
      return res.status(404).json({ message: "Payment order not found" });
    }
    if (order.paymentStatus === "paid") {
      if (order.paymentId === razorpay_payment_id) {
        return res.status(200).json({ message: "Payment already verified", orderId: order._id });
      }
      return res.status(409).json({ message: "This order has already been paid" });
    }

    const expectedSignature = crypto
      .createHmac("sha256", razorpay.secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");
    const expectedBuffer = Buffer.from(expectedSignature, "hex");
    const receivedBuffer = Buffer.from(String(razorpay_signature), "hex");
    if (
      !/^[a-f\d]{64}$/i.test(String(razorpay_signature)) ||
      expectedBuffer.length !== receivedBuffer.length ||
      !crypto.timingSafeEqual(expectedBuffer, receivedBuffer)
    ) {
      return res.status(400).json({ message: "Invalid payment signature" });
    }

    let payment = await razorpay.client.payments.fetch(razorpay_payment_id);
    const expectedAmount = Math.round(order.totalAmount * 100);
    if (
      payment.order_id !== razorpay_order_id ||
      payment.amount !== expectedAmount ||
      payment.currency !== "INR"
    ) {
      return res.status(400).json({ message: "Payment details do not match this order" });
    }

    if (payment.status === "authorized") {
      payment = await razorpay.client.payments.capture(razorpay_payment_id, expectedAmount, "INR");
    }
    if (payment.status !== "captured") {
      return res.status(400).json({ message: "Payment has not been captured" });
    }

    order.paymentId = razorpay_payment_id;
    order.paymentStatus = "paid";
    await order.save();

    try {
      const total = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
      }).format(order.totalAmount);
      await sendEmail(
        order.address.email || req.user.email,
        "Orvexa order confirmation",
        `Your order ${order._id} is confirmed. Total paid: ${total}.`,
      );
    } catch (emailError) {
      console.error("Order confirmation email failed:", emailError);
    }

    res.status(200).json({ message: "Payment verified successfully", orderId: order._id });
  } catch (error) {
    console.error("Payment verification failed:", error);
    res.status(500).json({ message: error.message || "Unable to verify payment" });
  }
};

export { CreateOrder, VerifyPayment };
