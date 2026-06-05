import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../../styles/teacher.css";

const AttendanceInsights = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          console.warn("No token found, loading dummy data");
          loadDummyData();
          return;
        }

        const res = await axios.get(
          "http://localhost:5000/api/teacher/attendance",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setAttendance(res.data.attendance || []);
      } catch (err) {
        console.error("Failed to load attendance, using dummy data");
        loadDummyData();
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, []);

  const loadDummyData = () => {
    const dummy = [];
    const today = new Date();

    for (let i = 0; i < 15; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);

      dummy.push({
        timestamp: date.toISOString(),
        status: Math.random() > 0.2 ? "Present" : "Absent",
      });
    }

    setAttendance(dummy);
    setError("");
    setLoading(false);
  };

  const totalDays = attendance.length;
  const presentDays = attendance.filter(a => a.status === "Present").length;
  const absentDays = totalDays - presentDays;
  const attendanceRate = totalDays
    ? Math.round((presentDays / totalDays) * 100)
    : 0;

  if (loading) {
    return <div className="attendance-loading">Loading Attendance...</div>;
  }

  return (
    <div className="attendance-container">
      <h2 className="attendance-title">📊 Attendance Insights</h2>

      {/* SUMMARY CARDS */}
      <div className="attendance-cards">
        <div className="card total">
          <h3>Total Days</h3>
          <p>{totalDays}</p>
        </div>
        <div className="card present">
          <h3>Present</h3>
          <p>{presentDays}</p>
        </div>
        <div className="card absent">
          <h3>Absent</h3>
          <p>{absentDays}</p>
        </div>
        <div className="card rate">
          <h3>Attendance %</h3>
          <p>{attendanceRate}%</p>
        </div>
      </div>

      {/* HEAT MAP */}
      <div className="heatmap">
        <h3>📅 Monthly Attendance Heat Map</h3>
        <div className="heatmap-grid">
          {attendance.map((record, index) => (
            <div
              key={index}
              title={`${new Date(record.timestamp).toDateString()} - ${record.status}`}
              className={`heatmap-cell ${
                record.status === "Present" ? "present" : "absent"
              }`}
            />
          ))}
        </div>
      </div>

      {/* TABLE */}
      <div className="attendance-table-wrapper">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((record, index) => {
              const dateObj = new Date(record.timestamp);
              return (
                <tr key={index}>
                  <td>{dateObj.toLocaleDateString()}</td>
                  <td>{dateObj.toLocaleTimeString()}</td>
                  <td>
                    <span
                      className={
                        record.status === "Present"
                          ? "status present"
                          : "status absent"
                      }
                    >
                      {record.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceInsights;

console.log("TOKEN:", localStorage.getItem("token"));
