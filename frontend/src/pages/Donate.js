import React, { useState } from "react";
import axios from "axios";

function Donate() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    category: "",
    quantity: "",
    date: "",
    note: "",
    terms: false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.terms) {
      alert("Please accept terms & conditions");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/donations", form);
      alert("Donation submitted successfully ❤️");
    } catch (err) {
      alert("Error submitting donation ❌");
    }
  };

  return (
    <div style={container}>

      {/* LEFT SIDE IMAGE */}
      <div style={left}></div>

      {/* RIGHT SIDE FORM */}
      <div style={right}>
        <div style={card}>

          <h2>🍱 Donate Food</h2>
          <p style={subtitle}>
            It's not how much we give, but how much love we put into giving!
          </p>

          <form onSubmit={handleSubmit}>

            <input style={input} placeholder="Your Name"
              onChange={(e) => setForm({ ...form, name: e.target.value })} />

            <input style={input} placeholder="Your Email"
              onChange={(e) => setForm({ ...form, email: e.target.value })} />

            <input style={input} placeholder="Your Phone No."
              onChange={(e) => setForm({ ...form, phone: e.target.value })} />

            <input style={input} placeholder="Collection Address"
              onChange={(e) => setForm({ ...form, address: e.target.value })} />

            {/* CATEGORY */}
            <div style={radioGroup}>
              <label>
                <input type="radio" name="category"
                  onChange={() => setForm({ ...form, category: "Veg" })} />
                Veg
              </label>

              <label>
                <input type="radio" name="category"
                  onChange={() => setForm({ ...form, category: "Non-Veg" })} />
                Non-Veg
              </label>

              <label>
                <input type="radio" name="category"
                  onChange={() => setForm({ ...form, category: "Both" })} />
                Both
              </label>
            </div>

            <input style={input} placeholder="Quantity (Kg)"
              onChange={(e) => setForm({ ...form, quantity: e.target.value })} />

            <input style={input} type="datetime-local"
              onChange={(e) => setForm({ ...form, date: e.target.value })} />

            <textarea style={textarea} placeholder="Special Note"
              onChange={(e) => setForm({ ...form, note: e.target.value })}></textarea>

            {/* TERMS */}
            <div style={{ marginTop: "10px" }}>
              <input type="checkbox"
                onChange={(e) => setForm({ ...form, terms: e.target.checked })} />
              <span> I accept the Terms & Conditions</span>
            </div>

            <button style={btn}>Submit Donation</button>

          </form>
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
  backgroundImage: "url('./donate.png')",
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
  padding: "30px",
  borderRadius: "20px",
  width: "380px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
};

const subtitle = {
  fontSize: "14px",
  color: "gray",
  marginBottom: "15px",
};

const input = {
  width: "100%",
  padding: "10px",
  margin: "8px 0",
  borderRadius: "10px",
  border: "1px solid #ddd",
};

const textarea = {
  width: "100%",
  padding: "10px",
  margin: "8px 0",
  borderRadius: "10px",
  border: "1px solid #ddd",
};

const radioGroup = {
  display: "flex",
  justifyContent: "space-around",
  margin: "10px 0",
};

const btn = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  background: "#16a34a",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
};

export default Donate;