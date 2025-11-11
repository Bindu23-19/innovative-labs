import React from "react";
import bgImage from "../assets/meeting-dark.jpg"; 

export default function Page3() {
  return (
    <section
      id="page3-section"
      style={{
        minHeight: "100vh",
        padding: "80px 0",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#fff",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "flex-start",
          gap: "3rem",
          flexDirection: "row-reverse",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <button className="btn-Eng">English Speaking Programmers ↗</button>
          <button className="btn-Eng">Technical expertise ↗</button>
          <button className="btn-Eng">Quality assurance ↗</button>
          <button className="btn-Eng">Innovative ecosystem ↗</button>
          <button className="btn-Eng">Cultural alignment ↗</button>
        </div>

        <div style={{ flex: 1, padding: "20px" }}>
        <h1 style={{ marginBottom: "1rem" }}>Why Hire Software Developers in India?</h1>
        </div>
      </div>
    </section>
  );
}
