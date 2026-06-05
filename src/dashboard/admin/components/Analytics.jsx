import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

/* ================================
   Demo Analytics Data
================================ */

// 1. Attendance (Present vs Absent)
const attendanceData = [
  { month: "Jan", Present: 88, Absent: 12 },
  { month: "Feb", Present: 92, Absent: 8 },
  { month: "Mar", Present: 85, Absent: 15 },
  { month: "Apr", Present: 90, Absent: 10 },
  { month: "May", Present: 94, Absent: 6 },
];

// 2. Leave status
const leaveStatusData = [
  { name: "Approved", value: 42 },
  { name: "Pending", value: 18 },
  { name: "Rejected", value: 10 },
];

// 3. Faculty per department
const facultyDeptData = [
  { dept: "Science", count: 18 },
  { dept: "Maths", count: 14 },
  { dept: "Arts", count: 12 },
  { dept: "Sports", count: 4 },
  { dept: "Litrature", count: 14 },
  { dept: "Proctorial", count: 16 },
];

// 4. Student strength growth
const studentGrowthData = [
  { year: "2017", students: 987 },
  { year: "2018", students: 1167 },
  { year: "2019", students: 1343 },
  { year: "2020", students: 763 },
  { year: "2021", students: 862 },
  { year: "2022", students: 1276 },
  { year: "2023", students: 1568 },
  { year: "2024", students: 1913 },
  { year: "2025", students: 2343 },
];

// 5. Daily attendance trend
const dailyAttendanceData = [
  { day: "Mon", percentage: 88 },
  { day: "Tue", percentage: 94 },
  { day: "Wed", percentage: 96 },
  { day: "Thu", percentage: 89 },
  { day: "Fri", percentage: 94 },
  { day: "Sat", percentage: 76 },
];

// 6. Monthly leave count
const monthlyLeaveData = [
  { month: "Jan", leaves: 8 },
  { month: "Feb", leaves: 12 },
  { month: "Mar", leaves: 10 },
  { month: "Apr", leaves: 6 },
  { month: "May", leaves: 9 },
];

const COLORS = ["#10b981", "#f59e0b", "#ef4444"];

export default function Analytics() {
  return (
    <div className="admin-analytics">
      {/* 1️⃣ Attendance Overview */}
      <div className="admin-card">
        <h3>Monthly Attendance Overview</h3>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={attendanceData}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area
              type="monotone"
              dataKey="Present"
              stroke="#2563eb"
              fill="#bfdbfe"
            />
            <Area
              type="monotone"
              dataKey="Absent"
              stroke="#ef4444"
              fill="#fecaca"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* 2️⃣ Faculty Distribution */}
      <div className="admin-card">
        <h3>Faculty Distribution by Department</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={facultyDeptData}>
            <XAxis dataKey="dept" />
            <YAxis />
            <Tooltip />
            <Legend /> 
            <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 3️⃣ Leave Application Status */}
      <div className="admin-card">
        <h3>Leave Application Status</h3>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={leaveStatusData}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={85}
              label
              paddingAngle={4}
            >
              {leaveStatusData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* 4️⃣ Student Growth */}
      <div className="admin-card">
        <h3>Student Strength Growth</h3>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={studentGrowthData}>
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="students"
              stroke="#16a34a"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 5️⃣ Weekly Attendance */}
      <div className="admin-card">
        <h3>Weekly Attendance Percentage</h3>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={dailyAttendanceData}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="percentage"
              stroke="#f97316"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 6️⃣ Monthly Leave Count */}
      <div className="admin-card">
        <h3>Monthly Leave Count</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={monthlyLeaveData}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="leaves" fill="#ec4899" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
