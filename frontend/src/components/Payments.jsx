
import React, { useEffect, useState } from "react";
import API from "../services/api";

const Payments = () => {
    const [sales, setSales] = useState([]);
    const [payments, setPayments] = useState([]);

    const [form, setForm] = useState({
        sale: "",
        amount: "",
        paymentMethod: "UPI",
        notes: ""
    });

    const [message, setMessage] = useState("");

    const fetchData = async () => {
        try {
            const salesResponse = await API.get("/sales");
            const paymentsResponse = await API.get("/payments");

            setSales(salesResponse.data.data);
            setPayments(paymentsResponse.data.data);
        } catch (error) {
            setMessage("Unable to load payment data");
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const selectedSale = sales.find(
        (sale) => sale._id === form.sale
    );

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
            const response = await API.post("/payments", {
                ...form,
                amount: Number(form.amount)
            });

            setMessage(response.data.message);

            setForm({
                sale: "",
                amount: "",
                paymentMethod: "UPI",
                notes: ""
            });

            fetchData();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Failed to record payment"
            );
        }
    };

    return (
        <div>
            <h1>Payment Management</h1>

            <form onSubmit={handleSubmit}>
                <select
                    name="sale"
                    value={form.sale}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Sale</option>

                    {sales
                        .filter((sale) => sale.pendingAmount > 0)
                        .map((sale) => (
                            <option key={sale._id} value={sale._id}>
                                {sale.buyer} - Pending ₹{sale.pendingAmount}
                            </option>
                        ))}
                </select>

                {selectedSale && (
                    <div>
                        <p>Buyer: {selectedSale.buyer}</p>
                        <p>Total Amount: ₹{selectedSale.totalAmount}</p>
                        <p>Already Received: ₹{selectedSale.amountReceived}</p>
                        <p>Remaining Balance: ₹{selectedSale.pendingAmount}</p>
                    </div>
                )}

                <input
                    type="number"
                    name="amount"
                    placeholder="Payment Amount"
                    value={form.amount}
                    onChange={handleChange}
                    min="0.01"
                    step="any"
                    max={selectedSale?.pendingAmount}
                    required
                />

                <select
                    name="paymentMethod"
                    value={form.paymentMethod}
                    onChange={handleChange}
                    required
                >
                    <option value="UPI">UPI</option>
                    <option value="Cash">Cash</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                </select>

                <input
                    type="text"
                    name="notes"
                    placeholder="Payment Notes"
                    value={form.notes}
                    onChange={handleChange}
                />

                <button type="submit">
                    Record Payment
                </button>
            </form>

            {message && <p>{message}</p>}

            <h2>Payment History</h2>

            {payments.map((payment) => (
                <div key={payment._id}>
                    <h3>₹{payment.amount}</h3>
                    <p>Buyer: {payment.sale?.buyer || "Unknown"}</p>
                    <p>Method: {payment.paymentMethod}</p>
                    <p>Notes: {payment.notes || "No notes"}</p>
                    <p>
                        Date: {new Date(payment.paymentDate).toLocaleDateString()}
                    </p>
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default Payments;
