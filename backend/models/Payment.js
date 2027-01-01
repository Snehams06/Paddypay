
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
    {
        sale: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Sale",
            required: true
        },

        amount: {
            type: Number,
            required: [true, "Payment amount is required"],
            min: [0.01, "Payment must be greater than zero"]
        },

        paymentMethod: {
            type: String,
            enum: ["Cash", "UPI", "Bank Transfer"],
            required: [true, "Payment method is required"]
        },

        paymentDate: {
            type: Date,
            default: Date.now
        },

        notes: {
            type: String,
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
