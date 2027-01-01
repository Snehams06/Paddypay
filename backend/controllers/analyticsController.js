
import Sale from "../models/Sale.js";

export const getMonthlyAnalytics = async (req, res) => {
    try {
        const currentYear = new Date().getFullYear();

        const analytics = await Sale.aggregate([
            {
                $match: {
                    saleDate: {
                        $gte: new Date(`${currentYear}-01-01T00:00:00.000Z`),
                        $lt: new Date(`${currentYear + 1}-01-01T00:00:00.000Z`)
                    }
                }
            },
            {
                $group: {
                    _id: { $month: "$saleDate" },
                    totalSales: { $sum: "$totalAmount" },
                    totalReceived: { $sum: "$amountReceived" },
                    totalPending: { $sum: "$pendingAmount" }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        const monthNames = [
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ];

        const monthlyData = monthNames.map((month, index) => {
            const record = analytics.find(
                (item) => item._id === index + 1
            );

            return {
                month,
                sales: record?.totalSales || 0,
                received: record?.totalReceived || 0,
                pending: record?.totalPending || 0
            };
        });

        return res.status(200).json({
            success: true,
            year: currentYear,
            data: monthlyData
        });

    } catch (error) {
        console.error("Analytics Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch monthly analytics"
        });
    }
};
