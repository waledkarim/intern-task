"use client";

import { useState } from "react";

export default function DragBlankQuestion({ question, value, onChange }) {
  const [draggedItem, setDraggedItem] = useState(null);

  const handleDrop = (e) => {
    e.preventDefault();
    if (draggedItem) {
      onChange(draggedItem);
    }
  };

  return (
    <div>
      <p>
        {question.question}
        <span
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          style={{
            display: "inline-block",
            minWidth: 120,
            minHeight: 30,
            border: "1px dashed gray",
            margin: "0 8px",
            padding: "4px 8px",
          }}
        >
          {value || "Drop here"}
        </span>
      </p>

      <div style={{ marginTop: 20 }}>
        {question.options.map((option) => (
          <div
            key={option}
            draggable
            onDragStart={() => setDraggedItem(option)}
            style={{
              display: "inline-block",
              padding: "8px 12px",
              marginRight: 8,
              border: "1px solid #ccc",
              cursor: "grab",
            }}
          >
            {option}
          </div>
        ))}
      </div>
    </div>
  );
}
