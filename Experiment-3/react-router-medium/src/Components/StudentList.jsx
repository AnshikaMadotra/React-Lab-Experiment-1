import React from "react";
import { Link } from "react-router-dom";

function StudentList() {
    const students = [
        {
            id: 101,
            name: "Anshika",
            course: "B.Tech CSE",
        },
        {
            id: 102,
            name: "Rahul",
            course: "B.Tech CSE",
        },
        {
            id: 103,
            name: "Priya",
            course: "B.Tech ECE",
        },
    ];

    return (
        <div>
            <h2>Student Directory</h2>

            {students.map((student) => (
                <div key={student.id}>
                    <h3>{student.name}</h3>
                    <p>Course: {student.course}</p>

                    <Link to={`/students/${student.id}`}>
                        View Details
                    </Link>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default StudentList;