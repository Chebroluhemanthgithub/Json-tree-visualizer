// src/components/Tooltip.jsx
import React from "react";

export default function Tooltip({ position, children }) {
  // ✅ Don’t render if position is missing or invalid
  if (
    !position ||
    typeof position.x !== "number" ||
    typeof position.y !== "number"
  ) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: position.y + 15,
        left: position.x + 15,
        background: "white",
        border: "1px solid #e5e7eb",
        padding: "8px 12px",
        borderRadius: "4px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        zIndex: 1000,
        pointerEvents: "none",
      }}
      className="dark:bg-gray-800 dark:text-white"
    >
      {children}
    </div>
  );
}
