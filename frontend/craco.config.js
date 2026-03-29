import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CountUp from "react-countup";

import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddDonation from "./pages/AddDonation";

function Home() {
  return (
    <div>

      {/* 🔥 FULL SCREEN HERO */}
      <div
        style={{
          minHeight: "100vh",
          width: "100%",
          backgroundImage: "url('/food.jpg')", // your image in public folder
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Overlay */}
        <div
          style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            padding: "40px",
            borderRadius: "10px",
            textAlign: "center",
            color: "white",
          }}
        >
          <h1 style={{ fontSize: "50px", fontWeight: "bold" }}>
            Smart Waste Management 🌱
          </h1>

          <p style={{ marginTop: "10px", fontSize: "18px" }}>
            Reduce waste. Feed lives. Create impact.
          </p>

          <a
            href="/register"
            style={{
              marginTop: "20px",
              display: "inline-block",
              backgroundColor: "#16a34a",
              padding: "10px 20px",
              borderRadius: "20px",
              color: "white",
              textDecoration: "none",
            }}
          >
            Get Started
          </a>
        </div>
      </div>

      {/* 🔥 STATS SECTION */}
      <div
        style={{
          padding: "60px",
          textAlign: "center",
          backgroundColor: "#f0fdf4",
        }}
      >
        <h2 style={{ marginBottom: "30px" }}>Impact Statistics</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h2 style={{ fontSize: "40px", color: "green" }}>
              <CountUp end={1300000000} duration={3} />+
            </h2>
            <p>Food Tons Wasted / Year</p>
          </div>

          <div>
            <h2 style={{ fontSize: "40px", color: "green" }}>
              <CountUp end={800000000} duration={3} />+
            </h2>
            <p>People Hungry Daily</p>
          </div>

          <div>
            <h2 style={{ fontSize: "40px", color: "green" }}>
              <CountUp end={5} duration={2} />
            </h2>
            <p>Meals Per Donation</p>
          </div>
        </div>
      </div>

      {/* 🔥 FEATURES */}
      <div
        style={{
          padding: "60px",
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
          textAlign: "center",
        }}
      >
        <div>
          <h2>🍱 Donate Food</h2>
          <p>Share excess food easily</p>
        </div>

        <div>
          <h2>🤝 NGOs</h2>
          <p>Connect with organizations</p>
        </div>

        <div>
          <h2>📊 Impact</h2>
          <p>Track your contribution</p>
        </div>
      </div>

      {/* 🔥 QUOTES */}
      <div
        style={{
          padding: "50px",
          textAlign: "center",
          backgroundColor: "#fafafa",
        }}
      >
        <h2>💬 Why It Matters</h2>

        <p style={{ marginTop: "20px" }}>
          “One-third of all food produced is wasted while millions go hungry.”
        </p>

        <p>
          “Your one donation can feed multiple people.”
        </p>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-donation" element={<AddDonation />} />
      </Routes>
    </Router>
  );
}

export default App;