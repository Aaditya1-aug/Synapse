import React from "react";
import "../../../styles/teacher.css";

const requests = [
  { name: "Student 23", reason: "Medical Leave", dates: "18–19 July", status: "Pending" },
  { name: "Student 12", reason: "Personal", dates: "20 July", status: "Pending" }
];

export default function LeaveRequests() {
  return (
    <>
      <h2 className="section-title">Leave Applications</h2>

      <div className="leave-list">
        {requests.map((r, i) => (
          <div key={i} className="leave-card">
            <div className="leave-top">
              <div className="avatar">{r.name.charAt(0)}</div>

              <div className="leave-meta">
                <h4>{r.name}</h4>
                <span className="leave-dates">{r.dates}</span>
              </div>

              <span className="leave-status pending">{r.status}</span>
            </div>

            <div className="leave-body">
              <p className="reason">{r.reason}</p>
            </div>

            <div className="actions">
              <button className="approve">Approve</button>
              <button className="reject">Reject</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
