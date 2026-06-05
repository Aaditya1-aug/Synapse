import React from "react";
import {
  FaChartPie,
  FaUsers,
  FaClipboardCheck,
  FaFileSignature,
  FaBullhorn,
  FaCalendarAlt,
  FaShieldAlt,
  FaBus,
  FaComments,
  FaChartLine   // ✅ ADD THIS LINE
} from "react-icons/fa";
import "../../styles/admin.css";

export default function AdminSidebar({ activePage, setActivePage }) {
  const linkClass = (page) =>
    activePage === page ? "sidebar-link active" : "sidebar-link";

  return (
    <aside className="sidebar admin-sidebar">
      <h2 className="sidebar-title">ADMIN PANEL</h2>

      <button className={linkClass("home")} onClick={() => setActivePage("home")}>
        <FaChartPie className="admin-icon"/> Overview
      </button>

      <button className={linkClass("faculty")} onClick={() => setActivePage("faculty")}>
        <FaUsers /> Faculty Directory
      </button>

      <button className={linkClass("presence")} onClick={() => setActivePage("presence")}>
        <FaClipboardCheck /> Presence Ledger
      </button>
    
    <button className={linkClass("leaves")} onClick={() => setActivePage("leaves")}>
        <FaFileSignature /> Leave Authorization
    </button>

    <button className={linkClass("analytics")} onClick={() => setActivePage("analytics")}>
        <FaChartLine /> Institutional Analytics
    </button>

    <button className={linkClass("calendar")} onClick={() => setActivePage("calendar")}>
        <FaCalendarAlt /> Engagement Calendar
    </button>

    <button className={linkClass("notices")} onClick={() => setActivePage("notices")}>
        <FaBullhorn /> Communications
    </button>

      <hr />

      <button className="sidebar-link disabled">
        <FaShieldAlt /> Security Oversight
      </button>

      <button className="sidebar-link disabled">
        <FaBus /> Transport Operations
      </button>

      <button className="sidebar-link disabled">
        <FaComments /> Feedback Intelligence
      </button>
    </aside>
  );
}
