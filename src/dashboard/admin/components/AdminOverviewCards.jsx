import React from "react";
import {
  FaUserTie,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
  FaCalendarTimes,
  FaFingerprint
} from "react-icons/fa";

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

const checkInData = [
  { time: "8:30–8:45", count: 6 },
  { time: "8:45–9:00", count: 18 },
  { time: "9:00–9:15", count: 12 },
  { time: "9:15–9:30", count: 4 },
  { time: "After 9:30", count: 2 }
];
import {
  LineChart, Line
} from "recharts";

const consistencyData = [
  { day: "Mon", score: 92 },
  { day: "Tue", score: 89 },
  { day: "Wed", score: 94 },
  { day: "Thu", score: 90 },
  { day: "Fri", score: 87 }
];
import {
  ScatterChart, Scatter
} from "recharts";

const correlationData = [
  { late: 1, leave: 0 },
  { late: 2, leave: 1 },
  { late: 3, leave: 1 },
  { late: 4, leave: 2 },
  { late: 5, leave: 3 }
];

export default function AdminOverviewCards() {
  return (
    <div className="dashboard-wrapper">

      {/* === Overview Cards (6) === */}
      <div className="overview-grid six">
        <div className="overview-card faculty">
          <div className="icon-box"><FaUserTie /></div>
          <div className="card-info">
            <h4>Total Faculty</h4>
            <p className="metric">42</p>
            <span className="sub">Registered staff</span>
          </div>
        </div>

        <div className="overview-card present">
          <div className="icon-box"><FaCheckCircle /></div>
          <div className="card-info">
            <h4>Present Today</h4>
            <p className="metric">38</p>
            <span className="sub">Active today</span>
          </div>
        </div>

        <div className="overview-card leave">
          <div className="icon-box"><FaCalendarTimes /></div>
          <div className="card-info">
            <h4>On Leave</h4>
            <p className="metric">4</p>
            <span className="sub">Approved leaves</span>
          </div>
        </div>

        <div className="overview-card late">
          <div className="icon-box"><FaClock /></div>
          <div className="card-info">
            <h4>Late Check-ins</h4>
            <p className="metric">3</p>
            <span className="sub">Delayed entries</span>
          </div>
        </div>

        <div className="overview-card biometric">
          <div className="icon-box"><FaFingerprint /></div>
          <div className="card-info">
            <h4>Biometric Failures</h4>
            <p className="metric">1</p>
            <span className="sub">Retry required</span>
          </div>
        </div>

        <div className="overview-card pending">
          <div className="icon-box"><FaExclamationTriangle /></div>
          <div className="card-info">
            <h4>Pending Actions</h4>
            <p className="metric">4</p>
            <span className="sub">Admin review</span>
          </div>
        </div>
      </div>

      {/* === Insight Graphs === */}
    <div className="dashboard-charts">
      <div className="chart-card">
        <h3>Check-in Time Distribution</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={checkInData}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-card">
        <h3>Weekly Presence Consistency</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={consistencyData}>
            <XAxis dataKey="day" />
            <YAxis domain={[80, 100]} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#16a34a"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-card">
        <h3>Leave vs Late Correlation</h3>
        <ResponsiveContainer width="100%" height={220}>
          <ScatterChart>
            <XAxis dataKey="late" name="Late Check-ins" />
            <YAxis dataKey="leave" name="Leaves Taken" />
            <Tooltip cursor={{ strokeDasharray: "3 3" }} />
            <Scatter data={correlationData} fill="#dc2626" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
  );
}
