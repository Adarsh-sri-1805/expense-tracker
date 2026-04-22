import React, { useState } from "react";
import API from "../api";

function AddExpense({ refresh }) {
    const [form, setForm] = useState({
        title: "",
        amount: "",
        category: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/expense", form);
            refresh();
        } catch (err) {
            alert("Error adding expense");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="title" placeholder="Title" onChange={handleChange} required />
            <input name="amount" type="number" placeholder="Amount" onChange={handleChange} required />
            <input name="category" placeholder="Category" onChange={handleChange} required />

            <button>Add Expense</button>
        </form>
    );
}

export default AddExpense;