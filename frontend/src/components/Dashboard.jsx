
import React, { useCallback, useEffect, useState } from "react";
import API from "../services/api";
import MonthlyChart from "./MonthlyChart";

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [lastUpdated, setLastUpdated] = useState(null);
    const [refreshing, setRefreshing] = useState(false);

    const fetchDashboard = useCallback(async (manual = false) => {
        try {
            if (manual) setRefreshing(true);

            const response = await API.get("/dashboard");

            if (!response.data.success) {
                throw new Error("Dashboard data unavailable");
            }

            setStats(response.data.data);
            setLastUpdated(new Date());
            setError("");
        } catch (err) {
            console.error("Dashboard API Error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to refresh dashboard data."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchDashboard();

        const interval = setInterval(() => {
            fetchDashboard();
        }, 30000);

        return () => clearInterval(interval);
    }, [fetchDashboard]);

    const formatCurrency = (value) =>
        `₹${Number(value || 0).toLocaleString("en-IN", {
            maximumFractionDigits: 2
        })}`;

    if (loading) {
        return (
            <div className="dashboard-loading">
                <div className="loading-spinner"></div>
                <p>Preparing your financial overview...</p>
            </div>
        );
    }

    if (!stats) {
        return (
            <div className="dashboard-error">
                <h3>Dashboard unavailable</h3>
                <p>{error || "No dashboard data available."}</p>
                <button onClick={() => fetchDashboard(true)}>
                    Try Again
                </button>
            </div>
        );
    }

    const totalSales = Number(stats.totalSales || 0);
    const totalReceived = Number(stats.totalReceived || 0);
    const totalPending = Number(stats.totalPending || 0);
    const totalFarmers = Number(stats.totalFarmers || 0);
    const totalPayments = Number(stats.totalPayments || 0);

    const collectionRate = totalSales > 0
        ? Math.min(100, Math.max(0, (totalReceived / totalSales) * 100))
        : 0;

    const cards = [
        {
            title: "Total Farmers",
            value: totalFarmers.toLocaleString("en-IN"),
            description: "Registered farmers",
            icon: "♧",
            className: "farmers"
        },
        {
            title: "Total Sales",
            value: formatCurrency(totalSales),
            description: "Recorded paddy sales",
            icon: "🌾",
            className: "sales"
        },
        {
            title: "Amount Collected",
            value: formatCurrency(totalReceived),
            description: "Payments received",
            icon: "↗",
            className: "received"
        },
        {
            title: "Outstanding Balance",
            value: formatCurrency(totalPending),
            description: "Amount yet to collect",
            icon: "₹",
            className: "pending"
        }
    ];

    return (
        <div className="dashboard-page">

            {/* Welcome section */}
            <section className="dashboard-welcome">
                <div>
                    <span className="dashboard-eyebrow">
                        FINANCIAL OVERVIEW
                    </span>
                    <h1>Welcome to PaddyPay 👋</h1>
                    <p>
                        Monitor farmer sales, track collections and
                        manage outstanding payments in one place.
                    </p>
                </div>

                <div className="dashboard-refresh">
                    <div className="live-indicator">
                        <span></span> Auto refresh: 30 sec
                    </div>

                    <button
                        className="refresh-button"
                        onClick={() => fetchDashboard(true)}
                        disabled={refreshing}
                    >
                        {refreshing ? "Refreshing..." : "↻ Refresh"}
                    </button>

                    {lastUpdated && (
                        <small>
                            Updated at {lastUpdated.toLocaleTimeString("en-IN")}
                        </small>
                    )}
                </div>
            </section>

            {error && (
                <div className="dashboard-warning">
                    {error} Showing the last successfully loaded figures.
                </div>
            )}

            {/* Financial KPI cards */}
            <section className="dashboard-cards">
                {cards.map((card) => (
                    <article
                        className={`dashboard-card dashboard-${card.className}`}
                        key={card.title}
                    >
                        <div className="dashboard-card-top">
                            <span>{card.title}</span>
                            <div className="dashboard-icon">
                                {card.icon}
                            </div>
                        </div>

                        <h2>{card.value}</h2>
                        <p>{card.description}</p>
                    </article>
                ))}
            </section>

            {/* Collection performance */}
            <section className="collection-overview">
                <div className="collection-main">
                    <div className="section-heading">
                        <div>
                            <span className="dashboard-eyebrow">
                                COLLECTION PERFORMANCE
                            </span>
                            <h2>Payment Collection</h2>
                        </div>
                        <span className="collection-percentage">
                            {collectionRate.toFixed(1)}%
                        </span>
                    </div>

                    <div className="collection-progress">
                        <div
                            className="collection-progress-fill"
                            style={{ width: `${collectionRate}%` }}
                        ></div>
                    </div>

                    <div className="collection-legend">
                        <span>
                            <i className="legend-received"></i>
                            Received: {formatCurrency(totalReceived)}
                        </span>
                        <span>
                            <i className="legend-pending"></i>
                            Pending: {formatCurrency(totalPending)}
                        </span>
                    </div>
                </div>

                <div className="collection-side">
                    <div>
                        <span>Payment Records</span>
                        <h2>{totalPayments}</h2>
                        <small>Total recorded transactions</small>
                    </div>
                    <div className="collection-side-icon">₹</div>
                </div>
            </section>

            {/* Financial attention panel */}
            <section className="dashboard-attention">
                <div className="attention-icon">
                    {totalPending > 0 ? "!" : "✓"}
                </div>

                <div>
                    <h3>
                        {totalPending > 0
                            ? "Outstanding payments need attention"
                            : "All recorded sales are fully collected"}
                    </h3>
                    <p>
                        {totalPending > 0
                            ? `${formatCurrency(totalPending)} remains to be collected from recorded sales.`
                            : "There is currently no outstanding balance in your sales records."}
                    </p>
                </div>
            </section>

            {/* Existing actual monthly chart */}
            <MonthlyChart />

            <p className="dashboard-data-note">
                Figures are calculated from recorded farmer sales and payments.
                Dashboard refreshes automatically every 30 seconds.
            </p>
        </div>
    );
};

export default Dashboard;
