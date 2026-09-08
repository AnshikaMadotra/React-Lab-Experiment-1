import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Outlet
} from "react-router-dom";

// Layout Component
function Layout() {
  return (
    <div>
      <h1>My Shop</h1>

      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/products">Products</Link> |{" "}
        <Link to="/about">About</Link>
      </nav>

      <hr />

      {/* Child routes will appear here */}
      <Outlet />

      <hr />

      <p>© 2025 My Shop</p>
    </div>
  );
}

// Home Page
function Home() {
  return <h2>Welcome to My Shop!</h2>;
}

// About Page
function About() {
  return <h2>About Us</h2>;
}

// Products Page
function Products() {
  return (
    <div>
      <h2>Products</h2>

      <nav>
        <Link to="phones">Phones</Link> |{" "}
        <Link to="laptops">Laptops</Link> |{" "}
        <Link to="camera">Camera</Link>
      </nav>

      <br />

      {/* Nested child routes appear here */}
      <Outlet />
    </div>
  );
}

// Product Categories
function Phones() {
  return <h3>Phones Category</h3>;
}

function Laptops() {
  return <h3>Laptops Category</h3>;
}

function Camera() {
  return <h3>Camera Category</h3>;
}

// App
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Parent Route */}
        <Route path="/" element={<Layout />}>

          {/* Default Child Route */}
          <Route index element={<Home />} />

          {/* Normal Child Route */}
          <Route path="about" element={<About />} />

          {/* Nested Products Route */}
          <Route path="products" element={<Products />}>

            {/* Nested Child Routes */}
            <Route path="phones" element={<Phones />} />

            <Route path="laptops" element={<Laptops />} />

            <Route path="camera" element={<Camera />} />

          </Route>

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;