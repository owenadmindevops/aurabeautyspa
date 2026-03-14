import React, { useState, useEffect } from "react";

function PaymentForm() {
  const [formData, setFormData] = useState({
    booking_id: "",
    amount: "",
    method: "",
    status: "unpaid"
  });

  const [bookings, setBookings] = useState([]);

  // Fetch bookings from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/bookings")
      .then((res) => res.json())
      .then((data) => setBookings(data))
      .catch((err) => console.error("Error fetching bookings:", err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert("Payment submitted successfully!");
        setFormData({
          booking_id: "",
          amount: "",
          method: "",
          status: "unpaid"
        });
      } else {
        alert("Failed to submit payment.");
      }
    } catch (error) {
      console.error("Error submitting payment:", error);
      alert("Error connecting to server.");
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto", padding: "20px" }}>
      <h2>Make a Payment</h2>
      <form onSubmit={handleSubmit}>
        {/* Dropdown for booking selection */}
        <select
          name="booking_id"
          value={formData.booking_id}
          onChange={handleChange}
          required
          style={{ display: "block", margin: "10px 0", width: "100%" }}
        >
          <option value="">Select Booking</option>
          {bookings.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name} - {b.service} on {b.date}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
          required
          style={{ display: "block", margin: "10px 0", width: "100%" }}
        />

        <select
          name="method"
          value={formData.method}
          onChange={handleChange}
          required
          style={{ display: "block", margin: "10px 0", width: "100%" }}
        >
          <option value="">Select Payment Method</option>
          <option value="cash">Cash</option>
          <option value="mpesa">M-Pesa</option>
          <option value="card">Card</option>
        </select>

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#f4c2c2",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Submit Payment
        </button>
      </form>
    </div>
  );
}

export default PaymentForm;
