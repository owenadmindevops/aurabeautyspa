import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Services from "./Services";
import BookingForm from "./BookingForm";
import PaymentForm from "./PaymentForm";
import ConfirmationPage from "./ConfirmationPage";
import Footer from "./Footer";
import Splash from "./Splash";

function App() {
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(null);
  const [payment, setPayment] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Splash timer
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleBookingSubmit = (data) => {
    setBooking(data);
  };

  const handlePaymentSubmit = (data) => {
    setPayment(data);
    setShowConfirmation(true);
  };

  const handleConfirm = () => {
    alert("Booking and payment confirmed! Thank you.");
    setBooking(null);
    setPayment(null);
    setShowConfirmation(false);
  };

  const handleEdit = () => {
    setShowConfirmation(false);
  };

  if (loading) {
    return <Splash />;
  }

  return (
    <div>
      <Navbar />
      <Hero />
      {!showConfirmation ? (
        <>
          <section id="services">
            <Services />
          </section>
          <section id="booking">
            <BookingForm onBookingSubmit={handleBookingSubmit} />
          </section>
          <section id="payments">
            <PaymentForm onPaymentSubmit={handlePaymentSubmit} />
          </section>
        </>
      ) : (
        <ConfirmationPage
          booking={booking}
          payment={payment}
          onConfirm={handleConfirm}
          onEdit={handleEdit}
        />
      )}
      <Footer />
    </div>
  );
}

export default App;
