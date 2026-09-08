import React, { useState } from "react";

function StudentCard({ student }) {
  return (
    <div>
      <h3>{student.name}</h3>
      <p>ID: {student.id}</p>
      <p>Course: {student.course}</p>
      <p>Marks: {student.marks}</p>
      <hr />
    </div>
  );
}

function App() {
  const students = [
    { id: 101, name: "Rahul", course: "CSE", marks: 85 },
    { id: 102, name: "Priya", course: "CSE", marks: 92 },
    { id: 103, name: "Aman", course: "IT", marks: 78 },
    { id: 104, name: "Simran", course: "ECE", marks: 88 },
  ];

  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("All");

  const filteredStudents = students.filter((student) => {
    const matchesName = student.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCourse =
      course === "All" || student.course === course;

    return matchesName && matchesCourse;
  });

  return (
    <div>
      <h1>Student Records</h1>

      <input
        type="text"
        placeholder="Search student"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      >
        <option value="All">All Courses</option>
        <option value="CSE">CSE</option>
        <option value="IT">IT</option>
        <option value="ECE">ECE</option>
      </select>

      {filteredStudents.length > 0 ? (
        filteredStudents.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
          />
        ))
      ) : (
        <p>No student found.</p>
      )}
    </div>
  );
}

export default App;