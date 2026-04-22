const express = require("express");
const Expense = require("../models/Expense");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// ADD EXPENSE
router.post("/expense", auth, async (req, res) => {
    try {
        const { title, amount, category } = req.body;

        const expense = new Expense({
            user: req.user,
            title,
            amount,
            category
        });

        await expense.save();
        res.json(expense);

    } catch (err) {
        res.status(500).send("Server Error");
    }
});

// GET EXPENSES
router.get("/expenses", auth, async (req, res) => {
    try {
        const expenses = await Expense.find({ user: req.user });
        res.json(expenses);
    } catch (err) {
        res.status(500).send("Server Error");
    }
});

module.exports = router;