const express = require("express");
const cors = require("cors");
const pool = require("./db"); // your PostgreSQL connection

const app = express();
app.use(cors());
app.use(express.json());

// GET all bookings
app.get("/api/bookings", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM bookings");
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Error fetching bookings");
  }
});

// POST a new booking
app.post("/api/bookings", async (req, res) => {
  const { name, phone, service, date, amount } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO bookings (name, phone, service, date, amount) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [name, phone, service, date, amount]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Error saving booking");
  }
});

// POST a payment
app.post("/api/payments", async (req, res) => {
  const { booking_id, amount, method, status } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO payments (booking_id, amount, method, status) VALUES ($1, $2, $3, $4) RETURNING *",
      [booking_id, amount, method, status]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Error saving payment");
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
