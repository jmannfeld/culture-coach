import React from "react";

export default function Card({ title, right, children }) {
  return (
    <div
      style={{
        background: "white",
        border: "1px solid #e5e7eb",
        borderRadius: 16,
        padding: 14,
        boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
      }}
    >
      {(title || right) && (
        <div
          className="row"
          style={{ justifyContent: "space-between", marginBottom: 10 }}
        >
          <div style={{ fontWeight: 800 }}>{title}</div>
          <div>{right}</div>
        </div>
      )}
      {children}
    </div>
  );
}
