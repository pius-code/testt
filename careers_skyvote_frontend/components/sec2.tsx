import React from "react";
import ExpanderCards from "./expanderCards";

const Sec2 = () => {
  return (
    <section style={{ padding: "0 0 16px 0" }}>
      {/* Window title bar */}
      <div className="win-titlebar">
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div
            style={{
              width: 14,
              height: 14,
              background: "#ffcc00",
              border: "1px solid #aa8800",
              borderRadius: 2,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 9,
              color: "#000",
              fontWeight: "bold",
            }}
          >
            W
          </div>
          <span>What We Offer — SkyVotes Careers</span>
        </div>
        <div style={{ display: "flex", gap: 2 }}>
          <span className="win-titlebar-btn">_</span>
          <span className="win-titlebar-btn">□</span>
          <span className="win-titlebar-btn" style={{ background: "#cc0000", color: "#fff" }}>✕</span>
        </div>
      </div>

      <div className="win-panel" style={{ borderTop: "none" }}>
        <div style={{ padding: "12px 8px 4px" }}>
          <div
            className="win-inset"
            style={{ padding: "12px 16px 4px", background: "#fff", marginBottom: 12 }}
          >
            <h2
              style={{
                fontSize: 18,
                fontWeight: "bold",
                color: "#000080",
                borderBottom: "1px solid #808080",
                paddingBottom: 4,
                marginBottom: 8,
                fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
              }}
            >
              What We Offer
            </h2>
            <p style={{ fontSize: 11, color: "#333", marginBottom: 12 }}>
              Select a category below to learn more about available opportunities.
            </p>
          </div>
          <ExpanderCards />
        </div>
      </div>
    </section>
  );
};

export default Sec2;
