import React, { useState, useRef, useEffect, useContext } from "react";
import {Link} from "react-router-dom";

import qrCode from "../assets/qrCode.png"
import { ListingContext } from "../context/ListingContext";


const Home = () => {
  const {activeCount} = useContext(ListingContext);

  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex bg-gray-50 min-h-screen">
   

      {/* Main Dashboard */}
      <div className="flex-1 p-6 relative">


{/* ========================= TOP CARDS ========================= */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
  {/* ================== Today Card ================== */}
  <div className="bg-gradient-to-br from-white via-gray-50 to-blue-50 p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-full md:w-[90%] mx-auto min-h-[280px] flex flex-col justify-between">
    {/* Header */}
    <div>
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-base font-semibold flex items-center gap-2 text-gray-800">
          <i className="fas fa-calendar-day text-blue-600"></i> Today
        </h2>
        <div className="relative flex items-center">
          <span className="absolute inline-flex h-2 w-2 rounded-full bg-green-500 animate-ping"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600"></span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-y-1.5 text-gray-700 text-sm">
        <p className="font-medium text-gray-600">Units Sold</p>
        <p className="font-semibold text-gray-900 text-right">6</p>

        <p className="font-medium text-gray-600">Sales</p>
        <p className="font-semibold text-blue-700 text-right">₹8,90,000</p>

        <p className="font-medium text-gray-600">New Orders</p>
        <p className="font-semibold text-gray-900 text-right">7</p>

        <p className="font-medium text-gray-600">Active Listings</p>
        <p className="font-semibold text-gray-900 text-right">{activeCount}</p>
      </div>
    </div>

    {/* Footer link */}
    <div className="text-right mt-3">
      <Link to="/order_myorder" className="text-xs font-medium text-blue-600 hover:text-blue-800 transition">
        View Details →
      </Link>
    </div>
  </div>

  {/* ================== What's New Card ================== */}
  <div className="relative bg-gradient-to-br from-green-100 via-emerald-50 to-lime-100 p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden w-full md:w-[90%] mx-auto min-h-[280px]">
    {/* Gradient highlight */}
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 via-emerald-400 to-lime-400 rounded-t-xl"></div>

    {/* Header */}
    <div className="mb-1">
      <h2 className="text-base font-semibold mb-1 text-gray-800 flex items-center gap-2">
        <i className="fab fa-whatsapp text-green-600 text-lg"></i> What's New
      </h2>
      <p className="text-gray-700 text-xs mb-2 leading-relaxed">
        Stay updated with <span className="font-semibold text-green-700">exclusive news</span> and{" "}
        <span className="text-green-600">growth tips</span> every day!
      </p>
    </div>

    {/* Highlights */}
    <div className="mb-3 space-y-1.5">
      <div className="flex items-center gap-2 bg-white/80 rounded-lg px-3 py-1 shadow-sm hover:bg-white transition">
        <span className="text-green-600 text-sm">💡</span>
        <span className="text-gray-700 text-xs font-medium">Smart Selling Hacks</span>
      </div>
      <div className="flex items-center gap-2 bg-white/80 rounded-lg px-3 py-1 shadow-sm hover:bg-white transition">
        <span className="text-green-600 text-sm">⚙️</span>
        <span className="text-gray-700 text-xs font-medium">Feature Updates</span>
      </div>
    </div>

    {/* QR + Button */}
    <div className="flex flex-col items-center">
      <button className="bg-gradient-to-r from-green-600 to-emerald-500 text-white text-xs px-3 py-1 rounded-lg shadow hover:from-green-700 hover:to-emerald-600 transition">
        Join WhatsApp
      </button>

      <div className="flex flex-col items-center mt-2">
        <img
          src={qrCode}
          alt="QR"
          className="h-12 w-12 drop-shadow-md border border-green-200 rounded-lg p-1 bg-white"
        />
        <p className="text-[10px] text-gray-500 mt-1">Scan to join instantly</p>
      </div>
    </div>
  </div>
</div>



{/* ========================= BOTTOM SECTION ========================= */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
  {/* ================= Selection Insights ================= */}
  <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-100 p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300 w-full md:w-[90%] mx-auto">
    <div className="flex justify-between items-center mb-3">
      <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
        <i className="fas fa-lightbulb text-yellow-500"></i> Selection Insights
      </h2>
      <button
        onClick={() => alert("More insights...")}
        className="bg-indigo-500 hover:bg-indigo-600 text-white text-sm px-3 py-1 rounded-lg flex items-center gap-1 transition-all duration-200"
      >
        View <i className="fas fa-arrow-right"></i>
      </button>
    </div>

    <ul className="space-y-2">
      {[
        { name: "Fashion Trends", icon: "👕", color: "text-pink-600" },
        { name: "Dhamaka Selection", icon: "🔥", color: "text-orange-600" },
        { name: "Search Trends", icon: "🔍", color: "text-green-600" },
        { name: "Bestsellers", icon: "⭐", color: "text-yellow-500" },
      ].map((item, i) => (
        <li
          key={i}
          className={`group flex justify-between items-center cursor-pointer bg-white/70 hover:bg-indigo-50 rounded-lg px-3 py-2 transition-all duration-200 shadow-sm hover:shadow-md`}
          onClick={() => alert(`${item.name} clicked!`)}
        >
          <span className="flex items-center gap-2 text-gray-700 font-medium">
            <span className="text-lg">{item.icon}</span> {item.name}
          </span>
          <i className="fas fa-arrow-right text-indigo-600 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300"></i>
        </li>
      ))}
    </ul>
  </div>

  {/* ================= Performance Graph ================= */}
  <div className="bg-gradient-to-br from-green-50 via-white to-emerald-100 p-4 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300 w-full md:w-[90%] mx-auto">
    <div className="flex justify-between items-center mb-3">
      <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
        <i className="fas fa-chart-bar text-green-600"></i> Performance Graph
      </h2>
      <i className="fas fa-chart-pie text-green-500 text-base"></i>
    </div>

    <div className="flex flex-wrap gap-2 text-gray-700 mb-4">
      <button className="border px-2 py-1 text-sm rounded-md hover:bg-green-100 hover:border-green-400 transition">
        Gross Revenue
      </button>
      <button className="border px-2 py-1 text-sm rounded-md hover:bg-green-100 hover:border-green-400 transition">
        Gross Units Sold
      </button>
      <button className="border px-2 py-1 text-sm rounded-md hover:bg-green-100 hover:border-green-400 transition">
        Return Units
      </button>
    </div>

    {/* Improved Graph */}
    <div className="mt-2">
      <div className="flex justify-between text-xs text-gray-500 mb-2">
        <span>15 Oct</span>
        <span>27 Oct</span>
      </div>
      <div className="flex items-end gap-1 h-24 bg-gradient-to-t from-green-100 to-transparent rounded-lg p-1">
        {Array(10)
          .fill(0)
          .map((_, i) => {
            const height = Math.floor(Math.random() * 70) + 20;
            return (
              <div
                key={i}
                className="w-3 rounded-t-md bg-gradient-to-t from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 transition-all duration-300 ease-in-out"
                style={{
                  height: `${height}%`,
                  transitionDelay: `${i * 100}ms`,
                }}
              ></div>
            );
          })}
      </div>
    </div>
  </div>
</div>
{/* ========================= HELP BUTTON ========================= */}
<div className="flex justify-end mt-8 pr-4">
  <button className="bg-gradient-to-r from-indigo-100 via-white to-blue-50 text-indigo-700 border border-indigo-200 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-sm hover:shadow-md hover:from-indigo-200 hover:to-blue-100 hover:text-indigo-900 transition-all duration-300">
    <i className="fas fa-question-circle text-indigo-600"></i>
    <span className="font-medium text-sm">Help</span>
  </button>
</div>

      </div>
    </div>
  );
};

export default Home;
