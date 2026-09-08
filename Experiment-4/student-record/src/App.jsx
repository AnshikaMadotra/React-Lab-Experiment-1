import React from "react";

function Student({ id, name, course, marks }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>ID: {id}</p>
      <p>Course: {course}</p>
      <p>Marks: {marks}</p>
      <hr />
    </div>
  );
}

function App() {
  const students = [
    {
      id: 101,
      name: "Rahul",
      course: "B.Tech CSE",
      marks: 85
    },
    {
      id: 102,
      name: "Priya",
      course: "B.Tech CSE",
      marks: 90
    },
    {
      id: 103,
      name: "Aman",
      course: "B.Tech IT",
      marks: 78
    }
  ];

  return (
    <div>
      <h1>Student Records</h1>

      {students.map((student) => (
        <Student
          key={student.id}
          id={student.id}
          name={student.name}
          course={student.course}
          marks={student.marks}
        />
      ))}
    </div>
  );
}

export default App;