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
    heading: "NSS opportunities",
    hoveredText: "Coming soon, stay tuned!",
    hoveredLink: "#",
  },
];

const ExpanderCards = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(0);

  return (
    <div className="w-full">
      {/* Mobile: no hover, stacked cards */}
      <div className="md:hidden px-4 space-y-3">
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

      {/* Desktop: hover expand/shrink */}
      <div className="hidden md:flex px-10 h-96 w-full gap-3 overflow-hidden">
        {cards.map((card, index) => (
          <div
            key={card.heading}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(index)}
            className="min-w-0 overflow-hidden transition-[flex] duration-300 ease-in-out"
            style={{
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
