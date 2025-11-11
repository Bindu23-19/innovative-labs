import React from "react";
import qualificationIcon from "../assets/qualification.png";
import backgroundIcon from "../assets/background.png";
import teamIcon from "../assets/team.jpg";
import verificationIcon from "../assets/verification.png";

export default function Page5() {
  const steps = [
    {
      icon: qualificationIcon,
      title: "Qualification",
      desc: "We ensure every candidate meets the required skills and experience.",
    },
    {
      icon: backgroundIcon,
      title: "Background Verification",
      desc: "All developers undergo thorough background and reference checks.",
    },
    {
      icon: teamIcon,
      title: "Team Requirements",
      desc: "We match candidates perfectly with your project needs.",
    },
    {
      icon: verificationIcon,
      title: "Final Review",
      desc: "Only top candidates are approved after a final quality check.",
    },
  ];

  return (
    <section
      id="page5-section"
      style={{
        padding: "80px 20px",
        background: "linear-gradient(135deg,rgb(195, 225, 221),rgb(203, 208, 222))",
        textAlign: "center",
      }}
    >
      <div className="container">
        <h1>Our Hiring Process</h1>
        <p style={{ marginBottom: "50px" }}>
          Content placeholder for Our Hiring Process.
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "3rem",
          }}
        >
          {steps.map((step, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                maxWidth: "200px",
              }}
            >
              <div
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  background: "#e0e0e0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px",
                }}
              >
                <img
                  src={step.icon}
                  alt={step.title}
                  style={{ width: "50%", height: "50%" }}
                />
              </div>
              <h3>{step.title}</h3>
              <p style={{ fontSize: "0.9rem", color: "#555" }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
