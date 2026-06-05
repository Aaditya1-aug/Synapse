import React from "react";
import "../../styles/teacher.css";

export default function TeacherTopbar({ darkMode, setDarkMode }) {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className={`topbar ${darkMode ? "dark" : "light"}`}>
      <h3 className="og">Welcome Back</h3>

      <div className="topbar-right">
        <span className="date">{today}</span>

        <button
          className="theme-toggle-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "🌞 Light" : "🌙 Dark"}
        </button>

        <div className="profile-circle">T</div>
      </div>
    </header>
  );
}
