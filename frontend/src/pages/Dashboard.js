import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid
} from "recharts";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    const res = await axios.get("http://localhost:5000/api/donations");
    setDonations(res.data);
  };

  const chartData = [
    { name: "Mon", donations: 2 },
    { name: "Tue", donations: 5 },
    { name: "Wed", donations: 3 },
    { name: "Thu", donations: 6 },
    { name: "Fri", donations: 4 }
  ];

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        Welcome {user?.name}
      </h1>

      {/* ROLE BASED UI 🔥 */}
      {user?.role === "donor" ? (
        <div className="bg-green-100 p-4 rounded mb-6">
          You are a Donor 🥗 — You can donate food
        </div>
      ) : (
        <div className="bg-blue-100 p-4 rounded mb-6">
          You are an NGO 🤝 — You can collect donations
        </div>
      )}

      {/* CHART 🔥 */}
      <div className="bg-white p-6 shadow rounded">
        <h2 className="mb-4 font-bold">Weekly Donations</h2>

        <BarChart width={500} height={300} data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="donations" />
        </BarChart>
      </div>

    </div>
  );
}

export default Dashboard;