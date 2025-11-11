import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

export default function Page7() {
  return (
    <footer
      id="page7-section"
      style={{
        backgroundColor: "#000",
        color: "#fff",
        padding: "60px 0 0",
        textAlign: "left",
      }}
    >
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "40px",
          padding: "0 60px",
        }}
      >
        <div>
          <h1
            style={{
              color: "#00c676",
              fontWeight: "bold",
              fontSize: "24px",
            }}
          >
            Innovative Labs
          </h1>
          <p style={{ color: "#ccc", margin: "20px 0" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
            {[FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube].map(
              (Icon, index) => (
                <div
                  key={index}
                  style={{
                    background: "#00c676",
                    color: "#000",
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "transform 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.1)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                >
                  <Icon />
                </div>
              )
            )}
          </div>
        </div>
        <div>
          <h3 style={{ fontWeight: "bold", marginBottom: "20px" }}>Quick Links</h3>
          <ul style={{ listStyle: "none", padding: 0, lineHeight: "2" }}>
            <li>Software Team</li>
            <li>Technologies</li>
            <li>Resources</li>
            <li>Company</li>
            <li>Contact Us</li>
            <li>FAQ</li>
          </ul>
        </div>
        <div>
          <h3 style={{ fontWeight: "bold", marginBottom: "20px" }}>Services</h3>
          <ul style={{ listStyle: "none", padding: 0, lineHeight: "2" }}>
            <li>Dedicated Development</li>
            <li>Staff Augmentation</li>
            <li>Software Development</li>
            <li>Development Center</li>
          </ul>
        </div>
        <div>
          <h3 style={{ fontWeight: "bold", marginBottom: "20px" }}>Contact Us</h3>
          <p>
            <FaMapMarkerAlt color="#00c676" /> kefi, floor 19, 2 sarojinagar
            memorial 50060 India
          </p>
          <p>
            <FaPhoneAlt color="#00c676" /> +91 983 345 5473
          </p>
          <p>
            <FaEnvelope color="#00c676" /> innovative.labs@gmail.com
          </p>
        </div>
      </div>

      <div
        style={{
          backgroundColor: "#00c676",
          textAlign: "center",
          padding: "15px 0",
          marginTop: "40px",
          color: "#000",
          fontWeight: "bold",
        }}
      >
        Innovative Labs © 2020. All rights reserved.
      </div>
    </footer>
  );
}
