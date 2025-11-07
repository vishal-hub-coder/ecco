import React from "react";
import { FaFilter } from "react-icons/fa";

const Audit = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* ===== Breadcrumb ===== */}
      <div className="text-sm text-gray-500 mb-2">
        Home <span className="mx-1">›</span> My Audits
      </div>

      {/* ===== Page Title ===== */}
      <h1 className="text-2xl font-semibold text-gray-800 mb-4">My Audits</h1>

      {/* ===== Filter Section ===== */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-wrap items-center gap-3">
          {/* Filter Icon */}
          <button className="p-2 bg-gray-100 border rounded-md hover:bg-gray-200">
            <FaFilter className="text-gray-600" />
          </button>

          {/* Status Dropdown */}
          <select className="border border-gray-300 rounded-md px-3 py-2 text-gray-700">
            <option>Status</option>
            <option>Pending</option>
            <option>Completed</option>
            <option>Failed</option>
          </select>

          {/* Category Dropdown */}
          <select className="border border-gray-300 rounded-md px-3 py-2 text-gray-700">
            <option>Category</option>
            <option>Quality</option>
            <option>Packaging</option>
            <option>Listing</option>
          </select>

          {/* Date Range */}
          <input
            type="text"
            placeholder="MM/DD/YYYY - MM/DD/YYYY"
            className="border border-gray-300 rounded-md px-3 py-2 w-64 text-gray-700"
          />

          {/* Apply Button */}
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
            Apply
          </button>

          {/* Search Box */}
          <input
            type="text"
            placeholder="Search for Audit"
            className="ml-auto border border-gray-300 rounded-md px-4 py-2 text-gray-700 w-64"
          />
        </div>
      </div>

      {/* ===== Table ===== */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3">Audit Number</th>
              <th className="px-4 py-3">Audit Subcategory</th>
              <th className="px-4 py-3">Initiated</th>
              <th className="px-4 py-3">Scheduled</th>
              <th className="px-4 py-3">Result</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="6" className="text-center py-8 text-gray-400">
                No data to display
              </td>
            </tr>
          </tbody>
        </table>

        {/* ===== Pagination Footer ===== */}
        <div className="flex justify-between items-center px-4 py-3 border-t text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <span>Items per page</span>
            <select className="border border-gray-300 rounded-md px-2 py-1">
              <option>10</option>
              <option>20</option>
              <option>50</option>
            </select>
          </div>
          <div>
            0–0 of 0 items | <span className="mx-2">1 of 1 pages</span>
            <button className="px-2 py-1 border rounded-md ml-1 text-gray-500 hover:bg-gray-100">
              ‹
            </button>
            <button className="px-2 py-1 border rounded-md ml-1 text-gray-500 hover:bg-gray-100">
              1
            </button>
            <button className="px-2 py-1 border rounded-md ml-1 text-gray-500 hover:bg-gray-100">
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Audit;
