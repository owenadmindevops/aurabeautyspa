import React from "react";

export default function Booking() {
  return (
    <section id="booking" style={{ padding: "2rem" }}>
      <h2>Book a Session</h2>
      <form>
        <label>Name:</label>
        <input type="text" required />
        
        <label>Phone:</label>
        <input type="tel" required />
        
        <label>Service:</label>
        <select>
          <option>Nail Care</option>
          <option>Massage Therapy</option>
          <option>Body Scrubbing</option>
          <option>Hairdressing</option>
          <option>Perfume Refill</option>
        </select>
        
        <label>Date:</label>
        <input type="date" required />
        
        <button type="submit">Proceed to Payment</button>
      </form>
    </section>
  );
}
