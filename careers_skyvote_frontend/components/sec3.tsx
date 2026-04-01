import React from "react";

const steps = [
  {
    step: "01",
    title: "Start Your Application",
    description:
      "Fill in the required form with your academic details, interests, preferred roles, and availability.",
    icon: "📋",
  },
  {
    step: "02",
    title: "Review & Match",
    description:
      "Our team reviews your profile and finds the best-fit internship or part-time opportunity based on the information you provided.",
    icon: "🔍",
  },
  {
    step: "03",
    title: "Get Contacted",
    description:
      "Once a suitable placement is found, our team reaches out with the next steps and guides you through onboarding.",
    icon: "📞",
  },
];

const Sec3 = () => {
  return (
    <section style={{ paddingBottom: 16 }} id="how">
      {/* Window title bar */}
      <div className="win-titlebar">
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div
            style={{
              width: 14,
              height: 14,
              background: "#00cc00",
              border: "1px solid #008800",
              borderRadius: 2,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 9,
              color: "#000",
              fontWeight: "bold",
            }}
          >
            H
          </div>
          <span>How It Works — Application Process</span>
        </div>
        <div style={{ display: "flex", gap: 2 }}>
          <span className="win-titlebar-btn">_</span>
          <span className="win-titlebar-btn">□</span>
          <span className="win-titlebar-btn" style={{ background: "#cc0000", color: "#fff" }}>✕</span>
        </div>
      </div>

      <div className="win-panel" style={{ borderTop: "none", padding: "12px 8px" }}>
        <div className="win-inset" style={{ padding: "12px 16px", background: "#fff", marginBottom: 12 }}>
          <h2
            style={{
              fontSize: 18,
              fontWeight: "bold",
              color: "#000080",
              borderBottom: "1px solid #808080",
              paddingBottom: 4,
              marginBottom: 6,
              fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
            }}
          >
            How It Works
          </h2>
          <p style={{ fontSize: 11, color: "#333" }}>
            Simple process. You apply, we review, we match, and we contact you with your placement details.
          </p>
        </div>

        {/* Steps as Win2K dialog-style boxes */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 8,
          }}
        >
          {steps.map((item) => (
            <article key={item.step} className="win-groupbox" style={{ minHeight: 120 }}>
              <span className="win-groupbox-label">
                Step {item.step}
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, paddingTop: 4 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {/* Step icon box */}
                  <div
                    className="win-inset"
                    style={{
                      width: 36,
                      height: 36,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#fff",
                      fontSize: 18,
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </div>
                  <h3
                    style={{
                      fontSize: 12,
                      fontWeight: "bold",
                      color: "#000080",
                      margin: 0,
                      fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                    }}
                  >
                    {item.title}
                  </h3>
                </div>
                <div
                  style={{
                    borderTop: "1px solid #808080",
                    borderBottom: "1px solid #fff",
                    marginBottom: 4,
                  }}
                />
                <p style={{ fontSize: 11, color: "#333", lineHeight: 1.5, margin: 0 }}>
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sec3;
