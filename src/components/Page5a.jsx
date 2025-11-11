import React from "react";
import devImage from "../assets/developer-working.jpg"; 
export default function Page5a() {
  return (
    <section
      id="page5a-section"
      style={{
        padding: "80px 40px",
        background: "#ffffff",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "90%",
          maxWidth: "1100px",
          gap: "40px",
          background: "#f9f9f9",
          borderRadius: "12px",
          padding: "40px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
        }}
      >
        <div style={{ flex: "1" }}>
          <h1
            style={{
              fontSize: "1.6rem",
              fontWeight: "600",
              textAlign: "left",
              marginBottom: "30px",
              color: "#222",
            }}
          >
            User Guide To Hire Dedicated Software Developers
          </h1>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {[
              "Benefits Of Hiring Developers",
              "Key Factors To Consider While Hiring",
              "Defining Your Project Requirements",
              "Choosing The Right Development Model",
              "Typical Challenges For Hiring Developers",
              "Hiring Freelancers Vs. Dedicated Developers",
              "Communication With Remote Developers",
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  padding: "14px 16px",
                  borderRadius: "6px",
                  background:
                    item === "Key Factors To Consider While Hiring"
                      ? "#2ecc71"
                      : "#fff",
                  color:
                    item === "Key Factors To Consider While Hiring"
                      ? "#fff"
                      : "#333",
                  fontWeight:
                    item === "Key Factors To Consider While Hiring"
                      ? "600"
                      : "400",
                  boxShadow:
                    item === "Key Factors To Consider While Hiring"
                      ? "0 3px 6px rgba(0,0,0,0.1)"
                      : "inset 0 0 0 1px #e0e0e0",
                  cursor: "pointer",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        <div style={{ flex: "2" }}>
          <h3 style={{ marginBottom: "10px", color: "#222" }}>
            Benefits Of Hiring Developers
          </h3>
          <p style={{ color: "#555", marginBottom: "30px" }}>
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
           laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore 
           veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia 
          voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores 
          eos qui ratione voluptatem sequi nesciunt. 
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px 20px",
              marginBottom: "30px",
            }}
          >
            {[
              "Lorem Ipsum",
              "consectetur adipiscing elit",
              "Neque porro quisquam",
              "voluptatem accusantium",
              "Nemo enim ipsam",
              "Finibus Bonorum",
            ].map((point, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "#333",
                }}
              >
                <span
                  style={{
                    color: "#2ecc71",
                    fontSize: "1.2rem",
                  }}
                >
                  ✓
                </span>
                <span>{point}</span>
              </div>
            ))}
          </div>

          <img
            src={devImage}
            alt="developer working"
            style={{
              width: "100%",
              borderRadius: "8px",
              objectFit: "cover",
              height: "220px",
            }}
          />
        </div>
      </div>
    </section>
  );
}
