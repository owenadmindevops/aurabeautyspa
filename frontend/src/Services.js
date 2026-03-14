import React from "react";
  const services = [
    { 
      name: "Massage Therapy", 
      price: "2000 KES", 
      description: "Relaxing full body massage.", 
      image: "/pictures/massage therapy.jpg" 
    },
    { 
      name: "Facial Treatment", 
      price: "1500 KES", 
      description: "Deep cleansing and rejuvenation.", 
      image: "/pictures/facial treatment.jpg" 
    },
    { 
      name: "Manicure & Pedicure", 
      price: "5500 KES", 
      description: "Nail care and polish.", 
      image: "/pictures/manicure and pedicure.jpg" 
    },
    { 
      name: "Hair Styling", 
      price: "2500 KES", 
      description: "Professional hair styling.", 
      image: "/pictures/hairstyles.jpg" 
    }
  ];
 function Services() {
  return (
    <section style={{ padding: "20px"}}>
      <h2>Our Services</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "40px" }}>
        {services.map((s, i) => (
          <div key={i} style={{ 
            background: "#47474dff", 
            border: "1px solid #ddd", 
            borderRadius: "6px", 
            width: "220px", 
            padding: "10px" 
          }}>
            <img 
              src={s.image} 
              alt={s.name} 
              style={{ width: "100%", height: "140px", objectFit: "cover", borderRadius: "6px" }} 
            />
            <h4>{s.name}</h4>
            <p>{s.description}</p>
            <p><strong>{s.price}</strong></p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
