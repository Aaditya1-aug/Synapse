import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";
import AdminHome from "./AdminHome";
import FacultyCards from "./components/FacultyCards";
import PresenceLedger from "./components/PresenceLedger";
import "../../styles/admin.css";
import LeaveAuthorization from "./components/LeaveAuthorization";
import Analytics from "./components/Analytics";
import AcademicCalendar from "./components/AcademicCalendar";
import NoticeHub from "./components/NoticeHub";


export default function AdminDashboard() {
  const [activePage, setActivePage] = useState("home");

const renderPage = () => {
  switch (activePage) {
    case "faculty":
      return <FacultyCards />;
    case "presence":
      return <PresenceLedger />;
    case "leaves":
      return <LeaveAuthorization />;
    case "analytics":
      return <Analytics />;
    case "calendar":
      return <AcademicCalendar />;
    case "notices":
      return <NoticeHub />;
    default:
      return <AdminHome />;
  }
};


  return (
    <div className="dashboard-container">
      <AdminSidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="dashboard-main">
        <AdminTopbar />
        <div className="dashboard-content">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}
