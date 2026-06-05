import React from "react";

export default function StudentCards() {
  const totalStudents = 39;

  // 🔹 Names list (tuple-like / immutable)
  const studentNames = Object.freeze([
  "AADITYA PANDEY",
  "ABHINAV SINGH",
  "ABHISHEK SINGH",
  "ACHYUT VEER SINGH",
  "ADITI SRIVASTAVA",
  "ADITYA PANJWANI",
  "AKSHITA VERMA",
  "ANANYA KANOJIA",
  "ANURAG PRAJAPATI",
  "ANUSHREE SINGH",
  "ARJIT DIWAKAR",
  "ASTHA",
  "AYUSHMAAN YADAV",
  "DEEPALI PRAJAPATI",
  "DEVANSH UPADHYAY",
  "FALAK SIDDIQUI",
  "HARDIK GUPTA",
  "HARSH VARDHAN SINGH",
  "HARSHITA RAJ",
  "IPSHITA GHOSAL",
  "JEEVIKA MISHRA",
  "KARMANPREET KAUR",
  "KHYATI AWASTHI",
  "KRISHNA RAI",
  "PRANJAL KUMAR",
  "PRATEEK YADAV",
  "PRATIKSHA",
  "RANVEER JAISWAL",
  "RISHABH DOHRE",
  "RITESH KUMAR",
  "SAMARTH DWIVEDI",
  "SHASHANK SINGH",
  "SHIVANSH GUPTA",
  "SIMRAN SINGH",
  "TANYA KUMARI",
  "UTTAM SINGH",
  "VAIBHAVI YADAV",
  "VIMAL MISHRA",
  "VINAY GUPTA"
]);

  // 🔹 Generate ranks
  const ranks = Array.from({ length: totalStudents }, (_, i) => i + 1);

  const firstRank = 1;
  const lastRank = totalStudents;

  // 🔹 Shuffle ranks except first & last
  const shuffledMiddleRanks = ranks
    .filter(rank => rank !== firstRank && rank !== lastRank)
    .map(value => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);

  // 🔹 Build final rank array
  const shuffledRanks = Array(totalStudents);
  shuffledRanks[0] = firstRank;                       // Student ID 1
  shuffledRanks[totalStudents - 1] = lastRank;        // Student ID 20

  shuffledMiddleRanks.forEach((rank, index) => {
    shuffledRanks[index + 1] = rank; // fill from ID 2 → 19
  });

  // 🔹 Generate student data
  const students = Array.from({ length: totalStudents }, (_, i) => ({
    id: i + 1,
    name: studentNames[i],
    rank: shuffledRanks[i],
    attendance: Math.floor(Math.random() * 31) + 70
  }));

  return (
    <div className="widget-card">
      <h3>Student Profiles</h3>

      <div className="student-grid">
        {students.map((student) => (
          <div key={student.id} className="student-card">

            {student.rank === 39 && <div className="badge">NOOB</div>}
            {student.rank === 1 && <div className="badge">First</div>}
            {student.rank === 2 && <div className="badge">Second</div>}
            {student.rank === 3 && <div className="badge">Third</div>}

            <div className="avatar">{student.id}</div>
            <strong>{student.name}</strong>
            <p>Roll No: {student.id}</p>
            <p>Attendance: {student.attendance}%</p>
            <p>Rank: {student.rank}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
