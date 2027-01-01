
import Sale from "../models/Sale.js";

export const getBuyerRiskReport = async (req, res) => {
    try {
        const buyerReports = await Sale.aggregate([
            {
                $match: {
                    pendingAmount: { $gt: 0 }
                }
            },
            {
                $group: {
                    _id: {
                        $toLower: { $trim: { input: "$buyer" } }
                    },
                    buyer: { $first: "$buyer" },
                    totalSales: { $sum: "$totalAmount" },
                    totalReceived: { $sum: "$amountReceived" },
                    totalPending: { $sum: "$pendingAmount" },
                    unpaidSalesCount: { $sum: 1 },
                    oldestUnpaidSale: { $min: "$saleDate" }
                }
            },
            {
                $sort: {
                    totalPending: -1
                }
            }
        ]);

        const today = new Date();

        const reports = buyerReports.map((buyer) => {
            const daysPending = Math.max(
                0,
                Math.floor(
                    (today - new Date(buyer.oldestUnpaidSale)) /
                    (1000 * 60 * 60 * 24)
                )
            );

            let riskLevel = "Low";

            if (daysPending > 30) {
                riskLevel = "High";
            } else if (daysPending > 7) {
                riskLevel = "Medium";
            }

            return {
                ...buyer,
                daysPending,
                riskLevel
            };
        });

        const summary = {
            buyersWithOutstanding: reports.length,
            totalOutstanding: reports.reduce(
                (sum, buyer) => sum + buyer.totalPending,
                0
            ),
            highRiskBuyers: reports.filter(
                (buyer) => buyer.riskLevel === "High"
            ).length
        };

        return res.status(200).json({
            success: true,
            summary,
            data: reports
        });

    } catch (error) {
        console.error("Buyer Risk Report Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to generate buyer risk report"
        });
    }
};
