const express = require("express");
const router = express.Router();
const pool = require("../db");

// Get all payments
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM payments ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Add a new payment (manual entry or M-Pesa callback)
router.post("/", async (req, res) => {
  try {
    const { booking_id, phone, amount, transaction_id, status } = req.body;
    const result = await pool.query(
      "INSERT INTO payments (booking_id, phone, amount, transaction_id, status) VALUES ($1,$2,$3,$4,$5) RETURNING *",
      [booking_id, phone, amount, transaction_id, status || "pending"]
    );
    res.json({ success: true, payment: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Update payment status
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const result = await pool.query(
      "UPDATE payments SET status=$1 WHERE id=$2 RETURNING *",
      [status, req.params.id]
    );
    res.json({ success: true, payment: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
