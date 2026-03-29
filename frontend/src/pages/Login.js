import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      alert("Login success ✅");
      localStorage.setItem("token", res.data.token);
    } catch (err) {
      alert(err.response?.data?.message || "Login failed ❌");
    }
  };

  return (
    <div style={container}>
      {/* LEFT IMAGE */}
      <div style={left}></div>

      {/* RIGHT FORM */}
      <div style={right}>
        <div style={card}>
          <h2 style={title}>Welcome Back 👋</h2>
          <p style={subtitle}>Login to continue helping people</p>

          <form onSubmit={handleSubmit}>
            <input
              style={input}
              placeholder="Email"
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

            <button style={btn}>Login</button>
          </form>

          <div style={divider}>
            <span style={orText}>OR</span>
          </div>

          <p style={{ fontSize: "14px" }}>
            Don’t have an account?{" "}
            <a href="/register" style={{ color: "#16a34a" }}>
              Register
            </a>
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
  backgroundImage: "url('/login_image.jpg')", // ✅ public asset path
  backgroundSize: "cover",
  backgroundPosition: "center",
};

const right = {
  flex: 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f3f4f6",
};

const card = {
  background: "white",
  padding: "40px",
  borderRadius: "20px",
  width: "350px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  textAlign: "center",
};

const title = {
  marginBottom: "5px",
};

const subtitle = {
  color: "gray",
  marginBottom: "20px",
};

const input = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "25px",
  border: "1px solid #ddd",
  outline: "none",
};

const btn = {
  width: "100%",
  padding: "12px",
  background: "#16a34a",
  color: "white",
  border: "none",
  borderRadius: "25px",
  cursor: "pointer",
  fontWeight: "bold",
};

const divider = {
  margin: "20px 0",
  borderTop: "1px solid #ddd",
  position: "relative",
};

const orText = {
  position: "absolute",
  top: "-10px",
  left: "50%",
  transform: "translateX(-50%)",
  background: "white",
  padding: "0 10px",
  color: "gray",
  fontSize: "12px",
};

export default Login;