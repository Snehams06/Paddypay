
import express from "express";
import { getFarmerReport } from "../controllers/reportController.js";

const router = express.Router();

// Get financial report for a specific farmer
router.get("/farmer/:farmerId", getFarmerReport);

export default router;
