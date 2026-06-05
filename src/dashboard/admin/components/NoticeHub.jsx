import React from "react";
import "../../../styles/admin.css";

const notices = [
  {
    title: "Revised Examination Schedule",
    date: "22 Jan 2026",
    priority: "High",
    department: "Examinations"
  },
  {
    title: "Staff Meeting on Curriculum Review",
    date: "24 Jan 2026",
    priority: "Medium",
    department: "Academics"
  },
  {
    title: "Submission of Internal Assessment Marks",
    date: "27 Jan 2026",
    priority: "High",
    department: "Academic Office"
  },
  {
    title: "Maintenance Downtime – Biometric System",
    date: "28 Jan 2026",
    priority: "Low",
    department: "IT Cell"
  },
  {
    title: "Updated Leave Policy for Faculty",
    date: "30 Jan 2026",
    priority: "Medium",
    department: "Administration"
  }
];

export default function NoticeHub() {
  return (
    <div className="notice-wrapper">
      <h2 className="section-title">Administrative Communications</h2>

      <div className="notice-grid">
        {notices.map((n, i) => (
          <div className="notice-card" key={i}>
            <div className="notice-header">
              <span
                className={`priority-pill ${n.priority.toLowerCase()}`}
              >
                {n.priority}
              </span>
              <span className="notice-date">{n.date}</span>
            </div>

            <h4 className="notice-title">{n.title}</h4>

            <p className="notice-dept">
              Issued by: <strong>{n.department}</strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
