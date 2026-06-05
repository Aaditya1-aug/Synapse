import React from "react";

export default function LeavePanel() {
  return (
    <div className="widget-card">
      <h3>Leave Applications</h3>

      {/* Apply Leave */}
      <button className="primary-btn">
        Submit Leave Application
      </button>

      {/* Leave History */}
      <div className="leave-list">
        <div className="leave-item pending">
          <div>
            <strong>Medical Leave</strong>
            <p>12 Jan 2026</p>
          </div>
          <span className="status pending">Pending Review</span>
        </div>

        <div className="leave-item approved">
          <div>
            <strong>Personal Leave</strong>
            <p>04 Jan 2026</p>
          </div>
          <span className="status approved">Approved</span>
        </div>

        <div className="leave-item reverted">
          <div>
            <strong>Casual Leave</strong>
            <p>28 Dec 2025</p>
          </div>
          <span className="status reverted">Reverted</span>
        </div>
      </div>
    </div>
  );
}
