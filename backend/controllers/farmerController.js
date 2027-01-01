
import Farmer from "../models/Farmer.js";

// Register a new farmer
export const addFarmer = async (req, res) => {
    try {
        const { name, phone, village, district } = req.body;

        const farmer = await Farmer.create({
            name,
            phone,
            village,
            district
        });

        res.status(201).json({
            success: true,
            message: "Farmer registered successfully",
            data: farmer
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Phone number already registered"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to register farmer"
        });
    }
};

// Get all farmers
export const getFarmers = async (req, res) => {
    try {
        const farmers = await Farmer.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: farmers.length,
            data: farmers
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch farmers"
        });
    }
};
