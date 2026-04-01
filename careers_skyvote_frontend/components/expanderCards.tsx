"use client";

import React, { useState } from "react";
import InnerExpanderCards from "./innerExpanderCards";

const cards = [
  {
    heading: "Paid Internships",
    hoveredText:
      "Get matched with verified paid internships tailored to your skills, interests, and career goals.",
    hoveredLink: "#",
  },
  {
    heading: "Part-Time Jobs",
    hoveredText:
      "Explore flexible part-time opportunities that fit your schedule while helping you build real-world experience.",
    hoveredLink: "#",
  },
  {
    heading: "NSS Opportunities",
    hoveredText: "Coming soon, stay tuned!",
    hoveredLink: "#",
  },
];

const ExpanderCards = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(0);

  return (
    <div style={{ width: "100%" }}>
      {/* Mobile: stacked */}
      <div className="md:hidden" style={{ display: "flex", flexDirection: "column", gap: 6, padding: "0 4px" }}>
        {cards.map((card) => (
          <InnerExpanderCards
            key={card.heading}
            heading={card.heading}
            hoveredText={card.hoveredText}
            hoveredLink={card.hoveredLink}
            isHovered={false}
            alwaysOpen
          />
        ))}
      </div>

      {/* Desktop: expandable columns */}
      <div
        className="hidden md:flex"
        style={{ height: 220, width: "100%", gap: 4, overflow: "hidden", padding: "0 4px" }}
      >
        {cards.map((card, index) => (
          <div
            key={card.heading}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(index)}
            style={{
              minWidth: 0,
              overflow: "hidden",
              transition: "flex 0.25s ease",
              flex: hoveredIndex === null ? 1 : hoveredIndex === index ? 3 : 1,
            }}
          >
            <InnerExpanderCards
              heading={card.heading}
              hoveredText={card.hoveredText}
              hoveredLink={card.hoveredLink}
              isHovered={hoveredIndex === index}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpanderCards;
