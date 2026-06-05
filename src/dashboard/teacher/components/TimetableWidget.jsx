import React from "react";
import "../../../styles/teacher.css";

// ===== UPDATED TIMETABLE DATA =====
const timetableData = [
  { day: "Monday", slots: ["XI-A", "XI-A", "Free", "Free", "XI-D", "XI-D", "XII-D", "XII-A"] },
  { day: "Tuesday", slots: ["XI-D", "XII-A", "XII-A", "Free", "XII-D", "XII-D", "XI-A", "XI-A"] },
  { day: "Wednesday", slots: ["XII-D", "XI-D", "XI-D", "XII-A", "Free", "XI-A", "XI-A", "Free"] },
  { day: "Thursday", slots: ["XII-A", "XII-A", "Free", "XII-D", "XI-D", "Free", "XI-A", "XI-A"] },
  { day: "Friday", slots: ["XII-D", "XII-D", "Free", "XII-A", "XI-A", "Free", "XI-D", "XI-D"]},
  { day: "Saturday", slots: ["XII-D", "XI-D", "XI-D", "XII-A", "Free", "XI-A", "XI-A", "Free"] }
];

// ===== COMPONENT =====
export default function Timetable() {
  const periods = ["P1","P2","P3","P4","P5","P6","P7","P8"];

  return (
    <>
      <h2 className="section-title">My Timetable</h2>

      <div className="timetable-wrapper">
        <div className="timetable-grid">
          {/* Header */}
          <div className="timetable-header">Day</div>
          {periods.map((p) => (
            <div key={p} className="timetable-header">{p}</div>
          ))}

          {/* Rows */}
          {timetableData.map((row, index) => (
            <React.Fragment key={index}>
              <div className="timetable-day">{row.day}</div>
              {row.slots.map((subject, i) => (
                <div
                  key={i}
                  className={`timetable-cell ${subject === "Free" ? "free-slot" : "subject-slot"}`}
                  title={subject}
                >
                  {subject}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
}
