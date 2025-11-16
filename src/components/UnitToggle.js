import React from "react";

export default function UnitToggle({ unit, setUnit }) {
  return (
    <div className="unit-toggle">
      <button className={`btn ${unit === "metric" ? "active" : ""}`} onClick={() => setUnit("metric")}>°C</button>
      <button className={`btn ${unit === "imperial" ? "active" : ""}`} onClick={() => setUnit("imperial")}>°F</button>
    </div>
  );
}
