import React from "react";

function Navbar() {
  const buttonStyle = {
    padding: "10px 20px",
    margin: "0 10px",
    backgroundColor: "#f4c2c2",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "background-color 0.3s"
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "center",
        background: "#fff",
        padding: "15px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      <button
        style={buttonStyle}
        onClick={() =>
          document.getElementById("home").scrollIntoView({ behavior: "smooth" })
        }
      >
        Home
      </button>
      <button
        style={buttonStyle}
        onClick={() =>
          document
            .getElementById("services")
            .scrollIntoView({ behavior: "smooth" })
        }
      >
        Services
      </button>
      <button
        style={buttonStyle}
        onClick={() =>
          document
            .getElementById("booking")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      >
        Booking
      </button>
      <button
        style={buttonStyle}
        onClick={() =>
          document
            .getElementById("payments")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      >
        Payments
      </button>
    </nav>
  );
}

export default Navbar;
