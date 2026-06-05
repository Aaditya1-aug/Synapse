import React from "react";
import { FaTimes, FaEnvelope, FaBook } from "react-icons/fa";
import "../../../styles/admin.css";

const dummyFaculty = [
  {
    id: 1,
    name: "Rahul Sharma",
    subject: "Mathematics",
    email: "rahul@school.edu",
    status: "Active",
    role: "Senior Lecturer",
    experience: "8 Years"
  },
  {
    id: 2,
    name: "Neha Verma",
    subject: "Physics",
    email: "neha@school.edu",
    status: "Active",
    role: "Assistant Professor",
    experience: "5 Years"
  },
  {
    id: 3,
    name: "Amit Joshi",
    subject: "Chemistry",
    email: "amit@school.edu",
    status: "Inactive",
    role: "Visiting Faculty",
    experience: "3 Years"
  }
];

export default function FacultyCards() {
  return (
    <div className="faculty-wrapper">
      <h2 className="section-title">Faculty Directory</h2>

      <div className="faculty-grid">
        {dummyFaculty.map((teacher) => (
          <div className="faculty-card" key={teacher.id}>

            {/* Remove icon */}
            <button className="remove-icon" title="Remove Faculty">
              <FaTimes />
            </button>

            {/* Header */}
            <div className="faculty-header">
              <h3>{teacher.name}</h3>
              <span
                className={`status-pill ${
                  teacher.status === "Active" ? "active" : "inactive"
                }`}
              >
                {teacher.status}
              </span>
            </div>

            {/* Details */}
            <div className="faculty-details">
              <p>
                <FaBook /> <strong>{teacher.subject}</strong>
              </p>
              <p>
                <FaEnvelope /> {teacher.email}
              </p>
              <p><strong>Role:</strong> {teacher.role}</p>
              <p><strong>Experience:</strong> {teacher.experience}</p>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
