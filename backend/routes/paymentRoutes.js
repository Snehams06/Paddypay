
import express from "express";

import {
    addPayment,
    getPayments
} from "../controllers/paymentController.js";

const router = express.Router();

// Record a payment
router.post("/", addPayment);

// Get payment history
router.get("/", getPayments);

export default router;
