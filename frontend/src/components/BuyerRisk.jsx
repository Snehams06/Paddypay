
import React, { useEffect, useState } from "react";
import API from "../services/api";

const BuyerRisk = () => {
    const [report, setReport] = useState([]);
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBuyerRisk = async () => {
            try {
                const response = await API.get("/buyers/risk-report");
                setReport(response.data.data);
                setSummary(response.data.summary);
            } catch (err) {
                setError("Unable to load buyer risk report.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchBuyerRisk();
    }, []);

    if (loading) return <h2>Loading buyer risk report...</h2>;
    if (error) return <p>{error}</p>;

    const formatCurrency = (amount) =>
        `₹${Number(amount).toLocaleString("en-IN", {
            maximumFractionDigits: 2
        })}`;

    return (
        <div className="buyer-risk-page">
            <h1>Buyer Payment Risk Analysis</h1>
            <p>Monitor buyers with outstanding farmer payments.</p>

            <div className="report-cards">
                <div className="report-card">
                    <h3>Buyers with Outstanding</h3>
                    <h2>{summary.buyersWithOutstanding}</h2>
                </div>

                <div className="report-card">
                    <h3>Total Outstanding</h3>
                    <h2>{formatCurrency(summary.totalOutstanding)}</h2>
                </div>

                <div className="report-card">
                    <h3>High Risk Buyers</h3>
                    <h2>{summary.highRiskBuyers}</h2>
                </div>
            </div>

            <h2>Buyer-wise Outstanding Details</h2>

            {report.length === 0 ? (
                <p>No buyers have outstanding payments.</p>
            ) : (
                <div className="report-table-container">
                    <table className="report-table">
                        <thead>
                            <tr>
                                <th>Buyer</th>
                                <th>Total Sales</th>
                                <th>Received</th>
                                <th>Outstanding</th>
                                <th>Unpaid Sales</th>
                                <th>Oldest Pending (Days)</th>
                                <th>Risk Level</th>
                            </tr>
                        </thead>

                        <tbody>
                            {report.map((buyer, index) => (
                                <tr key={index}>
                                    <td>{buyer.buyer}</td>
                                    <td>{formatCurrency(buyer.totalSales)}</td>
                                    <td>{formatCurrency(buyer.totalReceived)}</td>
                                    <td>{formatCurrency(buyer.totalPending)}</td>
                                    <td>{buyer.unpaidSalesCount}</td>
                                    <td>{buyer.daysPending}</td>
                                    <td>
                                        <span className={`status-badge ${buyer.riskLevel.toLowerCase()}`}>
                                            {buyer.riskLevel}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default BuyerRisk;
