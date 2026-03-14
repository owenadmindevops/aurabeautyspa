import React from "react";
function Footer() {
  return (
    <footer style={{ background: "#b565a7", color: "white", padding: "20px", marginTop: "40px" }}>
      <h3>Contact Us</h3>
      <p>📍 Aura Beauty Spa, Nakuru, Kenya</p>
      <p>📞 Phone: +254 712 345 678</p>
      <p>✉️ Email: info@aurabeautyspa.com</p>

      <div style={{ marginTop: "15px" }}>
        <iframe
          title="Aura Beauty Spa Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127644.123456789!2d36.066!3d-0.303!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18299b123456789%3A0xabcdef123456789!2sNakuru%2C%20Kenya!5e0!3m2!1sen!2ske!4v1670000000000"
          width="100%"
          height="250"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

      <p style={{ marginTop: "15px" }}>© 2026 Aura Beauty Spa. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
