import React from "react";

function Input({ label, placeholder }) {
  return (
    <div className="field">
      <label>{label}</label>
      <input placeholder={placeholder} />
    </div>
  );
}

export default function Hero() {
  const scrollToNext = () => {
    const nextSection = document.getElementById("page1-section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero container">
      <div className="hero-left">
        <div className="accent-dot"></div>
        <p className="kicker">INNOVATE WITH US</p>
        <h1 className="hero-title">
          <span className="huge">INNOVATIVE LABS</span>
        </h1>
        <p className="hero-sub">
        Building Cutting-Edge Solutions for Tomorrow's Challenges
        </p>
        <p className="hero-desc">
        We combine creativity, technology,and expertise to deliver software solutions
        that transform ideas into reality. Join us in shaping the future.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={scrollToNext}>
          Explore Our Work ↗
          </button>

          <button className="btn-ghost">Get In Touch ↗</button>
        </div>
      </div>

      <aside className="hero-right">
        <div className="form-card">
          <div className="form-header">
            <h3>Start Your Project</h3>
            <p>Let's build something amazing together.</p>
          </div>
          <form className="lead-form" onSubmit={(e) => e.preventDefault()}>
            <div className="two-col">
              <Input label="Full Name" placeholder="Enter Your Name" />
              <Input label="Email Address" placeholder="Enter Your Email" />
            </div>
            <div className="two-col">
              <Input label="Phone No" placeholder="Enter Your Number" />
              <Input label="Country" placeholder="Enter Your Country" />
            </div>
            <div className="field">
              <label>Project Brief</label>
              <textarea placeholder="Enter Your Project Brief"></textarea>
            </div>
            <button className="btn-hire">Start Project  ↗</button>
          </form>
        </div>
      </aside>
    </section>
  );
}
