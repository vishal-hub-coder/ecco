import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminNotifications = () => {
  const [pendingCount, setPendingCount] = useState(0);
  const [lastCount, setLastCount] = useState(0);
  const [message, setMessage] = useState("");
  const [latestSeller, setLatestSeller] = useState("");

  // ✅ Function: Fetch listings (for admin view)
  const fetchPendingListings = async () => {
    try {
      const adminToken = localStorage.getItem("adminToken");


      if (!adminToken) {
        console.warn("⚠️ Admin token missing in localStorage");
        return;
      }
      
      // ✅ API call using Admin token
      const res = await axios.get("http://localhost:5000/api/seller/listings", {
        headers: { Authorization: `Bearer ${adminToken}` },
      });

      // ✅ Filter only pending listings
      const pending = res.data.filter(
        (item) => item.approvalStatus === "Pending"
      );

      // ✅ If new listing(s) submitted after last check
      if (pending.length > lastCount) {
        const latestListing = pending[pending.length - 1];
        const sellerName =
          latestListing?.sellerId?.name ||
          latestListing?.sellerId ||
          "Unknown Seller";

        setLatestSeller(sellerName);
        setMessage(`🆕 New listing submitted by ${sellerName}!`);

        // Message hide after 5s
        setTimeout(() => setMessage(""), 5000);
      }

      // ✅ Update counts
      setPendingCount(pending.length);
      setLastCount(pending.length);
    } catch (error) {
      console.error("❌ Error fetching pending listings", error);
    }
  };

  // ✅ Auto-refresh every 5 seconds
  useEffect(() => {
    fetchPendingListings();
    const interval = setInterval(fetchPendingListings, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 border rounded-md bg-white shadow-sm w-full sm:w-96">
      <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
        🔔 Admin Notifications
        <span className="ml-auto bg-red-600 text-white px-2 py-0.5 rounded-full text-sm">
          {pendingCount}
        </span>
      </h2>

      {message && (
        <div className="bg-yellow-100 text-yellow-800 px-3 py-2 rounded-md text-sm mb-2 animate-pulse">
          {message}
        </div>
      )}

      <p className="text-gray-600 text-sm">
        {pendingCount > 0
          ? `${pendingCount} listing(s) awaiting approval`
          : "No pending listings"}
      </p>

      {latestSeller && (
        <p className="text-gray-500 text-xs mt-2 italic">
          Last submitted by: {latestSeller}
        </p>
      )}
    </div>
  );
};

export default AdminNotifications;
