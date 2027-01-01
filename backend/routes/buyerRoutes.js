import express from "express";
import { getBuyerRiskReport } from "../controllers/buyerController.js";

const router = express.Router();

router.get("/risk-report", getBuyerRiskReport);

export default router;