
import Farmer from "../models/Farmer.js";
import Sale from "../models/Sale.js";
import Payment from "../models/Payment.js";

export const getDashboardStats = async (req, res) => {
    try {
        const totalFarmers = await Farmer.countDocuments();
        const totalPayments = await Payment.countDocuments();

        const salesStats = await Sale.aggregate([
            {
                $group: {
                    _id: null,
                    totalSales: { $sum: "$totalAmount" },
                    totalReceived: { $sum: "$amountReceived" },
                    totalPending: { $sum: "$pendingAmount" },
                    totalSalesRecords: { $sum: 1 }
                }
            }
        ]);

        const stats = salesStats[0] || {
            totalSales: 0,
            totalReceived: 0,
            totalPending: 0,
            totalSalesRecords: 0
        };

        return res.status(200).json({
            success: true,
            data: {
                totalFarmers,
                ...stats,
                totalPayments
            }
        });

    } catch (error) {
        console.error("Dashboard Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics"
        });
    }
};
