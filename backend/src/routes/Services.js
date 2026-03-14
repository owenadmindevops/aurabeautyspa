const express = require("express");
const router = express.Router();
const pool = require("../db");

// Get all services
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM services ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Add a new service
router.post("/", async (req, res) => {
  try {
    const { name, price, description } = req.body;
    const result = await pool.query(
      "INSERT INTO services (name, price, description) VALUES ($1,$2,$3) RETURNING *",
      [name, price, description]
    );
    res.json({ success: true, service: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Update a service
router.put("/:id", async (req, res) => {
  try {
    const { name, price, description } = req.body;
    const result = await pool.query(
      "UPDATE services SET name=$1, price=$2, description=$3 WHERE id=$4 RETURNING *",
      [name, price, description, req.params.id]
    );
    res.json({ success: true, service: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Delete a service
router.delete("/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM services WHERE id=$1", [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
