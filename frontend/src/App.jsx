
import React, { useState } from "react";
import "./App.css";

import Dashboard from "./components/Dashboard";
import Farmers from "./components/Farmers";
import Sales from "./components/Sales";
import Payments from "./components/Payments";
import Reports from "./components/Reports";
import BuyerRisk from "./components/BuyerRisk";

function App() {
    const [activePage, setActivePage] = useState("Dashboard");

    const menuItems = [
        { name: "Dashboard", icon: "▦" },
        { name: "Farmers", icon: "♧" },
        { name: "Sales", icon: "🌾" },
        { name: "Payments", icon: "₹" },
        { name: "Reports", icon: "▤" },
        { name: "Buyer Risk", icon: "◈" }
    ];

    const renderPage = () => {
        switch (activePage) {
            case "Dashboard": return <Dashboard />;
            case "Farmers": return <Farmers />;
            case "Sales": return <Sales />;
            case "Payments": return <Payments />;
            case "Reports": return <Reports />;
            case "Buyer Risk": return <BuyerRisk />;
            default: return <Dashboard />;
        }
    };

    return (
        <div className="app-layout">

            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">🌾</div>
                    <div>
                        <h2 className="logo">PaddyPay</h2>
                        <span>SMART FARM MANAGEMENT</span>
                    </div>
                </div>

                <div className="sidebar-label">WORKSPACE</div>

                <nav className="sidebar-nav">
                    {menuItems.map((item) => (
                        <button
                            key={item.name}
                            className={`nav-button ${
                                activePage === item.name ? "active" : ""
                            }`}
                            onClick={() => setActivePage(item.name)}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span>{item.name}</span>
                            {activePage === item.name && (
                                <span className="nav-indicator">●</span>
                            )}
                        </button>
                    ))}
                </nav>

                <div className="sidebar-bottom">
                    <div className="sidebar-note">
                        <span>🌱</span>
                        <p>Empowering farmers with transparent payments.</p>
                    </div>
                    <div className="sidebar-footer">
                        PaddyPay © 2027
                    </div>
                </div>
            </aside>

            <main className="main-content">
                <header className="topbar">
                    <div>
                        <span className="topbar-eyebrow">PADDYPAY WORKSPACE</span>
                        <h2>{activePage}</h2>
                    </div>

                    <div className="topbar-right">
                        <span className="system-status">
                            <span className="status-dot"></span>
                            Management Portal
                        </span>
                        <div className="profile-icon">P</div>
                    </div>
                </header>

                <section className="page-content">
                    {renderPage()}
                </section>

                <footer className="main-footer">
                    PaddyPay · Farmer Sales & Payment Tracking System
                </footer>
            </main>

        </div>
    );
}

export default App;
