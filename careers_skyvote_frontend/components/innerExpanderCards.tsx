import React from "react";

type InnerExpanderCardsProps = {
  heading: string;
  hoveredText: string;
  hoveredLink: string;
  isHovered: boolean;
  alwaysOpen?: boolean;
};

const InnerExpanderCards = ({
  heading,
  hoveredText,
  hoveredLink,
  isHovered,
  alwaysOpen = false,
}: InnerExpanderCardsProps) => {
  const showContent = alwaysOpen || isHovered;

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: showContent ? "#dce8ff" : "#d4d0c8",
        borderTop: `2px solid ${showContent ? "#aabbff" : "#ffffff"}`,
        borderLeft: `2px solid ${showContent ? "#aabbff" : "#ffffff"}`,
        borderBottom: `2px solid ${showContent ? "#000080" : "#404040"}`,
        borderRight: `2px solid ${showContent ? "#000080" : "#404040"}`,
        padding: "8px 10px",
        transition: "background 0.15s",
        minHeight: 80,
      }}
    >
      {/* Icon + heading row */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
        <div
          style={{
            width: 20,
            height: 20,
            background: showContent ? "#000080" : "#808080",
            border: "1px solid #404040",
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              background: "#fff",
              borderRadius: showContent ? "50%" : 1,
            }}
          />
        </div>
        <h3
          style={{
            fontSize: 12,
            fontWeight: "bold",
            color: showContent ? "#000080" : "#000",
            fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif",
            margin: 0,
          }}
        >
          {heading}
        </h3>
      </div>

      {/* Separator */}
      {showContent && (
        <div
          style={{
            borderTop: "1px solid #808080",
            borderBottom: "1px solid #fff",
            marginBottom: 8,
          }}
        />
      )}

      {showContent && (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          <p style={{ fontSize: 11, color: "#333", lineHeight: 1.5, margin: 0 }}>
            {hoveredText}
          </p>
          <a
            href={hoveredLink}
            style={{
              fontSize: 11,
              color: "#0000ff",
              textDecoration: "underline",
              marginTop: "auto",
            }}
          >
            Learn more →
          </a>
        </div>
      )}
    </div>
  );
};

export default InnerExpanderCards;
