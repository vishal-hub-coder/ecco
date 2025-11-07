import React from "react";
import { Search, Download } from "lucide-react";

const CancelledOrders = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Cancelled Orders</h1>

        <div className="flex items-center gap-3">
          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search Order ID/Item ID"
              className="border border-gray-300 rounded pl-9 pr-3 py-2 text-sm w-72 focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
            <Search className="absolute left-2 top-2.5 w-4 h-4 text-gray-500" />
          </div>

          {/* Location Dropdown */}
          <select className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 focus:outline-none">
            <option>NEW DELHI : 110045</option>
            <option>Mumbai : 400001</option>
            <option>Bangalore : 560001</option>
          </select>
        </div>
      </div>

      {/* Body Layout */}
      <div className="flex border border-gray-200 bg-white rounded-lg shadow-sm">
        {/* Left Filter Panel */}
        <div className="w-64 border-r border-gray-200 p-4">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-sm font-semibold text-gray-800 uppercase">Filter</h2>
            <button className="text-blue-600 text-xs hover:underline">Reset</button>
          </div>

          {/* Fulfilment Type */}
          <div className="mb-5">
            <label className="text-xs font-medium text-gray-600 mb-1 block">
              FULFILMENT TYPE
            </label>
            <select className="border border-gray-300 rounded px-2 py-1.5 text-sm w-full focus:outline-none">
              <option>All</option>
              <option>Self</option>
              <option>V-Mart</option>
            </select>
          </div>

          {/* Pre Cancellation Status */}
          <div className="mb-5">
            <label className="text-xs font-medium text-gray-600 mb-1 block">
              PRE CANCELLATION STATUS
            </label>
            <div className="flex flex-col text-sm text-gray-700 space-y-1">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-600" /> Packed
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-600" /> Ready to Dispatch
              </label>
            </div>
          </div>

          {/* Cancellation Type */}
          <div className="mb-5">
            <label className="text-xs font-medium text-gray-600 mb-1 block">
              CANCELLATION TYPE
            </label>
            <select className="border border-gray-300 rounded px-2 py-1.5 text-sm w-full focus:outline-none">
              <option>All</option>
              <option>Customer</option>
              <option>Seller</option>
            </select>
          </div>

          {/* Seller Cancellation */}
          <div>
            <label className="text-xs font-medium text-gray-600 mb-1 block">
              SELLER CANCELLATION
            </label>
            <div className="flex flex-col text-sm text-gray-700 space-y-1">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-600" /> Self
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-600" /> RTS Breach
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-600" /> Reattempt Breach
              </label>
            </div>
          </div>
        </div>

        {/* Right Main Section */}
        <div className="flex-1 flex flex-col items-center justify-center text-gray-500 text-sm p-6">
          <div className="flex justify-end w-full mb-4">
            <button className="flex items-center border border-blue-600 text-blue-600 px-4 py-1.5 rounded text-sm hover:bg-blue-50">
              <Download className="w-4 h-4 mr-2" />
              Download Order List
            </button>
          </div>

          <div className="border border-dashed border-gray-300 rounded-lg w-full py-20 text-center text-gray-500">
            No data to display
          </div>
        </div>
      </div>
    </div>
  );
};

export default CancelledOrders;
