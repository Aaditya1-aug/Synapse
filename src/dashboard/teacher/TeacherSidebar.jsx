import React from "react";
import {
  FaUserGraduate,
  FaClipboardList,
  FaFileAlt,
  FaComments
} from "react-icons/fa";
import "../../styles/teacher.css";

export default function TeacherSidebar({ darkMode, setActivePage }) {
  return (
    <aside className={`sidebar ${darkMode ? "dark" : "light"}`}>
      <h2 className="sidebar-title">Teacher Panel</h2>

      <nav className="sidebar-menu">
        {/* Functional */}
        <button className="sidebar-link" onClick={() => setActivePage("home")}>Subject Overview</button>
        <button className="sidebar-link" onClick={() => setActivePage("timetable")}>Class Timetable</button>
        <button className="sidebar-link" onClick={() => setActivePage("attendance")}>Attendance Insights</button>
        <button className="sidebar-link" onClick={() => setActivePage("leave")}>Leave Requests</button>
        <button className="sidebar-link" onClick={() => setActivePage("notices")}>Class Notices</button>
        <button className="sidebar-link" onClick={() => setActivePage("students")}>Student Profiles</button>
        <button className="sidebar-link" onClick={() => setActivePage("leaves")}>Student Leaves</button>
        <hr />

        {/* Non-functional (UI only) */}
        <button className="sidebar-link disabled">
          <FaUserGraduate /> Student Records
        </button>

        <button className="sidebar-link disabled">
          <FaClipboardList /> Student Attendance
        </button>

        <button className="sidebar-link disabled">
          <FaFileAlt /> Academic Reports
        </button>

        <button className="sidebar-link disabled">
          <FaComments /> Communication Center
        </button>
      </nav>
    </aside>
  );
}
