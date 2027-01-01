
import mongoose from "mongoose";
import Sale from "../models/Sale.js";
import Farmer from "../models/Farmer.js";

// Create a new paddy sale
export const addSale = async (req, res) => {
    try {
        const { farmer, buyer, quantity, pricePerKg } = req.body;

        // Check required fields
        if (
            !farmer ||
            !buyer ||
            quantity === undefined ||
            pricePerKg === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "All sale fields are required"
            });
        }

        // Validate farmer ID
        if (!mongoose.Types.ObjectId.isValid(farmer)) {
            return res.status(400).json({
                success: false,
                message: "Invalid farmer ID"
            });
        }

        // Validate quantity and price
        const qty = Number(quantity);
        const price = Number(pricePerKg);

        if (!Number.isFinite(qty) || qty <= 0) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be greater than zero"
            });
        }

        if (!Number.isFinite(price) || price <= 0) {
            return res.status(400).json({
                success: false,
                message: "Price per kg must be greater than zero"
            });
        }

        // Check farmer exists
        const farmerExists = await Farmer.findById(farmer);

        if (!farmerExists) {
            return res.status(404).json({
                success: false,
                message: "Farmer not found"
            });
        }

        // Calculate total amount
        const totalAmount = qty * price;

        const sale = await Sale.create({
            farmer,
            buyer: buyer.trim(),
            quantity: qty,
            pricePerKg: price,
            totalAmount,
            amountReceived: 0,
            pendingAmount: totalAmount
        });

        return res.status(201).json({
            success: true,
            message: "Paddy sale recorded successfully",
            data: sale
        });

    } catch (error) {
        console.error("Add Sale Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to record sale"
        });
    }
};

// Get all sales with search and filters
export const getSales = async (req, res) => {
    try {
        const { buyer, farmer, status } = req.query;

        const filter = {};

        if (buyer) {
            filter.buyer = {
                $regex: buyer,
                $options: "i"
            };
        }

        if (farmer) {
            if (!mongoose.Types.ObjectId.isValid(farmer)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid farmer ID"
                });
            }

            filter.farmer = farmer;
        }

        if (status === "Paid") {
            filter.pendingAmount = 0;
        } else if (status === "Pending") {
            filter.amountReceived = 0;
        } else if (status === "Partially Paid") {
            filter.amountReceived = { $gt: 0 };
            filter.pendingAmount = { $gt: 0 };
        } else if (status) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment status"
            });
        }

        const sales = await Sale.find(filter)
            .populate("farmer", "name phone village district")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: sales.length,
            data: sales
        });

    } catch (error) {
        console.error("Get Sales Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch sales"
        });
    }
};
