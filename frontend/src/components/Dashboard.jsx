import React, { useEffect, useState } from "react";
import API from "../api";
import AddExpense from "./AddExpense";

function Dashboard() {
    const [expenses, setExpenses] = useState([]);

    const fetchExpenses = async () => {
        try {
            const res = await API.get("/expenses");
            setExpenses(res.data);
        } catch (err) {
            alert("Unauthorized - login again");
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    return (
        <div>
            <h2>Dashboard</h2>

            <AddExpense refresh={fetchExpenses} />

            <ul>
                {expenses.map((exp) => (
                    <li key={exp._id}>
                        {exp.title} - ₹{exp.amount} ({exp.category})
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Dashboard;