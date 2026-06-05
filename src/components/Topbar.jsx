import React from "react";
import ThemeToggle from "./ThemeToggle";
import "../styles/dashboard.css";

const Topbar = () => {
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h3>Dashboard</h3>
      </div>

      <div className="topbar-right">
        <span className="date">{today}</span>
        <ThemeToggle />
        <div className="profile-circle">U</div>
      </div>
    </header>
  );
};

export default Topbar;
