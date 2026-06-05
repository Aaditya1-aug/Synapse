import React from "react";
import "../../../styles/admin.css";

const attendanceData = [
  {
    id: 1,
    name: "Rahul Sharma",
    checkIn: "08:45 AM",
    checkOut: "03:10 PM",
    logout: "Completed",
    status: "Present"
  },
  {
    id: 2,
    name: "Neha Verma",
    checkIn: "09:05 AM",
    checkOut: "--",
    logout: "Pending",
    status: "Present"
  },
  {
    id: 3,
    name: "Amit Joshi",
    checkIn: "--",
    checkOut: "--",
    logout: "—",
    status: "Absent"
  }
];

export default function PresenceLedger() {
  const today = new Date().toLocaleDateString();

  return (
    <div className="admin-page">
      <h2 className="section-title">
        Faculty Presence Ledger
        <span className="sub-date"> — {today}</span>
      </h2>

      <div className="attendance-table-wrapper">
        <table className="attendance-modern-table">
          <thead>
            <tr>
              <th>Faculty</th>
              <th>Check-in</th>
              <th>Check-out</th>
              <th>Log-out</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {attendanceData.map((row) => (
              <tr key={row.id}>
                <td className="faculty-cell">
                  <div className="faculty-name">{row.name}</div>
                  <div className="faculty-id">ID #{row.id}</div>
                </td>

                <td>{row.checkIn}</td>
                <td>{row.checkOut}</td>

                <td>
                  <span className={`logout-tag ${row.logout.toLowerCase()}`}>
                    {row.logout}
                  </span>
                </td>

                <td>
                  <span
                    className={`status ${
                      row.status === "Present" ? "active" : "inactive"
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
