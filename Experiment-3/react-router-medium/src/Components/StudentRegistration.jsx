import React, { useState } from "react";

function StudentRegistration() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        alert(
            `Student Registered!\nName: ${name}\nEmail: ${email}\nCourse: ${course}`
        );

        setName("");
        setEmail("");
        setCourse("");
    };

    return (
        <div>
            <h2>Student Registration</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name: </label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Email: </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Course: </label>
                    <select
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        required
                    >
                        <option value="">Select Course</option>
                        <option value="B.Tech CSE">B.Tech CSE</option>
                        <option value="B.Tech ECE">B.Tech ECE</option>
                        <option value="B.Tech IT">B.Tech IT</option>
                    </select>
                </div>

                <br />

                <button type="submit">
                    Register
                </button>
            </form>
        </div>
    );
}

export default StudentRegistration;