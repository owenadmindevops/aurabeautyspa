import React from "react";

function Hero() {
  return (
    <section
      id="home"
      style={{
        backgroundImage: "url('/pictures/spa-hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        textAlign: "center",
        padding: "120px 20px",
        minHeight: "400px"
      }}
    >
      <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>
        Welcome to Aura Beauty Spa
      </h1>
      <p style={{ fontSize: "20px", marginBottom: "30px" }}>
        Relax, rejuvenate, and glow with our premium services.
      </p>
      <button
        style={{
          padding: "12px 24px",
          fontSize: "18px",
          backgroundColor: "#f4c2c2",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
        onClick={() =>
          document
            .getElementById("services")
            .scrollIntoView({ behavior: "smooth" })
        }
      >
        Book Now
      </button>
    </section>
  );
}

export default Hero;
