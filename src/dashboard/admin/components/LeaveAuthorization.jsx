import React from "react";
import "../../../styles/admin.css";

const leaveRequests = [
  {
    id: 1,
    name: "Neha Verma",
    department: "Physics",
    from: "25 Jan 2026",
    to: "27 Jan 2026",
    reason: "Medical leave",
    status: "Pending"
  },
  {
    id: 2,
    name: "Amit Joshi",
    department: "Chemistry",
    from: "26 Jan 2026",
    to: "26 Jan 2026",
    reason: "Personal work",
    status: "Pending"
  }
];

export default function LeaveAuthorization() {
  return (
    <div className="leave-wrapper">
      <h2 className="section-title">Leave Authorization Panel</h2>

      <div className="leave-grid">
        {leaveRequests.map((leave) => (
          <div className="leave-card" key={leave.id}>

            {/* Header */}
            <div className="leave-header">
              <div>
                <h3 className="leave-name">{leave.name}</h3>
                <span className="leave-dept">{leave.department}</span>
              </div>

              <span className="leave-status pending">
                {leave.status}
              </span>
            </div>

            {/* Details */}
            <div className="leave-details">
              <p>
                <strong>Duration:</strong> {leave.from} → {leave.to}
              </p>
              <p>
                <strong>Reason:</strong> {leave.reason}
              </p>
            </div>

            {/* Actions */}
            <div className="leave-actions">
              <button className="leave-btn approve">
                Approve
              </button>
              <button className="leave-btn reject">
                Reject
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
