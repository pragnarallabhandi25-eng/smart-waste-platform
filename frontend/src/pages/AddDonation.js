import React, { useState } from "react";
import API from "../services/api";

function AddDonation() {
  const [form, setForm] = useState({
    foodType: "",
    quantity: "",
    location: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await API.post("/donations", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Donation Added 🚀");
      console.log(res.data);
    } catch (err) {
      alert("Error adding donation");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center items-center">
      <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-xl w-80">
        <h2 className="text-2xl mb-4">Add Donation</h2>

        <input name="foodType" placeholder="Food Type" onChange={handleChange}
          className="w-full p-2 mb-3 rounded bg-gray-700" />

        <input name="quantity" placeholder="Quantity" onChange={handleChange}
          className="w-full p-2 mb-3 rounded bg-gray-700" />

        <input name="location" placeholder="Location" onChange={handleChange}
          className="w-full p-2 mb-3 rounded bg-gray-700" />

        <button className="bg-green-500 w-full p-2 rounded">Add Donation</button>
      </form>
    </div>
  );
}

export default AddDonation;