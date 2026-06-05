import React from "react";
import "../../../styles/admin.css";

const events = [
  { date: "28 Jan", title: "Faculty Development Program" },
  { date: "02 Feb", title: "Annual Sports Meet" },
  { date: "10 Feb", title: "Internal Assessment Review" }
];

export default function AcademicCalendar() {
  return (
    <div className="calendar-container">
      <h2 className="calendar-heading">
        Academic Engagement Calendar
      </h2>

      <div className="calendar-timeline">
        {events.map((event, index) => (
          <div className="calendar-item" key={index}>
            <div className="calendar-date-box">
              {event.date}
            </div>

            <div className="calendar-content">
              <h4>{event.title}</h4>
              <p>Academic Event</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
