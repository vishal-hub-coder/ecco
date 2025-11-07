import React, { useState, useContext } from "react";
import { ListingContext } from "../context/ListingContext";

const AddNewListing = () => {
  const [activeTab, setActiveTab] = useState("Single Listings");
  const tabs = ["Single Listings", "Bulk Listings", "Bulk Variant Groupings"];
    const [statusFilter , setStatusFilter] = useState("All");
  const { activeCount, listings , inactive , blocked , archived , activation} = useContext(ListingContext);

  

  const [currentPage, setCurrentPage] = useState(1);
  const listingsPerPage = 7;

const filteredListings =
  statusFilter === "All"
    ? listings
    : listings.filter(
        (item) => item.status?.trim().toLowerCase() === statusFilter.trim().toLowerCase()
      );
const totalPages = Math.ceil((filteredListings?.length || 0) / listingsPerPage);
const indexOfLast = currentPage * listingsPerPage;
const indexOfFirst = indexOfLast - listingsPerPage;
const currentListings = filteredListings?.slice(indexOfFirst, indexOfLast) || [];



  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-8 py-6">
      {/* ======= Header ======= */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <p className="text-gray-700 text-lg font-semibold">
          Create listings using products available on{" "}
          <span className="text-blue-600">V-Mart</span>
        </p>

        <div className="flex gap-2 mt-3 md:mt-0">
          <input
            type="text"
            placeholder="Search by Brand, FSN, Product ID..."
            className="border border-gray-300 rounded-md px-4 py-2 w-64 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      {/* ======= Tabs ======= */}
      <div className="flex border-b border-gray-200 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === tab
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-blue-500"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ======= Filters ======= */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by SKU ID"
          className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <div className="flex gap-2">
          <button className="border border-blue-500 text-blue-500 bg-blue-50 px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-100">
            Created
          </button>
          <button className="border border-gray-300 px-3 py-1 rounded-md text-sm hover:bg-gray-100">
            Edited
          </button>
        </div>

        <select className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
          <option>Category</option>
        </select>

     <select
  value={statusFilter}
  onChange={(e) => setStatusFilter(e.target.value)}
  className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
>
  <option value="All">All Status</option>
  <option value="Active">Active</option>
  <option value="Inactive">Inactive</option>
  <option value="Blocked">Blocked</option>
  <option value="Ready for Activation">Ready for Activation</option>
  <option value="Archived">Archived</option>
</select>
 {/* ======= Listing Summary Section ======= */}
<div className="flex flex-wrap items-center gap-4 mt-4 bg-white border border-gray-200 rounded-md shadow-sm px-4 py-3">
  <div className="flex items-center gap-2">
    <span className="font-semibold text-blue-600 text-base">{activeCount}</span>
    <span className="text-gray-700 text-sm">Active Listings</span>
  </div>

  <div className="h-4 w-px bg-gray-300" /> {/* divider */}

  <div className="flex items-center gap-2">
    <span className="font-semibold text-yellow-600 text-base">{inactive}</span>
    <span className="text-gray-700 text-sm">Inactive</span>
  </div>

  <div className="h-4 w-px bg-gray-300" /> {/* divider */}

  <div className="flex items-center gap-2">
    <span className="font-semibold text-red-600 text-base">{blocked}</span>
    <span className="text-gray-700 text-sm">Blocked</span>
  </div>

  <div className="h-4 w-px bg-gray-300" /> {/* divider */}

  <div className="flex items-center gap-2">
    <span className="font-semibold text-green-600 text-base">{activation}</span>
    <span className="text-gray-700 text-sm">Ready for Activation</span>
  </div>

  <div className="h-4 w-px bg-gray-300" /> {/* divider */}

  <div className="flex items-center gap-2">
    <span className="font-semibold text-purple-600 text-base">{archived}</span>
    <span className="text-gray-700 text-sm">Archived</span>
  </div>
</div>


      </div>

      {/* ======= Table ======= */}
      <div className="bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="text-left px-4 py-2 font-medium">Product Detail</th>
              <th className="text-left px-4 py-2 font-medium">Status</th>
              <th className="text-left px-4 py-2 font-medium">Created On</th>
              <th className="text-left px-4 py-2 font-medium">Updated On</th>
              <th className="text-left px-4 py-2 font-medium">Listing Improvement</th>
              <th className="text-left px-4 py-2 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentListings.length > 0 ? (
              currentListings.map((item) => (
                <tr
                  key={item._id}
                  className="border-t border-gray-100 hover:bg-gray-50 transition-all"
                >
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.images?.[0] || "/no-image.png"}
                        alt={item.title}
                        className="w-10 h-10 rounded object-cover border"
                      />
                      <div>
                        <p className="font-medium text-gray-800">{item.title}</p>
                        <p className="text-xs text-gray-500">{item.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        item.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-gray-600">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-2 text-gray-600">
                    {item.updatedAt
                      ? new Date(item.updatedAt).toLocaleDateString()
                      : "--"}
                  </td>
                  <td className="px-4 py-2 text-gray-500 italic">--</td>
                  <td className="px-4 py-2">
                    <button className="text-blue-600 hover:underline text-sm">
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-gray-500 py-6">
                  No data.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ======= Pagination ======= */}
      {listings?.length > listingsPerPage && (
        <div className="flex justify-between items-center mt-5">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-md border text-sm ${
              currentPage === 1
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-white hover:bg-gray-100"
            }`}
          >
            Prev
          </button>

          <p className="text-gray-700 text-sm">
            Page <span className="font-semibold">{currentPage}</span> of{" "}
            <span className="font-semibold">{totalPages}</span>
          </p>

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-md border text-sm ${
              currentPage === totalPages
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-white hover:bg-gray-100"
            }`}
          >
            Next
          </button>
        </div>
      )}

      {/* ✅ Active Count Display */}
    

      {/* ======= Feedback Button ======= */}
      <button className="fixed right-0 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-3 py-2 rounded-l-md shadow-md text-sm hover:bg-blue-700">
        Feedback
      </button>
    </div>
  );
};

export default AddNewListing;
