import React, { useState, useEffect } from "react";
import TeacherSidebar from "./TeacherSidebar";
import TeacherTopbar from "./TeacherTopbar";
import TeacherHome from "./TeacherHome";
import AttendanceInsights from "./components/AttendanceInsights";
import LeavePanel from "./components/LeavePanel";
import Timetable from "./components/TimetableWidget";
import TeacherNotices from "./components/TeacherNotices";
import StudentProfiles from "./components/StudentProfiles";
import LeaveRequests from "./components/LeaveRequests";

import "../../styles/teacher.css";

export default function TeacherDashboard() {
  const [activePage, setActivePage] = useState("home");
  const [darkMode, setDarkMode] = useState(false);

  // ✅ OPTIONAL: body class (can be kept for global theming)
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  const renderPage = () => {
    switch (activePage) {
      case "attendance":
        return <AttendanceInsights />;
      case "leave":
        return <LeavePanel />;
      case "timetable":
        return <Timetable />;
      case "notices":
        return <TeacherNotices />;
      case "students":
        return <StudentProfiles />;
      case "leaves":
        return <LeaveRequests />;
      default:
        return <TeacherHome />;
    }
  };

  return (
    <div className={`teacher-dashboard ${darkMode ? "dark" : "light"}`}>
      <div className="dashboard-container">
        <TeacherSidebar
          setActivePage={setActivePage}
          darkMode={darkMode}
        />

        <div className="dashboard-main">
          <TeacherTopbar
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

          <div className="page-content">
            {renderPage()}
          </div>
        </div>
      </div>
    </div>
  );
}
