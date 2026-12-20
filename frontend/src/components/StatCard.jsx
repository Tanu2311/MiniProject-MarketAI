
import React from "react";

export default function StatCard({
  title,
  value,
  icon,
  color = "orange",
  trend,
}) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        {React.isValidElement(icon)
          ? icon
          : typeof icon === "function"
          ? React.createElement(icon, { size: 22 })
          : null}
      </div>

      <div className="stat-info">
        <p>{title}</p>
        <h2>{value}</h2>
        {trend && <span>{trend}</span>}
      </div>
    </div>
  );
}
