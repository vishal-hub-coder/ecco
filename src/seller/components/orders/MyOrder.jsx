import React from "react";
import { Link } from "react-router-dom";
import { Search, Truck, PlayCircle } from "lucide-react";

const MyOrder = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-8 py-6">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-4">
        <Link to="/home-page" className="hover:underline">Home</Link>
        <span className="mx-2">{">"}</span>
        <span className="text-gray-700 font-medium">My Orders</span>
      </div>

      {/* Header Section */}
      <div className="flex items-center gap-4 mb-10">
        <h1 className="text-2xl font-semibold text-gray-800 flex-1">My Orders</h1>

        {/* Learn Button */}
        <button className="flex items-center text-blue-600 hover:underline bg-blue-50 px-3 py-1 rounded">
          <PlayCircle className="w-4 h-4 mr-1" />
          Learn how to use Active Orders
        </button>

        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search By Order ID / Order Item ID"
            className="border rounded px-3 py-2 pl-10 w-64 focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
          <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
        </div>

        {/* Dropdown */}
        <select className="border rounded px-3 py-2 text-gray-700 focus:outline-none">
          <option>Warehouse Location</option>
          <option>Delhi</option>
          <option>Mumbai</option>
          <option>Bangalore</option>
        </select>

        {/* FBF Orders Button */}
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          <Truck className="w-4 h-4" />
          View FBF Orders
        </button>
      </div>

      {/* Content Section */}
      <div className="flex flex-col items-center justify-center text-center mt-20">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          Welcome to the new Active Orders!
        </h2>
        <p className="text-gray-600 max-w-md">
          The order fulfilment flows have been enhanced for your convenience. 
          Everything behaves as it used to but has a whole new look!
        </p>

        <div className="mt-10 text-sm text-gray-400 italic">
          <span className="inline-block transform rotate-45 text-xl">↗</span> Select warehouse to fulfil orders from.
        </div>
      </div>
    </div>
  );
};

export default MyOrder;
