import React, { useState } from "react";
import axios from "axios";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "donor",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      alert("Registered successfully ✅");
    } catch (err) {
      alert(err.response?.data?.message || "Error ❌");
    }
  };

  return (
    <div style={container}>

      {/* LEFT SIDE */}
      <div style={left}>
        <h1 style={{ color: "white" }}>SmartWaste</h1>
        <p style={{ color: "white", maxWidth: "300px" }}>
          Join us in reducing food waste and helping people in need.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div style={right}>
        <div style={card}>
          <h2>Create Account</h2>

          <form onSubmit={handleSubmit}>
            <input
              style={input}
              placeholder="Full Name"
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              style={input}
              placeholder="Email Address"
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <input
              style={input}
              type="password"
              placeholder="Password"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            <button style={btn}>Register</button>
          </form>

          <p style={{ marginTop: "10px" }}>
            Already have an account? <a href="/login">Login</a>
          </p>
        </div>
      </div>
    </div>
  );
}

/* 🎨 STYLES */

const container = {
  display: "flex",
  height: "100vh",
};

const left = {
  flex: 1,
  background: "linear-gradient(to bottom right, #16a34a, #4ade80)",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
};

const right = {
  flex: 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f9fafb",
};

const card = {
  background: "white",
  padding: "40px",
  borderRadius: "12px",
  width: "320px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
};

const input = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const btn = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  background: "#16a34a",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default Register;