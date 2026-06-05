import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaChalkboardTeacher,
  FaCalendarAlt,
  FaUserGraduate,
  FaClipboardList,
  FaTasks,
  FaBell,
  FaUsers,
  FaChartBar,
  FaCogs,
  FaShieldAlt,
  FaComments,
} from "react-icons/fa";
import "../styles/dashboard.css";

const Sidebar = ({ role }) => {
  const teacherLinks = [
    { name: "Teaching Overview", icon: <FaChalkboardTeacher />, path: "overview" },
    { name: "Class Timetable", icon: <FaCalendarAlt />, path: "timetable" },
    { name: "Attendance Insights", icon: <FaChartBar />, path: "attendance" },
    { name: "Student Profiles", icon: <FaUserGraduate />, path: "students" },
    { name: "Leave Portal", icon: <FaClipboardList />, path: "leave" },
    { name: "Assignments", icon: <FaTasks />, path: "assignments" },
    { name: "Class Notices", icon: <FaBell />, path: "notices" },
  ];

  const adminLinks = [
    { name: "Executive Overview", icon: <FaChartBar />, path: "overview" },
    { name: "Faculty Directory", icon: <FaUsers />, path: "teachers" },
    { name: "Daily Presence Register", icon: <FaClipboardList />, path: "attendance" },
    { name: "Leave Authorization", icon: <FaTasks />, path: "leaves" },
    { name: "Academic Scheduling", icon: <FaCalendarAlt />, path: "timetable" },
    { name: "Duty Reallocation", icon: <FaCogs />, path: "allocation" },
    { name: "Events Calendar", icon: <FaCalendarAlt />, path: "events" },
    { name: "Security Monitoring", icon: <FaShieldAlt />, path: "security" },
    { name: "Feedback Hub", icon: <FaComments />, path: "feedback" },
  ];

  const links = role === "admin" ? adminLinks : teacherLinks;

  return (
    <aside className="sidebar">
      <div className="sidebar-title">School ERP</div>
      <nav>
        {links.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <span className="icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
