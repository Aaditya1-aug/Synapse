import React from "react";
import "../../styles/admin.css";

export default function AdminTopbar() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <header className="topbar admin-topbar">
      <h3>Administrative Console</h3>

      <div className="topbar-right">
        <span className="date">{today}</span>
        <div className="profile-circle">A</div>
      </div>
    </header>
  );
}
