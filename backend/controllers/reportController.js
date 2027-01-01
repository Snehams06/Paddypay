
import mongoose from "mongoose";
import Farmer from "../models/Farmer.js";
import Sale from "../models/Sale.js";

export const getFarmerReport = async (req, res) => {
    try {
        const { farmerId } = req.params;

        // Validate farmer ID
        if (!mongoose.Types.ObjectId.isValid(farmerId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid farmer ID"
            });
        }

        // Find farmer details
        const farmer = await Farmer.findById(farmerId)
            .select("name phone village district");

        if (!farmer) {
            return res.status(404).json({
                success: false,
                message: "Farmer not found"
            });
        }

        // Fetch farmer's sales
        const sales = await Sale.find({ farmer: farmerId })
            .sort({ saleDate: -1 })
            .lean();

        const today = new Date();
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(today.getDate() - 7);

        // Calculate financial summary
        const summary = sales.reduce(
            (result, sale) => {
                const total = Number(sale.totalAmount) || 0;
                const received = Number(sale.amountReceived) || 0;
                const pending = Number(sale.pendingAmount) || 0;

                result.totalSales += total;
                result.totalReceived += received;
                result.totalPending += pending;

                if (pending > 0) {
                    result.pendingSalesCount++;

                    const saleDate = new Date(sale.saleDate);

                    if (saleDate < sevenDaysAgo) {
                        result.overdueAmount += pending;
                        result.overdueSalesCount++;
                    }
                }

                if (pending === 0) {
                    result.paidSalesCount++;
                } else if (received > 0) {
                    result.partiallyPaidSalesCount++;
                }

                return result;
            },
            {
                totalSales: 0,
                totalReceived: 0,
                totalPending: 0,
                overdueAmount: 0,
                overdueSalesCount: 0,
                pendingSalesCount: 0,
                paidSalesCount: 0,
                partiallyPaidSalesCount: 0
            }
        );

        // Collection percentage
        summary.collectionPercentage =
            summary.totalSales > 0
                ? Number(
                    ((summary.totalReceived / summary.totalSales) * 100)
                        .toFixed(2)
                )
                : 0;

        // Round financial values
        [
            "totalSales",
            "totalReceived",
            "totalPending",
            "overdueAmount"
        ].forEach((key) => {
            summary[key] = Number(summary[key].toFixed(2));
        });

        // Add payment status and overdue information to each sale
        const detailedSales = sales.map((sale) => {
            const pending = Number(sale.pendingAmount) || 0;
            const saleDate = new Date(sale.saleDate);

            let status = "Paid";

            if (pending > 0 && Number(sale.amountReceived) > 0) {
                status = "Partially Paid";
            } else if (pending > 0) {
                status = "Pending";
            }

            const overdue =
                pending > 0 && saleDate < sevenDaysAgo;

            return {
                ...sale,
                status,
                overdue,
                daysSinceSale: Math.max(
                    0,
                    Math.floor(
                        (today - saleDate) / (1000 * 60 * 60 * 24)
                    )
                )
            };
        });

        return res.status(200).json({
            success: true,
            message: "Farmer financial report generated successfully",
            data: {
                farmer,
                summary,
                sales: detailedSales
            }
        });

    } catch (error) {
        console.error("Farmer Report Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to generate farmer report"
        });
    }
};
