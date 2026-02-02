import React from "react";
import { NavLink, Link } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  padding: "8px 10px",
  borderRadius: 10,
  border: "1px solid #e5e7eb",
  background: isActive ? "#111827" : "white",
  color: isActive ? "white" : "#111827",
  fontWeight: 800,
});

export default function Nav() {
  return (
    <div
      className="row"
      style={{ justifyContent: "space-between", marginBottom: 16 }}
    >
      <Link
        to="/"
        style={{
          fontWeight: 900,
          letterSpacing: 0.2,
          color: "#4F46E5",
          textDecoration: "none",
        }}
      >
        Culture Coach
      </Link>
      <div className="row">
        <NavLink to="/" style={linkStyle}>
          Dashboard
        </NavLink>
        <NavLink to="/recipes" style={linkStyle}>
          Recipes
        </NavLink>
        <NavLink to="/logbook" style={linkStyle}>
          Logbook
        </NavLink>
        <NavLink to="/coach" style={linkStyle}>
          Coach
        </NavLink>
      </div>
    </div>
  );
}
