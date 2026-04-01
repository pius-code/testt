import React from "react";

const Footer = () => {
  return (
    <footer
      className="win-panel"
      style={{ borderBottom: "none", padding: "8px 12px" }}
    >
      {/* Status bar style footer */}
      <div
        style={{
          display: "flex",
          gap: 2,
          alignItems: "stretch",
          fontSize: 11,
        }}
      >
        {/* Panel 1 */}
        <div
          className="win-inset"
          style={{ padding: "2px 8px", flex: 3, display: "flex", alignItems: "center", gap: 16 }}
        >
          <span style={{ fontWeight: "bold" }}>SkyVotes Careers</span>
          <span style={{ color: "#444" }}>Verified opportunities for internships and part-time jobs.</span>
        </div>
        {/* Panel 2 */}
        <div
          className="win-inset"
          style={{ padding: "2px 8px", flex: 2, display: "flex", flexDirection: "column", justifyContent: "center", gap: 1 }}
        >
          <span style={{ fontWeight: "bold", textTransform: "uppercase", fontSize: 10 }}>Contact</span>
          <a href="tel:+233273610376" style={{ color: "#0000ff", fontSize: 10 }}>+233 27 361 0376</a>
          <a href="mailto:skyhighvotes@gmail.com" style={{ color: "#0000ff", fontSize: 10 }}>skyhighvotes@gmail.com</a>
        </div>
        {/* Panel 3 */}
        <div
          className="win-inset"
          style={{ padding: "2px 8px", flex: 2, display: "flex", flexDirection: "column", justifyContent: "center", gap: 1 }}
        >
          <span style={{ fontWeight: "bold", textTransform: "uppercase", fontSize: 10 }}>Legal</span>
          <a href="#" style={{ color: "#0000ff", fontSize: 10 }}>Terms and Conditions</a>
          <span style={{ color: "#666", fontSize: 10 }}>© {new Date().getFullYear()} SkyVotes. All rights reserved.</span>
        </div>
        {/* Panel 4 — status */}
        <div
          className="win-inset"
          style={{ padding: "2px 8px", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <span style={{ color: "#444" }}>Powered by SkyVotes</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
