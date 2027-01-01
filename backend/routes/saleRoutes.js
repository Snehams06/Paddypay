
import express from "express";

import {
    addSale,
    getSales
} from "../controllers/saleController.js";

const router = express.Router();

// Record a new paddy sale
router.post("/", addSale);

// Get all paddy sales
router.get("/", getSales);

export default router;
