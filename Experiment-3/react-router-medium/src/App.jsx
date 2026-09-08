import React from "react";
import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router-dom";

import Navbar from "./Components/Navbar";
import StudentList from "./Components/StudentList";
import StudentDetail from "./Components/StudentDetail";
import StudentRegistration from "./Components/StudentRegistration";

function App() {
    return (
        <BrowserRouter>
            <div style={{ padding: "20px" }}>

                <h1>Student Directory</h1>

                <Navbar />

                <hr />

                <Routes>
                    <Route
                        path="/"
                        element={<StudentList />}
                    />

                    <Route
                        path="/students/:id"
                        element={<StudentDetail />}
                    />

                    <Route
                        path="/register"
                        element={<StudentRegistration />}
                    />
                </Routes>

            </div>
        </BrowserRouter>
    );
}

export default App;