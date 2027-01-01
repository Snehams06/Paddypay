
import React, { useEffect, useState } from "react";
import API from "../services/api";

const Sales = () => {
    const [farmers, setFarmers] = useState([]);
    const [sales, setSales] = useState([]);

    const [form, setForm] = useState({
        farmer: "",
        buyer: "",
        quantity: "",
        pricePerKg: ""
    });

    const [buyerSearch, setBuyerSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [message, setMessage] = useState("");

    const totalAmount =
        Number(form.quantity) * Number(form.pricePerKg);

    const fetchFarmers = async () => {
        try {
            const response = await API.get("/farmers");
            setFarmers(response.data.data);
        } catch (error) {
            setMessage("Unable to load farmers");
        }
    };

    const fetchSales = async () => {
        try {
            const response = await API.get("/sales", {
                params: {
                    buyer: buyerSearch || undefined,
                    status: statusFilter || undefined
                }
            });

            setSales(response.data.data);
        } catch (error) {
            setMessage("Unable to load sales");
        }
    };

    useEffect(() => {
        fetchFarmers();
    }, []);

    useEffect(() => {
        fetchSales();
    }, [buyerSearch, statusFilter]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const response = await API.post("/sales", {
                ...form,
                quantity: Number(form.quantity),
                pricePerKg: Number(form.pricePerKg)
            });

            setMessage(response.data.message);

            setForm({
                farmer: "",
                buyer: "",
                quantity: "",
                pricePerKg: ""
            });

            setBuyerSearch("");
            setStatusFilter("");
            await fetchSales();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Failed to record sale"
            );
        }
    };

    return (
        <div>
            <h1>Record Paddy Sale</h1>

            <form onSubmit={handleSubmit}>
                <select
                    name="farmer"
                    value={form.farmer}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Farmer</option>

                    {farmers.map((farmer) => (
                        <option key={farmer._id} value={farmer._id}>
                            {farmer.name} - {farmer.village}
                        </option>
                    ))}
                </select>

                <input
                    type="text"
                    name="buyer"
                    placeholder="Buyer Name"
                    value={form.buyer}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="quantity"
                    placeholder="Quantity in KG"
                    value={form.quantity}
                    onChange={handleChange}
                    min="1"
                    step="any"
                    required
                />

                <input
                    type="number"
                    name="pricePerKg"
                    placeholder="Price per KG"
                    value={form.pricePerKg}
                    onChange={handleChange}
                    min="0.01"
                    step="any"
                    required
                />

                <h3>Total Amount: ₹{totalAmount.toFixed(2)}</h3>

                <button type="submit">Record Sale</button>
            </form>

            {message && <p>{message}</p>}

            <h2>Sales History</h2>

            <input
                type="text"
                placeholder="Search by buyer name..."
                value={buyerSearch}
                onChange={(e) => setBuyerSearch(e.target.value)}
            />

            <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
            >
                <option value="">All Payment Status</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Partially Paid">Partially Paid</option>
            </select>

            {sales.length === 0 ? (
                <p>No sales records found.</p>
            ) : (
                sales.map((sale) => (
                    <div className="dashboard-card" key={sale._id}>
                        <h3>{sale.buyer}</h3>

                        <p>Farmer: {sale.farmer?.name || "Unknown"}</p>
                        <p>Quantity: {sale.quantity} KG</p>
                        <p>Price per KG: ₹{sale.pricePerKg}</p>
                        <p>Total: ₹{sale.totalAmount}</p>
                        <p>Received: ₹{sale.amountReceived}</p>
                        <p>Pending: ₹{sale.pendingAmount}</p>

                        <p>
                            Status: {
                                sale.pendingAmount === 0
                                    ? "Paid"
                                    : sale.amountReceived === 0
                                        ? "Pending"
                                        : "Partially Paid"
                            }
                        </p>
                    </div>
                ))
            )}
        </div>
    );
};

export default Sales;
