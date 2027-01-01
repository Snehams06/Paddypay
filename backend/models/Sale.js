
import mongoose from "mongoose";

const saleSchema = new mongoose.Schema(
    {
        farmer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Farmer",
            required: [true, "Farmer is required"]
        },

        buyer: {
            type: String,
            required: [true, "Buyer name is required"],
            trim: true
        },

        quantity: {
            type: Number,
            required: [true, "Quantity is required"],
            min: [1, "Quantity must be greater than zero"]
        },

        pricePerKg: {
            type: Number,
            required: [true, "Price per kg is required"],
            min: [0.01, "Price must be greater than zero"]
        },

        totalAmount: {
            type: Number,
            required: true,
            min: 0
        },

        amountReceived: {
            type: Number,
            default: 0,
            min: 0
        },

        pendingAmount: {
            type: Number,
            required: true,
            min: 0
        },

        saleDate: {
            type: Date,
            default: Date.now
        },

        dueDate: {
    type: Date,
    required: true
}
    },
    {
        timestamps: true
    }
);

const Sale = mongoose.model("Sale", saleSchema);

export default Sale;
