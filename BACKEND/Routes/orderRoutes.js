import express from "express";
import {
  createOrder,
  myOrders,
  getAllOrders,
  
  updateOrderStatus,
} from "../Controllers/orderController.js";
import { protect } from "../Middleware/auth.js";
import { Admin } from "../Middleware/Admin.js";
 
const router = express.Router();

router.route("/").post(protect, createOrder).get(protect, Admin, getAllOrders);
router.route("/myOrders").get(protect, myOrders);
router.route("/:id/status").put(protect, Admin, updateOrderStatus);

export default router;