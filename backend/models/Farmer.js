
import mongoose from "mongoose";

const farmerSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Farmer name is required"],
            trim: true
        },
        phone: {
            type: String,
            required: [true, "Phone number is required"],
            unique: true,
            match: [/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number"]
        },
        village: {
            type: String,
            required: [true, "Village is required"],
            trim: true
        },
        district: {
            type: String,
            required: [true, "District is required"],
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const Farmer = mongoose.model("Farmer", farmerSchema);

export default Farmer;
