const express = require("express");
const router = express.Router();
const pool = require("../db");

// Get all bookings
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM bookings");
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Error fetching bookings");
  }
});

module.exports = router;
