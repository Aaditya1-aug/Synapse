import React from "react";
import {
  FaBookOpen,
  FaClock,
  FaChartLine,
  FaFileAlt,
  FaTasks,
  FaUserCheck
} from "react-icons/fa";
import "../../../styles/admin.css";

/* ===== DATA ===== */
const weeklyClasses = [
  { day: "Mon", classes: 5, hwReviewed: 2 },
  { day: "Tue", classes: 6, hwReviewed: 3 },
  { day: "Wed", classes: 6, hwReviewed: 4 },
  { day: "Thu", classes: 4, hwReviewed: 3 },
  { day: "Fri", classes: 5, hwReviewed: 1 },
  { day: "Sat", classes: 6, hwReviewed: 4 }
];

const attendanceRate = 96;

export default function OverviewCards() {
  return (
    <div className="teacher-dashboard">
      {/* ===== SUMMARY CARDS (3x2) ===== */}
      <div className="overview-grid six">
        <SummaryCard icon={<FaBookOpen />} title="Subjects Assigned" value="5" />
        <SummaryCard icon={<FaClock />} title="Classes Today" value="4" />
        <SummaryCard icon={<FaTasks />} title="Weekly Hours" value="22" />
        <SummaryCard icon={<FaChartLine />} title="Attendance Rate" value="96%" />
        <SummaryCard icon={<FaUserCheck />} title="Homework Reviewed" value="18" />
        <SummaryCard icon={<FaFileAlt />} title="Pending Requests" value="1" />
      </div>

      {/* ===== GRAPHS (3 IN FIRST ROW) ===== */}
      <div className="teacher-visuals three-graphs">
        <VisualCard title="Weekly Classes Trend" subtitle="Classes conducted per day">
          <ClassesLineGraph data={weeklyClasses} />
        </VisualCard>
        <VisualCard title="Attendance Rate" subtitle="Your weekly attendance">
          <AttendanceDonut value={attendanceRate} />
        </VisualCard>

      </div>
    </div>
  );
}

/* ===== COMPONENTS ===== */
function SummaryCard({ icon, title, value }) {
  return (
    <div className="overview-card teacher">
      <div className="card-icon">{icon}</div>
      <h4>{title}</h4>
      <p>{value}</p>
    </div>
  );
}

function VisualCard({ title, subtitle, children }) {
  return (
    <div className="visual-card">
      <h4>{title}</h4>
      <p className="visual-sub">{subtitle}</p>
      {children}
    </div>
  );
}

/* ===== GRAPH COMPONENTS ===== */

// 1️⃣ Line Graph: Weekly Classes Trend
function ClassesLineGraph({ data }) {
  const max = Math.max(...data.map(d => d.classes));
  const points = data.map((d, i) => {
    const x = (i / (data.length)) * 560 + 20;
    const y = 90 - (d.classes / max) * 60;
    return { x, y, day: d.day, value: d.classes };
  });
  const path = points.map(p => `${p.x},${p.y}`).join(" ");

  return (
    <div className="graph-container">
      <svg viewBox="0 0 500 110">
        {/* grid */}
        {[30, 60, 90].map((y, i) => (
          <line key={i} x1="20" y1={y} x2="180" y2={y} stroke="var(--graph-grid)" strokeWidth="0.5" />
        ))}

        {/* line */}
        <polyline points={path} stroke="var(--accent)" fill="none" strokeWidth="3" />

        {/* points */}
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="4" fill="var(--accent)" />
        ))}
      </svg>

      {/* labels */}
      <div className="graph-labels">
        {points.map((p, i) => (
          <span key={i}>{p.day}</span>
        ))}
      </div>
    </div>
  );
}

// 3️⃣ Donut Graph: Attendance Rate
function AttendanceDonut({ value }) {
  const circumference = 2 * Math.PI * 50;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="attendance-ring">
      <svg width="120" height="120">
        <circle cx="60" cy="60" r="50" fill="none" stroke="var(--graph-grid)" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span>{value}%</span>
    </div>
  );
}


