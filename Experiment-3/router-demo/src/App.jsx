import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
} from "react-router-dom";

import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contacts";

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: "20px" }}>
        <h1>React Router v7 Demo</h1>

        {/* Simple Links */}
        <div>
          <h3>Simple Links:</h3>

          <Link to="/">Home</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/contact">Contact</Link>
        </div>

        {/* Open Link in New Tab */}
        <div>
          <h4>Open in New Tab (Link):</h4>

          <Link
            to="/about"
            target="_blank"
            rel="noopener noreferrer"
          >
            About Page
          </Link>
        </div>

        <hr />

        {/* Navigation Bar */}
        <div>
          <h3>Navigation Bar (NavLink with active styles):</h3>

          <NavLink
            to="/"
            end
            style={({ isActive }) => ({
              color: isActive ? "white" : "blue",
              backgroundColor: isActive ? "green" : "transparent",
              padding: "5px 10px",
              borderRadius: "5px",
              textDecoration: "none",
            })}
          >
            Home
          </NavLink>{" "}
          |{" "}

          <NavLink
            to="/about"
            style={({ isActive }) => ({
              color: isActive ? "white" : "blue",
              backgroundColor: isActive ? "green" : "transparent",
              padding: "5px 10px",
              borderRadius: "5px",
              textDecoration: "none",
            })}
          >
            About
          </NavLink>{" "}
          |{" "}

          <NavLink
            to="/contact"
            style={({ isActive }) => ({
              color: isActive ? "white" : "blue",
              backgroundColor: isActive ? "green" : "transparent",
              padding: "5px 10px",
              borderRadius: "5px",
              textDecoration: "none",
            })}
          >
            Contact
          </NavLink>
        </div>

        {/* Open NavLink in New Tab */}
        <div>
          <h4>Open in New Tab (NavLink):</h4>

          <NavLink
            to="/contact"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "purple" }}
          >
            Contact Page
          </NavLink>
        </div>

        <hr />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;