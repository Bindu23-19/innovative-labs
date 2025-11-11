import React from "react";
import studyImage from "../assets/study.jpeg";
export default function Page1() {
  return (
    <section id="page1-section" style={{ padding: "80px 0", background: "linear-gradient(135deg,rgb(195, 225, 221),rgb(203, 208, 222))"}}>
      <div className="container" style={{ textAlign: "center", marginBottom: "4rem" }}>
        <h1>Why Hire Developers From Our Name?</h1>
        <p>Content placeholder for Why Hire Developers From Our Name?</p>
      </div>
      <div className="container" style={{ display: "flex", alignItems: "center", gap: "2rem", marginBottom: "4rem"}}>
        <div style={{ flex: 1 }}>
          <img src={studyImage} alt="Adult Studying" style={{ width: "100%", borderRadius: "10px" }} />
        </div>
        <div style={{ flex: 1 }}>
          <h3>• High quality/cost ratio</h3>
          <h4>✅ Hire Silicon Valley caliber at half the cost</h4>
          <p>
            Hire the top 1% of 1.5 million+ developers from 150+ countries who have applied to Turing.
          </p>
          <h4>✅ 100+ Skills Available</h4>
          <p>
            Hire the top 1% of 1.5 million+ developers from 150+ countries who have applied to Turing.
          </p>
        </div>
      </div>
      <div className="container" style={{ display: "flex", alignItems: "center", gap: "2rem", flexDirection: "row-reverse" }}>
        <div style={{ flex: 1 }}>
          <img src={studyImage} alt="Adult Studying" style={{ width: "100%", borderRadius: "10px" }} />
        </div>
        <div style={{ flex: 1 }}>
          <h3>• High quality/cost ratio</h3>
          <h4>✅ Hire Silicon Valley caliber at half the cost</h4>
          <p>
            Hire the top 1% of 1.5 million+ developers from 150+ countries who have applied to Turing.
          </p>
          <h4>✅ 100+ Skills Available</h4>
          <p>
            Hire the top 1% of 1.5 million+ developers from 150+ countries who have applied to Turing.
          </p>
        </div>
      </div>
    </section>
  );
}
