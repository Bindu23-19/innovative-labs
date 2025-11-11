import React from "react";
import computerImg from "../assets/computer.jpg"; 

export default function Page4() {
  return (
    <section
      id="page4-section"
      style={{
        minHeight: "100vh",         
        padding: "40px 20px",
        background: "linear-gradient(135deg,rgb(195, 225, 221),rgb(203, 208, 222))",
        display: "flex",
        alignItems: "center",      
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          gap: "3rem",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: "0 0 40%", display: "flex", alignItems: "center" }}>
          <img
            src={computerImg}
            alt="Computer"
            style={{
              width: "100%",
              maxHeight: "80vh",
              objectFit: "contain",
              borderRadius: "10px",
            }}
          />
        </div>
        <div
          style={{
            flex: "1",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center", 
            alignItems: "flex-end",  
          }}
        >
          <h1 style={{ margin: "0 0 1rem 0" }}>Top Companies Trust Innovative Labs</h1>
          <h1 style={{ margin: "0 0 1rem 0" }}>For Hiring Software Developers</h1>
          <p style={{ margin: "0 0 1.5rem 0", maxWidth: "500px" }}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, max-content)",
              gap: "1rem",
              justifyContent: "end", 
            }}
          >
            <div>• Client-centric approach</div>
            <div>• Agile adaptability</div>
            <div>• typesetting industry</div>
            <div>• Best-in-class project management</div>
            <div>• Time-zone compatibility</div>
            <div>• Lorem Ipsum</div>
          </div>
        </div>
      </div>
    </section>
  );
}