import React from "react";

function ConfirmationPage({ booking, payment, onConfirm, onEdit }) {
  if (!booking || !payment) {
    return (
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h2>No details to confirm</h2>
        <p>Please complete a booking and payment first.</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
      <h2>Confirm Your Details</h2>
      <div style={{ border: "1px solid #ccc", padding: "15px", marginBottom: "20px" }}>
        <h3>Booking Details</h3>
        <p><strong>Name:</strong> {booking.name}</p>
        <p><strong>Phone:</strong> {booking.phone}</p>
        <p><strong>Service:</strong> {booking.service}</p>
        <p><strong>Date:</strong> {booking.date}</p>
        <p><strong>Amount:</strong> {booking.amount}</p>
      </div>

      <div style={{ border: "1px solid #ccc", padding: "15px", marginBottom: "20px" }}>
        <h3>Payment Details</h3>
        <p><strong>Booking ID:</strong> {payment.booking_id}</p>
        <p><strong>Amount:</strong> {payment.amount}</p>
        <p><strong>Method:</strong> {payment.method}</p>
        <p><strong>Status:</strong> {payment.status}</p>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button
          onClick={onEdit}
          style={{
            padding: "10px 20px",
            backgroundColor: "#ccc",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Edit
        </button>
        <button
          onClick={onConfirm}
          style={{
            padding: "10px 20px",
            backgroundColor: "#f4c2c2",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Confirm & Submit
        </button>
      </div>
    </div>
  );
}

export default ConfirmationPage;
