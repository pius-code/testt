"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/header";
import Sec2 from "@/components/sec2";
import Sec3 from "@/components/sec3";
import Faq from "@/components/Faq";
import Footer from "@/components/footer";

// Win2K taskbar clock
const TaskbarClock = () => {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return <span style={{ fontSize: 11 }}>{time}</span>;
};

// Desktop icon component
const DesktopIcon = ({
  label,
  href,
  bg,
}: {
  label: string;
  href: string;
  bg: string;
}) => (
  <Link
    href={href}
    style={{ textDecoration: "none" }}
    className="flex flex-col items-center gap-1"
  >
    <div
      style={{
        width: 40,
        height: 40,
        background: bg,
        border: "2px solid #000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 20,
        boxShadow: "2px 2px 0 #fff inset, -2px -2px 0 #404040 inset",
        cursor: "pointer",
      }}
    >
      {label === "Apply Now" ? "📝" : label === "Track" ? "🔎" : "🖥️"}
    </div>
    <span
      style={{
        fontSize: 10,
        color: "#fff",
        textShadow: "1px 1px 2px #000, -1px -1px 2px #000",
        textAlign: "center",
        fontFamily: "Tahoma, Arial, sans-serif",
        maxWidth: 56,
        wordBreak: "break-word",
        lineHeight: 1.2,
      }}
    >
      {label}
    </span>
  </Link>
);

const Page = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#008080",
        display: "flex",
        flexDirection: "column",
        paddingBottom: 36,
        fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
      }}
    >
      {/* Desktop icons top-left */}
      <div
        style={{
          position: "fixed",
          top: 8,
          left: 8,
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <DesktopIcon label="Apply Now" href="/apply" bg="#0000cc" />
        <DesktopIcon label="Track" href="/track" bg="#006600" />
      </div>

      {/* Main window — centered content */}
      <main
        style={{
          flex: 1,
          maxWidth: 860,
          width: "100%",
          margin: "16px auto",
          padding: "0 8px",
        }}
      >
        {/* Browser chrome wrapper */}
        <div
          className="win-panel"
          style={{ padding: 0, overflow: "hidden" }}
        >
          {/* Browser title bar */}
          <div className="win-titlebar">
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {/* Globe icon */}
              <div
                style={{
                  width: 16,
                  height: 16,
                  background:
                    "radial-gradient(circle at 35% 35%, #88ccff 0%, #0055cc 60%, #003399 100%)",
                  borderRadius: "50%",
                  border: "1px solid #002277",
                  flexShrink: 0,
                }}
              />
              <span>SkyVotes Careers — Microsoft Internet Explorer</span>
            </div>
            <div style={{ display: "flex", gap: 2 }}>
              <span className="win-titlebar-btn">_</span>
              <span className="win-titlebar-btn">□</span>
              <span
                className="win-titlebar-btn"
                style={{ background: "#cc0000", color: "#fff", fontWeight: "bold" }}
              >
                ✕
              </span>
            </div>
          </div>

          {/* IE Menu bar */}
          <div
            className="win-panel"
            style={{
              padding: "2px 4px",
              display: "flex",
              alignItems: "center",
              gap: 0,
              borderTop: "none",
              borderLeft: "none",
              borderRight: "none",
            }}
          >
            {["File", "Edit", "View", "Favorites", "Tools", "Help"].map((m) => (
              <span
                key={m}
                className="win-menuitem"
                style={{ fontSize: 11, color: "#000", textDecoration: "none" }}
              >
                {m}
              </span>
            ))}
          </div>

          {/* IE Address bar */}
          <div
            className="win-panel"
            style={{
              padding: "2px 4px",
              display: "flex",
              alignItems: "center",
              gap: 4,
              borderTop: "none",
              borderLeft: "none",
              borderRight: "none",
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: "bold",
                color: "#000",
                whiteSpace: "nowrap",
              }}
            >
              Address
            </span>
            <div
              className="win-inset"
              style={{
                flex: 1,
                padding: "1px 4px",
                display: "flex",
                alignItems: "center",
                gap: 4,
                background: "#fff",
                height: 22,
              }}
            >
              <div
                style={{
                  width: 14,
                  height: 14,
                  background:
                    "radial-gradient(circle at 35% 35%, #88ccff 0%, #0055cc 60%, #003399 100%)",
                  borderRadius: "50%",
                  border: "1px solid #003399",
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 11, color: "#000080" }}>
                http://www.skyvotes.careers/
              </span>
            </div>
            <button
              className="win-btn"
              style={{ padding: "2px 10px", minWidth: 50, fontSize: 11 }}
            >
              Go
            </button>
          </div>

          {/* Nav/header */}
          <Header />

          {/* Hero section */}
          <div
            className="win-inset"
            style={{
              background: "#fff",
              margin: "0",
              padding: 0,
              borderLeft: "none",
              borderRight: "none",
              borderBottom: "none",
            }}
          >
            {/* Hero banner */}
            <div
              style={{
                background: "linear-gradient(to right, #000080 0%, #1084d0 50%, #000080 100%)",
                padding: "32px 24px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Decorative starfield dots */}
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    width: i % 3 === 0 ? 3 : 2,
                    height: i % 3 === 0 ? 3 : 2,
                    background: "#fff",
                    opacity: 0.4 + (i % 5) * 0.1,
                    top: `${(i * 17) % 90}%`,
                    left: `${(i * 23 + 5) % 95}%`,
                    borderRadius: "50%",
                  }}
                />
              ))}

              {/* Animated banner text */}
              <div
                style={{
                  background: "#ffff00",
                  color: "#ff0000",
                  fontSize: 10,
                  fontWeight: "bold",
                  padding: "2px 12px",
                  border: "1px solid #ff0000",
                  fontFamily: "Tahoma, Arial, sans-serif",
                  marginBottom: 4,
                  animation: "none",
                }}
              >
                ★ NEW! SkyVotes Careers v1.0 — Now Available! ★
              </div>

              <h1
                style={{
                  fontSize: "clamp(20px, 4vw, 32px)",
                  fontWeight: "bold",
                  color: "#ffffff",
                  fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
                  textShadow: "1px 1px 0 #000, 2px 2px 4px rgba(0,0,0,0.6)",
                  margin: 0,
                  lineHeight: 1.3,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                Kick-Start Your Career With{" "}
                <span style={{ color: "#ffff00" }}>Real Opportunities</span>
              </h1>

              <p
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: 12,
                  maxWidth: 480,
                  lineHeight: 1.6,
                  fontFamily: "Tahoma, Arial, sans-serif",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                Skip the hustle, let&apos;s find a place for you. Paid internships?
                Part-time jobs? We got you covered, just relax.
              </p>

              {/* CTA buttons */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                  justifyContent: "center",
                  position: "relative",
                  zIndex: 1,
                  marginTop: 8,
                }}
              >
                <Link href="/apply" style={{ textDecoration: "none" }}>
                  <button
                    className="win-btn"
                    style={{
                      background: "#d4d0c8",
                      color: "#000",
                      fontSize: 12,
                      fontWeight: "bold",
                      padding: "6px 20px",
                      minWidth: 140,
                    }}
                  >
                    Start Application →
                  </button>
                </Link>
                <Link href="/track" style={{ textDecoration: "none" }}>
                  <button
                    className="win-btn"
                    style={{
                      background: "#d4d0c8",
                      color: "#000",
                      fontSize: 12,
                      padding: "6px 20px",
                      minWidth: 140,
                    }}
                  >
                    Track Application
                  </button>
                </Link>
              </div>

              {/* Progress bar */}
              <div
                style={{
                  width: "min(400px, 90%)",
                  marginTop: 8,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <div style={{ fontSize: 10, color: "#ccc", marginBottom: 2, textAlign: "left" }}>
                  Loading opportunities...
                </div>
                <div className="win-progress-track">
                  <div
                    className="win-progress-fill"
                    style={{ width: "73%" }}
                  >
                    73%
                  </div>
                </div>
              </div>
            </div>

            {/* Info bar below hero */}
            <div
              className="win-panel"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 4,
                padding: "6px 12px",
                borderTop: "none",
                borderLeft: "none",
                borderRight: "none",
                justifyContent: "center",
              }}
            >
              {[
                { icon: "✅", label: "Verified Opportunities" },
                { icon: "💰", label: "Paid Roles" },
                { icon: "⚡", label: "Fast Matching" },
                { icon: "📞", label: "Direct Contact" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="win-inset"
                  style={{
                    padding: "4px 12px",
                    background: "#fff",
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    fontSize: 11,
                  }}
                >
                  <span style={{ fontSize: 13 }}>{item.icon}</span>
                  <span style={{ fontWeight: "bold", color: "#000080" }}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Content sections */}
          <div
            style={{
              background: "#d4d0c8",
              padding: "8px",
              display: "flex",
              flexDirection: "column",
              gap: 0,
            }}
          >
            <Sec2 />
            <Sec3 />
            <Faq />
            <Footer />
          </div>

          {/* IE Status bar */}
          <div
            className="win-panel"
            style={{
              padding: "1px 4px",
              display: "flex",
              alignItems: "center",
              gap: 2,
              borderTop: "1px solid #808080",
              borderLeft: "none",
              borderRight: "none",
              borderBottom: "none",
            }}
          >
            <div className="win-inset" style={{ flex: 4, padding: "0 6px", height: 18, display: "flex", alignItems: "center" }}>
              <span style={{ fontSize: 10, color: "#333" }}>Done</span>
            </div>
            <div className="win-inset" style={{ flex: 1, padding: "0 4px", height: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 10, color: "#333" }}>Internet</span>
            </div>
          </div>
        </div>
      </main>

      {/* Windows 2000 Taskbar */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          height: 36,
          background: "#d4d0c8",
          borderTop: "2px solid #ffffff",
          display: "flex",
          alignItems: "center",
          zIndex: 100,
          boxShadow: "0 -1px 0 #808080",
        }}
      >
        {/* Start button */}
        <button
          className="win-btn"
          style={{
            height: 30,
            margin: "0 2px",
            display: "flex",
            alignItems: "center",
            gap: 4,
            padding: "0 8px",
            fontWeight: "bold",
            fontSize: 12,
            background: "#008000",
            color: "#fff",
            borderTopColor: "#44bb44",
            borderLeftColor: "#44bb44",
            borderBottomColor: "#004400",
            borderRightColor: "#004400",
            minWidth: 64,
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: 14,
              height: 14,
              background:
                "linear-gradient(135deg, #ff0000 0 50%, #00ff00 50% 100%), linear-gradient(135deg, #0000ff 0 50%, #ffff00 50% 100%)",
              backgroundSize: "50% 100%, 50% 100%",
              backgroundPosition: "0 0, 100% 0",
              backgroundRepeat: "no-repeat",
              borderRadius: 2,
            }}
          />
          Start
        </button>

        {/* Separator */}
        <div
          style={{
            width: 2,
            height: 28,
            borderLeft: "1px solid #808080",
            borderRight: "1px solid #fff",
            margin: "0 4px",
          }}
        />

        {/* Active window button */}
        <button
          className="win-btn"
          style={{
            height: 26,
            padding: "0 8px",
            display: "flex",
            alignItems: "center",
            gap: 4,
            fontSize: 11,
            background: "#c0c0c0",
            borderTopColor: "#808080",
            borderLeftColor: "#808080",
            borderBottomColor: "#fff",
            borderRightColor: "#fff",
            flex: "0 0 auto",
            maxWidth: 200,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              background: "radial-gradient(circle at 35% 35%, #88ccff 0%, #0055cc 100%)",
              borderRadius: "50%",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              fontSize: 11,
            }}
          >
            SkyVotes Careers - Internet Explorer
          </span>
        </button>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* System tray */}
        <div
          className="win-inset"
          style={{
            height: 26,
            margin: "0 2px",
            padding: "0 8px",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 10,
            background: "#d4d0c8",
          }}
        >
          <span>🔊</span>
          <span>🌐</span>
          <TaskbarClock />
        </div>
      </div>
    </div>
  );
};

export default Page;
