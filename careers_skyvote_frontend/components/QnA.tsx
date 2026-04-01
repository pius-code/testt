"use client";

import React, { useState } from "react";

type QnAProps = {
  question: string;
  answer: string;
};

const QnA = ({ question, answer }: QnAProps) => {
  const [open, setOpen] = useState(false);

  return (
    <article style={{ marginBottom: 4 }}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="win-btn"
        aria-expanded={open}
        style={{
          width: "100%",
          textAlign: "left",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
          padding: "4px 8px",
          minWidth: "unset",
          fontWeight: open ? "bold" : "normal",
          background: open ? "#dce8ff" : "#d4d0c8",
          borderTopColor: open ? "#aabbff" : "#fff",
          borderLeftColor: open ? "#aabbff" : "#fff",
          borderBottomColor: open ? "#000080" : "#404040",
          borderRightColor: open ? "#000080" : "#404040",
        }}
      >
        <span style={{ fontSize: 11, color: open ? "#000080" : "#000", fontFamily: "Tahoma, 'MS Sans Serif', Arial, sans-serif" }}>
          {open ? "▼" : "►"}&nbsp;&nbsp;{question}
        </span>
      </button>

      {open && (
        <div
          className="win-inset"
          style={{
            padding: "8px 12px",
            background: "#fff",
            marginTop: 0,
            borderTop: "none",
          }}
        >
          <p style={{ fontSize: 11, lineHeight: 1.6, color: "#333", margin: 0 }}>
            {answer}
          </p>
        </div>
      )}
    </article>
  );
};

export default QnA;
