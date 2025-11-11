import React from "react";

export default function Page2() {
  return (
    <section
      id="page2-section"
      style={{
        minHeight: "100vh",
        padding: "80px 0",
        background: "linear-gradient(135deg,rgb(195, 225, 221),rgb(203, 208, 222))",
        textAlign: "center"
      }}
    >
      <div className="container">
        <h1>Our Diverse Technology Competency</h1>
        <p>Content placeholder for Our Diverse Technology Competency.</p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "2rem",
            marginTop: "40px",
            flexWrap: "wrap"
          }}
        >
          <div
            style={{
              flex: "0 0 45%",
              background: "#e0f2fe",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "left",
              boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
            }}
          >
            <h3>Frontend Development</h3>
            <p>
              C/C++ | Django | Firebase| .NET | Golang|  <br />
            Symfony |  Laravel | Node |<br />
           PHP | Python | Ruby on Rails | Java
            </p>
          </div>
          <div
            style={{
              flex: "0 0 45%",
              background: "#fef3c7",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "left",
              boxShadow: "0px 4px 6px rgba(0,0,0,0.1)"
            }}
          >
            <h3>Backend Development</h3>
            <p>
            C/C++ | Django | Firebase| .NET | Golang|  <br />
            Symfony |  Laravel | Node |<br />
           PHP | Python | Ruby on Rails | Java
            </p>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "2rem",
            marginTop: "20px",
            flexWrap: "wrap"
          }}
        >
          <div
            style={{
              flex: "0 0 45%",
              background: "#fce7f3",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "left",
              boxShadow: "0px 4px 6px rgba(0,0,0,0.1)"
            }}
          >
            <h3>Mobile Development</h3>
            <p>
            C/C++ | Django | Firebase| .NET | Golang|  <br />
            Symfony |  Laravel | Node |<br />
           PHP | Python | Ruby on Rails | Java
            </p>
          </div>
          <div
            style={{
              flex: "0 0 45%",
              background: "#d1fae5",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "left",
              boxShadow: "0px 4px 6px rgba(0,0,0,0.1)"
            }}
          >
            <h3>Full Stack Development</h3>
            <p>
            C/C++ | Django | Firebase| .NET | Golang|  <br />
            Symfony |  Laravel | Node |<br />
           PHP | Python | Ruby on Rails | Java
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
