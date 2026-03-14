import React from "react";

function Splash() {
  return (
    <div
      style={{
        backgroundColor: "#f4c2c2",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#333"
      }}
    >
      <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>
        Aura Beauty Spa
      </h1>
      <p style={{ fontSize: "20px" }}>Loading your experience...</p>
    </div>
  );
}

export default Splash;
