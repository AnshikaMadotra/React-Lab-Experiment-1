import React from "react";
import { useParams } from "react-router-dom";

function StudentDetail() {
    const { id } = useParams();

    const students = [
        {
            id: 101,
            name: "Anshika",
            email: "anshika@example.com",
            course: "B.Tech CSE",
        },
        {
            id: 102,
            name: "Rahul",
            email: "rahul@example.com",
            course: "B.Tech CSE",
        },
        {
            id: 103,
            name: "Priya",
            email: "priya@example.com",
            course: "B.Tech ECE",
        },
    ];

    const student = students.find(
        (student) => student.id === Number(id)
    );

    if (!student) {
        return <h2>Student Not Found</h2>;
    }

    return (
        <div>
            <h2>Student Details</h2>

            <p><strong>ID:</strong> {student.id}</p>
            <p><strong>Name:</strong> {student.name}</p>
            <p><strong>Email:</strong> {student.email}</p>
            <p><strong>Course:</strong> {student.course}</p>
        </div>
    );
}

export default StudentDetail;