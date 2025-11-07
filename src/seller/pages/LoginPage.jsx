import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import io from "socket.io-client";
import { Bell } from "lucide-react"; // bell icon

const socket = io("http://localhost:5000"); // backend URL

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  // ✅ Listen for admin status updates
  useEffect(() => {
    socket.on("seller_verification_status", (data) => {
      if (data?.message) {
        setNotifications((prev) => [
          { message: data.message, time: new Date().toLocaleTimeString() },
          ...prev,
        ]);
      }
    });

    return () => {
      socket.off("seller_verification_status");
    };
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/api/seller/login", {
        email,
        password,
      });

      if (res.data.success) {
        const { id, businessName, status } = res.data.seller;
        const token = res.data.token;

        // ✅ Save data to localStorage
        localStorage.setItem("sellerToken", token);
        localStorage.setItem("sellerId", id);
        localStorage.setItem("sellerName", businessName);
        localStorage.setItem(
          "approvalStatus",
          status === "approved" ? "Approved" : "Pending"
        );

        if (status === "approved") {
          setMessage(" Approved Seller! Redirecting...");
          setTimeout(() => navigate("/seller/home"), 1500);
        } else {
          setMessage(
            "⏳ Your account is under review. Please wait 24 hours for admin approval."
          );
        }
      } else {
        setMessage("❌ Login failed! Please check credentials.");
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Invalid credentials or server error.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 relative">
      {/* 🔔 Notification Bell */}
      <div className="absolute top-6 right-6">
        <div className="relative cursor-pointer">
          <Bell
            className="w-7 h-7 text-gray-700 hover:text-blue-600"
            onClick={() => setShowDropdown(!showDropdown)}
          />
          {notifications.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold rounded-full px-1.5">
              {notifications.length}
            </span>
          )}
        </div>

        {/* 🔽 Dropdown */}
        {showDropdown && (
          <div className="absolute right-0 mt-2 w-64 bg-white shadow-lg rounded-lg border border-gray-200 z-50">
            {notifications.length === 0 ? (
              <p className="text-gray-500 p-3 text-sm text-center">
                No notifications yet
              </p>
            ) : (
              notifications.map((note, index) => (
                <div
                  key={index}
                  className="p-3 border-b border-gray-100 hover:bg-gray-50"
                >
                  <p className="text-sm text-gray-700">{note.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{note.time}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* 🧾 Login Box */}
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-700">
          Seller Login
        </h2>

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200 focus:outline-none"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-600 mb-2">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200 focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        {message && (
          <p
            className={`mt-4 text-center font-medium ${
              message.includes("✅")
                ? "text-green-600"
                : message.includes("⏳")
                ? "text-yellow-600"
                : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
