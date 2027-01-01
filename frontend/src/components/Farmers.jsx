
import React, { useEffect, useState } from "react";
import API from "../services/api";

const Farmers = () => {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        village: "",
        district: ""
    });

    const [farmers, setFarmers] = useState([]);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    const fetchFarmers = async () => {
        try {
            const response = await API.get("/farmers");
            setFarmers(response.data.data || []);
        } catch (error) {
            console.error("Fetch Farmers Error:", error);
        }
    };

    useEffect(() => {
        fetchFarmers();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setMessageType("");

        try {
            const response = await API.post("/farmers", form);

            setMessage(
                response.data.message || "Farmer registered successfully!"
            );
            setMessageType("success");

            setForm({
                name: "",
                phone: "",
                village: "",
                district: ""
            });

            await fetchFarmers();

        } catch (error) {
            console.error("Registration Error:", error);

            setMessage(
                error.response?.data?.message ||
                "Failed to register farmer. Please try again."
            );
            setMessageType("error");
        }
    };

    return (
        <div>
            <h1>Farmer Registration</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Farmer Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="tel"
                    name="phone"
                    placeholder="10-digit Phone Number"
                    value={form.phone}
                    onChange={handleChange}
                    pattern="[6-9][0-9]{9}"
                    maxLength="10"
                    required
                />

                <input
                    type="text"
                    name="village"
                    placeholder="Village"
                    value={form.village}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="district"
                    placeholder="District"
                    value={form.district}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Register Farmer
                </button>
            </form>

            {message && (
                <p style={{
                    color: messageType === "success" ? "green" : "red"
                }}>
                    {message}
                </p>
            )}

            <h2>Registered Farmers</h2>

            {farmers.map((farmer) => (
                <div key={farmer._id}>
                    <h3>{farmer.name}</h3>
                    <p>Phone: {farmer.phone}</p>
                    <p>Village: {farmer.village}</p>
                    <p>District: {farmer.district}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default Farmers;
