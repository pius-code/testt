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
      className={`h-auto md:h-96 p-5 md:p-6 rounded-xl border transition-all duration-300 flex flex-col justify-between ${
        showContent
          ? "bg-blue-800 border-blue-900"
          : "bg-blue-600 border-blue-700"
      }`}
    >
      <h3
        className={`text-base md:text-lg font-semibold leading-snug ${
          showContent ? "text-white" : "text-blue-50"
        }`}
      >
        {heading}
      </h3>

      {showContent && (
        <div className="flex flex-col gap-3 mt-4">
          <p className="text-sm md:text-lg leading-relaxed text-blue-100">
            {hoveredText}
          </p>
          <a
            href={hoveredLink}
            className="inline-flex items-center gap-1 text-sm font-medium text-white underline underline-offset-4 hover:text-blue-100"
          >
            Learn more →
          </a>
        </div>
      )}
    </div>
  );
};

export default InnerExpanderCards;
