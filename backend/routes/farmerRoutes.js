
import express from "express";

import {
    addFarmer,
    getFarmers
} from "../controllers/farmerController.js";

const router = express.Router();

// Register a farmer
router.post("/", addFarmer);

// Get all farmers
router.get("/", getFarmers);

export default router;
