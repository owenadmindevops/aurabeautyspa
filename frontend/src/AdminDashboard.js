import { useEffect, useState } from "react";

function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);

  // Fetch bookings
  useEffect(() => {
    async function fetchBookings() {
      const response = await fetch("http://localhost:5000/api/bookings");
      const data = await response.json();
      setBookings(data);
    }
    fetchBookings();
  }, []);

  // Fetch payments
  useEffect(() => {
    async function fetchPayments() {
      const response = await fetch("http://localhost:5000/api/payments");
      const data = await response.json();
      setPayments(data);
    }
    fetchPayments();
  }, []);

  async function approveBooking(id) {
    const response = await fetch(`http://localhost:5000/api/bookings/${id}/approve`, {
      method: "PUT"
    });
    const data = await response.json();
    setBookings(bookings.map(b => b.id === id ? data.booking : b));
  }

  async function rejectBooking(id) {
    const response = await fetch(`http://localhost:5000/api/bookings/${id}/reject`, {
      method: "PUT"
    });
    const data = await response.json();
    setBookings(bookings.map(b => b.id === id ? data.booking : b));
  }

  return (
    <div style={{ padding: "20px" }}>
      <h3>Admin Dashboard</h3>

      {/* Bookings Table */}
      <h4>Bookings</h4>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Service</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(b => (
            <tr key={b.id}>
              <td>{b.name}</td>
              <td>{b.phone}</td>
              <td>{b.service}</td>
              <td>{new Date(b.date).toLocaleString()}</td>
              <td>{b.amount}</td>
              <td>{b.status}</td>
              <td>
                {b.status === "pending" && (
                  <>
                    <button onClick={() => approveBooking(b.id)}>Approve</button>
                    <button onClick={() => rejectBooking(b.id)}>Reject</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Payments Table */}
      <h4 style={{ marginTop: "30px" }}>Payments</h4>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Phone</th>
            <th>Amount</th>
            <th>Transaction ID</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {payments.map(p => (
            <tr key={p.id}>
              <td>{p.booking_id}</td>
              <td>{p.phone}</td>
              <td>{p.amount}</td>
              <td>{p.transaction_id}</td>
              <td>{p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
