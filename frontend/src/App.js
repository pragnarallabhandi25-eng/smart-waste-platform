import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Donate from "./pages/Donate";

function Home() {
  return (
    <div>

      {/* NAVBAR */}
      <nav style={nav}>
        <h2 style={{ color: "green" }}>SmartWaste</h2>

        <div>
          <Link to="/" style={navLink}>Home</Link>
          <Link to="/donate" style={navLink}>Donate</Link>
          <Link to="/login" style={navLink}>Login</Link>
          <Link to="/register" style={navLink}>Register</Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={hero}>
        <div style={overlay}></div>
        <div style={{ zIndex: 2 }}>
          <h1>Reduce Waste, Feed Lives 🌍</h1>
          <p>Donate food. Save people. Save planet.</p>
          <Link to="/donate" style={btn}>Donate Now</Link>
        </div>
      </section>

      {/* FEATURES */}
      <section style={section}>
        <h2>Our Features</h2>

        <div style={flex}>
          <div style={card}>
            <h3>🍱 Donate Food</h3>
            <p>Share extra food easily</p>
          </div>

          <div style={card}>
            <h3>🤝 NGOs</h3>
            <p>Connect with organizations</p>
          </div>

          <div style={card}>
            <h3>📊 Impact</h3>
            <p>Track your contribution</p>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section style={{ ...section, background: "#f9fafb" }}>
        <h2>Why It Matters</h2>
        <p>"One-third of all food is wasted while millions go hungry."</p>
        <p>"Your one donation can feed many lives."</p>
      </section>

    </div>
  );
}

/* STYLES */

const nav = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px 40px",
  background: "white",
};

const navLink = {
  margin: "0 10px",
  textDecoration: "none",
};

const hero = {
  height: "100vh",
  backgroundImage: "url('/smartwaste.png')",
  backgroundSize: "cover",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  color: "white",
  textAlign: "center",
  position: "relative",
};

const overlay = {
  position: "absolute",
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.6)",
};

const section = {
  padding: "80px 20px",
  textAlign: "center",
};

const flex = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
};

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  width: "250px",
};

const btn = {
  padding: "10px 20px",
  background: "green",
  color: "white",
  textDecoration: "none",
};

/* ROUTES */

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/donate" element={<Donate />} />
      </Routes>
    </Router>
  );
}

export default App;