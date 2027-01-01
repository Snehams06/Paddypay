
import mongoose from "mongoose";
import Sale from "../models/Sale.js";
import Payment from "../models/Payment.js";

// Record a payment using MongoDB transaction
export const addPayment = async (req, res) => {
    const session = await mongoose.startSession();

    try {
        const { sale, amount, paymentMethod, notes } = req.body;

        if (!sale || amount === undefined || !paymentMethod) {
            return res.status(400).json({
                success: false,
                message: "Sale, amount and payment method are required"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(sale)) {
            return res.status(400).json({
                success: false,
                message: "Invalid sale ID"
            });
        }

        const paymentAmount = Number(amount);

        if (!Number.isFinite(paymentAmount) || paymentAmount <= 0) {
            return res.status(400).json({
                success: false,
                message: "Payment amount must be greater than zero"
            });
        }

        const validMethods = ["Cash", "UPI", "Bank Transfer"];

        if (!validMethods.includes(paymentMethod)) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment method"
            });
        }

        let result;

        await session.withTransaction(async () => {
            const saleData = await Sale.findById(sale).session(session);

            if (!saleData) {
                const error = new Error("Sale not found");
                error.statusCode = 404;
                throw error;
            }

            if (paymentAmount > saleData.pendingAmount) {
                const error = new Error(
                    `Payment exceeds pending balance of ₹${saleData.pendingAmount}`
                );
                error.statusCode = 400;
                throw error;
            }

            const [payment] = await Payment.create(
                [{
                    sale,
                    amount: paymentAmount,
                    paymentMethod,
                    notes
                }],
                { session }
            );

            saleData.amountReceived += paymentAmount;
            saleData.pendingAmount -= paymentAmount;

            await saleData.save({ session });

            result = {
                payment,
                amountReceived: saleData.amountReceived,
                pendingAmount: saleData.pendingAmount,
                status: saleData.pendingAmount === 0
                    ? "Paid"
                    : "Partially Paid"
            };
        });

        return res.status(201).json({
            success: true,
            message: "Payment recorded successfully",
            data: result
        });

    } catch (error) {
        console.error("Add Payment Error:", error.message);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Failed to record payment"
        });

    } finally {
        await session.endSession();
    }
};

// Get payment history
export const getPayments = async (req, res) => {
    try {
        const payments = await Payment.find()
            .populate("sale")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: payments.length,
            data: payments
        });

    } catch (error) {
        console.error("Get Payments Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch payments"
        });
    }
};
