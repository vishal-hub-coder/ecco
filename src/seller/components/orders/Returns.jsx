import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PlayCircle, Download } from "lucide-react";
import catImage from "../../assets/giphy.webp";

const Returns = () => {
  const [activeTab, setActiveTab] = useState("today");

  return (
    <div className="min-h-screen bg-gray-50 px-8 py-6">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-2">
        <Link to="/home-page" className="hover:underline">Orders</Link>
        <span className="mx-2">{">"}</span>
        <span className="text-gray-700 font-medium">Returns</span>
      </div>

      {/* Header Section */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Returns</h1>

        <div className="flex items-center gap-3">
          <button className="flex items-center text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded text-sm">
            <PlayCircle className="w-4 h-4 mr-1" />
            Learn about New Returns Experience
          </button>

          <input
            type="text"
            placeholder="Order or Order Item or Return Id or tracking Id"
            className="border rounded px-3 py-2 text-sm w-80 focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center border-b mb-6">
        <button
          onClick={() => setActiveTab("today")}
          className={`pb-2 px-4 text-sm font-medium ${
            activeTab === "today"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Important for Today
        </button>
        <button
          onClick={() => setActiveTab("all")}
          className={`pb-2 px-4 text-sm font-medium ${
            activeTab === "all"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          All Returns
        </button>
      </div>

      {/* Top Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-700">Location</label>
          <select className="border rounded px-3 py-1.5 text-sm text-gray-700 focus:outline-none">
            <option>NEW DELHI : 110045</option>
            <option>Mumbai : 400001</option>
            <option>Bangalore : 560001</option>
          </select>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            💡 Want to save on returns cost?{" "}
            <button className="text-blue-600 hover:underline font-medium">Show How</button>
          </span>

          <button className="flex items-center text-blue-600 border border-blue-600 px-3 py-1.5 rounded hover:bg-blue-50 text-sm">
            <Download className="w-4 h-4 mr-1" />
            Download Proof of Delivery
          </button>

          <button className="flex items-center bg-blue-50 text-blue-600 border border-blue-600 px-4 py-1.5 rounded hover:bg-blue-100 text-sm">
            Reaching you Today
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 border rounded-lg p-4 text-center bg-white hover:shadow-sm transition">
          <h2 className="text-2xl font-bold text-blue-600">0</h2>
          <p className="text-sm text-gray-600">Yet to reach you today</p>
        </div>
        <div className="flex-1 border rounded-lg p-4 text-center bg-white hover:shadow-sm transition">
          <h2 className="text-2xl font-bold text-gray-800">0</h2>
          <p className="text-sm text-gray-600">Handed over today</p>
        </div>
      </div>

      {/* Sub Buttons */}
      <div className="flex gap-3 mb-8">
        <button className="border border-blue-600 text-blue-600 px-4 py-1.5 rounded text-sm hover:bg-blue-50">
          eKart-Non Large (0)
        </button>
        <button className="border border-gray-300 text-gray-700 px-4 py-1.5 rounded text-sm hover:bg-gray-50">
          eKart-Large (0)
        </button>
        <button className="ml-auto bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">
          Generate OTC
        </button>
      </div>

      {/* Empty State */}
      <div className="flex flex-col items-center justify-center mt-16 text-center">
        <div className="flex justify-around w-full max-w-4xl text-sm font-medium text-gray-500 mb-10">
          <span>Tracking ID</span>
          <span>Order ID and Order Item ID(s)</span>
          <span>Quantity and Product Details</span>
          <span>Return Type & Return ID</span>
        </div>
        <img src={catImage} alt="Empty Returns" className="w-48 h-auto" />
      </div>
    </div>
  );
};

export default Returns;
