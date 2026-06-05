import React from "react";
import "../../../styles/teacher.css";

const notices = [
  {
    title: "Unit Test Schedule Released",
    content: "Unit tests for classes 8–10 will begin from 18th July.",
    priority: "high",
    date: "Today"
  },
  {
    title: "Staff Meeting",
    content: "Monthly staff meeting scheduled on Friday at 2:30 PM.",
    priority: "medium",
    date: "Yesterday"
  },
  {
    title: "Assignment Submission Reminder",
    content: "Please upload internal assessment marks by Monday.",
    priority: "low",
    date: "2 days ago"
  }
];

export default function TeacherNotices() {
  return (
    <>
      <h2 className="section-title">Class Notices</h2>

      <div className="notice-board">
        {notices.map((notice, index) => (
          <div key={index} className={`notice-card ${notice.priority}`}>
            <div className="notice-header">
              <h4>{notice.title}</h4>
              <span className="notice-date">{notice.date}</span>
            </div>
            <p>{notice.content}</p>
          </div>
        ))}
      </div>
    </>
  );
}
