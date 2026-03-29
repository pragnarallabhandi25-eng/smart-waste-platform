import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold text-green-600">
        SmartWaste 🌱
      </h1>

      <div className="space-x-6 font-medium text-gray-700">
        <Link to="/" className="hover:text-green-600">Home</Link>

        {!user ? (
          <>
            <Link to="/login" className="hover:text-green-600">Login</Link>
            <Link to="/register" className="hover:text-green-600">Register</Link>
          </>
        ) : (
          <>
            <Link to="/dashboard" className="hover:text-green-600">Dashboard</Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-1 rounded-lg"
            >
              Logout
            </button>
          </>
        )}
      </div>

    </nav>
  );
}

export default Navbar;