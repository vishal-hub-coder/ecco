import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [approvalStatus, setApprovalStatus] = useState("Pending");
  const [sellerName, setSellerName] = useState("Seller");
  const dropdownRef = useRef(null);

  // ✅ Load seller info from localStorage
  useEffect(() => {
    const status = localStorage.getItem("approvalStatus") || "Pending";
    const name = localStorage.getItem("sellerName") || "Seller"; // 👈 Name fetch from localStorage
    setApprovalStatus(status);
    setSellerName(name);
  }, []);

  // ✅ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="flex justify-between items-center mb-4 sticky top-0 bg-gray-50 z-50 p-2">
      {/* Title */}
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
        <span
          className={`text-sm px-3 py-1 rounded-full font-semibold ${
            approvalStatus === "Approved"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {approvalStatus === "Approved" ? "Approved" : "⏳ Pending Approval"}
        </span>
      </div>

      {/* Profile + Notification */}
      <div className="flex items-center gap-3 relative z-50" ref={dropdownRef}>
        <button className="text-gray-600 hover:text-black">
          <i className="fas fa-bell"></i>
        </button>

        {/* Profile */}
        <div
          className="flex items-center gap-2 border rounded-full px-3 py-1 cursor-pointer hover:bg-gray-100 transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold">
            {sellerName.charAt(0).toUpperCase()} {/* 👈 first letter of seller */}
          </div>
          <span className="text-sm font-medium truncate max-w-[100px]">
            {sellerName}
          </span>
          <i
            className={`fas fa-chevron-${menuOpen ? "up" : "down"} text-xs ml-1`}
          ></i>
        </div>

        {/* Dropdown Menu */}
        {menuOpen && (
          <div className="absolute right-0 top-12 w-48 bg-white shadow-lg rounded-xl border">
            <ul className="flex flex-col text-gray-700 text-sm">
              <Link to="/seller/profile">
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2">
                   Profile
                </button>
              </Link>
              <li>
                <button
                  onClick={() => alert("Open Buyer Questions")}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
                >
                 Buyer Questions
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    localStorage.clear();
                    alert("Logged out successfully!");
                    window.location.href = "/";
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 flex items-center gap-2"
                >
                   Logout
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
