
import React, { useState, useEffect } from "react";
import axios from "axios";
import img from "../assets/logo.png"; 
import { useNavigate } from "react-router-dom";
import { IoSearchOutline } from "react-icons/io5";


const MyListing = () => {
  const [activeTab, setActiveTab] = useState("Active");
  const [showDropdown, setShowDropdown] = useState(false);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

 const [counts, setCounts] = useState({
  Active: 0,
  "Ready for Activation": 0,
  Blocked: 0,
  Inactive: 0,  
  Archived: 0,
  Approved: 0,
});


  // ================== HANDLE TAB CLICK ==================
  const handleTabClick = (tab) => setActiveTab(tab);

  // ================== HANDLE DROPDOWN ==================
  const handleAddListingClick = () => setShowDropdown(!showDropdown);


  const handleOptionClick = (option) => {
    console.log(`${option} clicked`);
    
    setShowDropdown(false);
  };

  // ================== FETCH SELLER LISTINGS ==================
// ================== FETCH SELLER LISTINGS ==================
useEffect(() => {
  const fetchListings = async () => {
    try {
      const token =
        localStorage.getItem("sellerToken") ||
        localStorage.getItem("token"); 

      if (!token) {
        console.warn("No token found in localStorage!");
        setLoading(false);
        return;
      }

      const response = await axios.get(
        "http://localhost:5000/api/seller/listings",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(" Raw API Response:", response.data);

      // 🧩 Handle all possible formats safely
      let data = [];
      if (Array.isArray(response.data)) {
        data = response.data;
      } else if (response.data?.listings && Array.isArray(response.data.listings)) {
        data = response.data.listings;
      } else if (response.data?.data && Array.isArray(response.data.data)) {
        data = response.data.data;
      }

      console.log(" Final Parsed Data:", data);

      setListings(data);

      const newCounts = {
        Active: 0,
        "Ready for Activation": 0,
        Blocked: 0,
        Inactive: 0,
        Archived: 0,
      };

      data.forEach((item) => {
        const status = item.status?.trim();
        if (status && newCounts.hasOwnProperty(status)) {
          newCounts[status]++;
        }
      });

      console.log("✅ Computed Counts:", newCounts);
      setCounts(newCounts);
    } catch (error) {
      console.error("❌ Error fetching listings:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchListings();
}, []);


  // ================== FILTER BASED ON ACTIVE TAB ==================
const filteredListings = listings.filter((item) => {
  if (!item) return false;

  // ✅ For "Approved" tab, check approvalStatus
  if (activeTab === "Approved") {
    return item.approvalStatus?.trim().toLowerCase() === "approved";
  }

  // ✅ For other tabs, fallback to normal status
  if (!item.status) return false;
  const itemStatus = item.status.trim().toLowerCase();
  const tabStatus = activeTab.trim().toLowerCase();
  return itemStatus === tabStatus;
});

// console.log("✅ Final Parsed Data:", data);
// console.log("✅ Approval statuses:", data.map(i => i.approvalStatus));


  // ================== RENDER LISTINGS ==================
// ================== RENDER LISTINGS ==================
const renderContent = () => {
  if (loading)
    return <p className="text-center text-gray-600 mt-10">Loading...</p>;

  if (!listings.length)
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-gray-700">
        <h3 className="text-xl font-semibold mb-2">No Listings Found</h3>
        <p>Your seller account doesn't have any listings yet.</p>
      </div>
    );

  if (filteredListings.length === 0)
    return (
      <div className="text-center text-gray-700 mt-10">
        <h3 className="text-xl font-semibold mb-2">{activeTab} Listings</h3>
        <p>No listings found in this category.</p>
      </div>
    );

  // ✅ TABLE VIEW
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-gray-50 text-gray-700 text-sm uppercase">
          <tr>
            <th className="py-3 px-4 border-b text-left">Image</th>
            <th className="py-3 px-4 border-b text-left">Title</th>
            <th className="py-3 px-4 border-b text-left">Brand</th>
            <th className="py-3 px-4 border-b text-left">Price</th>
            <th className="py-3 px-4 border-b text-left">Stock</th>
            <th className="py-3 px-4 border-b text-left">Status</th>
            <th className="py-3 px-4 border-b text-left">Description</th>
          </tr>
        </thead>

        <tbody className="text-gray-700">
          {filteredListings.map((listing) => (
            <tr
              key={listing._id}
              className="hover:bg-gray-50 transition duration-200"
            >
              <td className="py-3 px-4 border-b">
                <img
                  src={listing.images?.[0] || listing.imageUrl || img}
                  alt={listing.title || "Listing"}
                  className="w-16 h-16 object-cover rounded-md"
                  onError={(e) => (e.target.src = img)}
                />
              </td>

              <td className="py-3 px-4 border-b font-medium text-gray-800">
                {listing.title || "Untitled Product"}
              </td>

              <td className="py-3 px-4 border-b">{listing.brand || "-"}</td>

              <td className="py-3 px-4 border-b">
                ₹{listing.price?.toLocaleString() || "0"}
              </td>

              <td className="py-3 px-4 border-b">{listing.stock || 0}</td>

              <td className="py-3 px-4 border-b">
                <span
                  className={`px-2 py-1 rounded text-xs ${
                    listing.status === "Active"
                      ? "bg-green-100 text-green-600"
                      : listing.status === "Inactive"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {listing.status || "Unknown"}
                </span>
              </td>

              <td className="py-3 px-4 border-b text-sm text-gray-600 max-w-[300px] truncate">
                {listing.description || "No description"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};


  // ================== MAIN RETURN ==================
  return (
    <div className="p-6 bg-gray-100 min-h-screen relative">
      {/* ================= HEADER ROW ================= */}
      <div className="flex flex-wrap items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold text-gray-800">All Listings</h2>

        <div className="flex items-center gap-3 relative">
          <div className="relative">
            <input
              type="text"
              placeholder="Search by Title, FSN or SKU ID"
              className="border border-gray-300 rounded-md px-4 py-2 pl-10 w-64 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <span className="absolute left-3 top-2.5 text-gray-500 text-sm">
              <IoSearchOutline />
            </span>
          </div>

          <div className="relative">
            <button
              onClick={handleAddListingClick}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Add Listing ⌄
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-md shadow-md z-20">
                <button
                  onClick={() => navigate("/seller/add-listing")}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                >
                   Add Single Listing
                </button>
                <button
                  onClick={() => handleOptionClick("Add Bulk Listing")}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                >
                   Add Bulk Listing
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ================== TABS ================== */}
      <div className="flex items-center space-x-6 border-b border-gray-200 mb-6">
        {["Active", "Ready for Activation", "Blocked", "Inactive", "Archived", "Approved"].map(
          (tab, index) => (
            <div
              key={index}
              onClick={() => handleTabClick(tab)}
              className="relative pb-2 cursor-pointer"
            >
              <span
                className={`text-sm ${
                  activeTab === tab
                    ? "text-blue-600 font-medium"
                    : "text-gray-600"
                }`}
              >
                {tab} ({counts[tab] || 0})
              </span>
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-600"></div>
              )}
            </div>
          )
        )}
      </div>

      {/* ================== FILTERS + SORT SECTION ================== */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <button className="flex items-center border border-gray-300 px-3 py-2 rounded-md bg-white hover:bg-gray-50">
          <span className="mr-2">⚙️</span> Filters
        </button>
        <select className="border border-gray-300 rounded-md px-3 py-2 bg-white text-sm">
          <option>Category</option>
        </select>
        <select className="border border-gray-300 rounded-md px-3 py-2 bg-white text-sm">
          <option>Brand</option>
        </select>
        <select className="border border-gray-300 rounded-md px-3 py-2 bg-white text-sm">
          <option>Listing Price</option>
        </select>
        <button className="border border-gray-300 rounded-md px-3 py-2 bg-white text-sm">
          More Filters ⌄
        </button>
        <button className="px-4 py-2 bg-gray-200 rounded-md text-gray-700 hover:bg-gray-300">
          Apply
        </button>
      </div>

      {/* ================== SORT ACTIONS ================== */}
      <div className="flex justify-end space-x-3 mb-4">
        <button className="border border-gray-300 rounded-md px-3 py-2 bg-white text-sm hover:bg-gray-50">
          Sort By
        </button>
        <button className="border border-gray-300 rounded-md px-3 py-2 bg-white text-sm hover:bg-gray-50">
          Downloads
        </button>
        <button className="border border-gray-300 rounded-md px-3 py-2 bg-white text-sm hover:bg-gray-50">
          Uploads
        </button>
        <button className="border border-gray-300 rounded-md px-3 py-2 bg-white text-sm hover:bg-gray-50">
          Actions
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 min-h-[60vh]">
        {renderContent()}
      </div>
    </div>
  );
};

export default MyListing;
