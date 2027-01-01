
import React, { useEffect, useState } from "react";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from "recharts";
import API from "../services/api";

const MonthlyChart = () => {
    const [data, setData] = useState([]);
    const [year, setYear] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const response = await API.get("/analytics/monthly");
                setData(response.data.data);
                setYear(response.data.year);
            } catch (err) {
                setError("Unable to load monthly analytics.");
            } finally {
                setLoading(false);
            }
        };

        fetchAnalytics();
    }, []);

    if (loading) return <p>Loading analytics...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="monthly-chart">
            <h2>Monthly Financial Analytics - {year}</h2>
            <p>Compare paddy sales, received payments and outstanding balances.</p>

            <ResponsiveContainer width="100%" height={350}>
                <BarChart data={data} margin={{ top: 20, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis
                        tickFormatter={(value) =>
                            `₹${value >= 1000 ? `${value / 1000}k` : value}`
                        }
                    />
                    <Tooltip
                        formatter={(value) =>
                            `₹${Number(value).toLocaleString("en-IN")}`
                        }
                    />
                    <Legend />
                    <Bar dataKey="sales" name="Total Sales" fill="#287d43" />
                    <Bar dataKey="received" name="Received" fill="#3498db" />
                    <Bar dataKey="pending" name="Pending" fill="#e6a23c" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default MonthlyChart;
