"use client";

import React, { useState } from "react";
import Link from "next/link";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="win-panel" style={{ marginBottom: 0 }}>
      {/* Menu Bar */}
      <div className="win-menubar flex flex-wrap items-center gap-0">
        <div className="flex items-center gap-1 mr-4 pl-1">
          {/* Win2K globe icon approximation */}
          <div
            style={{
              width: 16,
              height: 16,
              background: "linear-gradient(135deg, #4488cc 0%, #0055aa 100%)",
              borderRadius: "50%",
              border: "1px solid #003388",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 8,
              color: "#fff",
              fontWeight: "bold",
            }}
          >
            S
          </div>
          <span style={{ fontWeight: "bold", fontSize: 11 }}>SkyVotes Careers</span>
        </div>

        <div className="hidden md:flex items-center">
          <span className="win-menuitem">
            <Link href="#how" style={{ textDecoration: "none", color: "inherit" }}>
              How it Works
            </Link>
          </span>
          <span className="win-menuitem">
            <Link href="#faqs" style={{ textDecoration: "none", color: "inherit" }}>
              FAQs
            </Link>
          </span>
          <span className="win-menuitem">
            <Link href="/track" style={{ textDecoration: "none", color: "inherit" }}>
              Track Application
            </Link>
          </span>
        </div>

        {/* Mobile toggle */}
        <button
          className="win-btn md:hidden ml-auto"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          style={{ minWidth: 60, padding: "2px 8px" }}
        >
          Menu
        </button>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center ml-auto gap-2 pr-1">
          <Link href="/track">
            <button className="win-btn" style={{ minWidth: 80 }}>
              Track
            </button>
          </Link>
          <Link href="/apply">
            <button
              className="win-btn"
              style={{
                background: "#000080",
                color: "#fff",
                borderTopColor: "#4444aa",
                borderLeftColor: "#4444aa",
                minWidth: 110,
                fontWeight: "bold",
              }}
            >
              Start Application
            </button>
          </Link>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="win-inset md:hidden"
          style={{ padding: "4px 8px", display: "flex", flexDirection: "column", gap: 2 }}
        >
          <Link href="#how" className="win-menuitem block" onClick={() => setMenuOpen(false)}>
            How it Works
          </Link>
          <Link href="#faqs" className="win-menuitem block" onClick={() => setMenuOpen(false)}>
            FAQs
          </Link>
          <Link href="/track" className="win-menuitem block" onClick={() => setMenuOpen(false)}>
            Track Application
          </Link>
          <Link href="/apply" onClick={() => setMenuOpen(false)}>
            <button
              className="win-btn"
              style={{
                background: "#000080",
                color: "#fff",
                borderTopColor: "#4444aa",
                borderLeftColor: "#4444aa",
                width: "100%",
                marginTop: 4,
              }}
            >
              Start Application
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Header;
