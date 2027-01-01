
import React, { useEffect, useMemo, useState } from "react";
import API from "../services/api";

function Reports() {
    const [farmers, setFarmers] = useState([]);
    const [selectedFarmer, setSelectedFarmer] = useState("");
    const [report, setReport] = useState(null);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        API.get("/farmers")
            .then((response) => {
                setFarmers(response.data.data || []);
            })
            .catch(() => setError("Unable to load farmers."));
    }, []);

    const fetchReport = async (farmerId) => {
        setSelectedFarmer(farmerId);
        setReport(null);
        setSearch("");
        setStatusFilter("All");
        setError("");

        if (!farmerId) return;

        try {
            setLoading(true);
            const response = await API.get(`/reports/farmer/${farmerId}`);
            setReport(response.data.data);
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load report.");
        } finally {
            setLoading(false);
        }
    };

    const money = (amount) =>
        `₹${Number(amount || 0).toLocaleString("en-IN", {
            maximumFractionDigits: 2
        })}`;

    const filteredSales = useMemo(() => {
        if (!report) return [];

        return report.sales.filter((sale) => {
            const matchesSearch = sale.buyer
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === "All" ||
                (statusFilter === "Overdue" && sale.overdue) ||
                sale.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [report, search, statusFilter]);

    const summary = report?.summary;

    return (
        <div className="report-page">
            <div className="report-heading">
                <div>
                    <h1>Financial Intelligence</h1>
                    <p>Track farmer earnings, collections and outstanding payments.</p>
                </div>

                <select
                    value={selectedFarmer}
                    onChange={(e) => fetchReport(e.target.value)}
                >
                    <option value="">Select Farmer</option>
                    {farmers.map((farmer) => (
                        <option key={farmer._id} value={farmer._id}>
                            {farmer.name} - {farmer.village}
                        </option>
                    ))}
                </select>
            </div>

            {error && <p className="report-error">{error}</p>}

            {loading && <h3>Generating financial report...</h3>}

            {!selectedFarmer && !loading && (
                <div className="report-empty">
                    <h2>Select a Farmer</h2>
                    <p>Choose a farmer to view their financial performance.</p>
                </div>
            )}

            {report && !loading && (
                <>
                    <div className="farmer-profile">
                        <div>
                            <h2>{report.farmer.name}</h2>
                            <p>
                                {report.farmer.phone} | {report.farmer.village},{" "}
                                {report.farmer.district}
                            </p>
                        </div>
                        <span>Farmer Financial Report</span>
                    </div>

                    <div className="report-cards">
                        <div className="report-card">
                            <p>Total Sales</p>
                            <h2>{money(summary.totalSales)}</h2>
                        </div>

                        <div className="report-card received">
                            <p>Amount Received</p>
                            <h2>{money(summary.totalReceived)}</h2>
                        </div>

                        <div className="report-card pending">
                            <p>Outstanding Balance</p>
                            <h2>{money(summary.totalPending)}</h2>
                        </div>

                        <div className="report-card overdue">
                            <p>Overdue Amount (7+ days)</p>
                            <h2>{money(summary.overdueAmount)}</h2>
                        </div>
                    </div>

                    <div className="collection-panel">
                        <div className="collection-heading">
                            <h3>Payment Collection Progress</h3>
                            <strong>{summary.collectionPercentage}%</strong>
                        </div>

                        <div className="progress-track">
                            <div
                                className="progress-fill"
                                style={{
                                    width: `${Math.min(
                                        summary.collectionPercentage,
                                        100
                                    )}%`
                                }}
                            />
                        </div>

                        <p>
                            {money(summary.totalReceived)} collected out of{" "}
                            {money(summary.totalSales)}
                        </p>
                    </div>

                    <div className="report-alerts">
                        <div>
                            <h3>{summary.paidSalesCount}</h3>
                            <p>Fully Paid Sales</p>
                        </div>
                        <div>
                            <h3>{summary.partiallyPaidSalesCount}</h3>
                            <p>Partially Paid</p>
                        </div>
                        <div>
                            <h3>{summary.pendingSalesCount}</h3>
                            <p>Pending Sales</p>
                        </div>
                        <div>
                            <h3>{summary.overdueSalesCount}</h3>
                            <p>Overdue Sales</p>
                        </div>
                    </div>

                    <div className="sales-report">
                        <div className="sales-report-heading">
                            <div>
                                <h2>Sales & Payment History</h2>
                                <p>Search and filter individual transactions.</p>
                            </div>

                            <input
                                type="text"
                                placeholder="Search buyer..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="All">All Status</option>
                                <option value="Paid">Paid</option>
                                <option value="Partially Paid">Partially Paid</option>
                                <option value="Pending">Pending</option>
                                <option value="Overdue">Overdue</option>
                            </select>
                        </div>

                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Buyer</th>
                                        <th>Quantity</th>
                                        <th>Total</th>
                                        <th>Received</th>
                                        <th>Pending</th>
                                        <th>Age</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredSales.map((sale) => (
                                        <tr key={sale._id}>
                                            <td>{sale.buyer}</td>
                                            <td>{sale.quantity} kg</td>
                                            <td>{money(sale.totalAmount)}</td>
                                            <td>{money(sale.amountReceived)}</td>
                                            <td>{money(sale.pendingAmount)}</td>
                                            <td>{sale.daysSinceSale} days</td>
                                            <td>
                                                <span className={`status-pill ${
                                                    sale.overdue
                                                        ? "status-overdue"
                                                        : `status-${sale.status
                                                            .toLowerCase()
                                                            .replaceAll(" ", "-")}`
                                                }`}>
                                                    {sale.overdue
                                                        ? "Overdue"
                                                        : sale.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}

                                    {filteredSales.length === 0 && (
                                        <tr>
                                            <td colSpan="7">
                                                No matching sales found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default Reports;
