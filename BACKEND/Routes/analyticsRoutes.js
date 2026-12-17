import express from "express";
import { getAnalytics } from "../Controllers/analyticsController.js";
import { protect } from "../Middleware/auth.js";
import { Admin } from "../Middleware/Admin.js";

const router = express.Router();

router.get("/", protect, Admin, getAnalytics);

export default router;
