import React from "react";
import client1 from "../assets/client1.jpg";
import client2 from "../assets/client2.jpg";
import client3 from "../assets/client3.jpg";
import client4 from "../assets/client4.jpg";

export default function Page6() {
  const clients = [
    { name: "Emily Johnson", image: client1 },
    { name: "David Smith", image: client2 },
    { name: "Sophia Martinez", image: client3 },
    { name: "James Wilson", image: client4 },
  ];

  return (
    <section
      id="page6-section"
      style={{
        padding: "80px 20px",
        background: "linear-gradient(135deg,rgb(195, 225, 221),rgb(203, 208, 222))",
        textAlign: "center",
      }}
    >
      <div className="container">
        <h1 style={{ marginBottom: "10px" }}>
          What Our Clients Have to Say About Us
        </h1>
        <p style={{ color: "#555", marginBottom: "50px" }}>
          Hear from our happy clients who trusted us with their software
          development needs.
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "3rem",
          }}
        >
          {clients.map((client, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "180px",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                }}
              >
                <img
                  src={client.image}
                  alt={client.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "50%",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "35px",
                    height: "35px",
                    background: "rgba(0, 0, 0, 0.6)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      color: "white",
                      fontSize: "16px",
                      fontWeight: "bold",
                    }}
                  >
                    ▶
                  </span>
                </div>
              </div>
              <h3 style={{ marginTop: "15px", fontSize: "1rem", color: "#222" }}>
                {client.name}
              </h3>
              <div style={{ marginTop: "8px" }}>
                {"★".repeat(4)}
                <span style={{ color: "#ccc" }}>★</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
