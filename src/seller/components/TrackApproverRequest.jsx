import React, { useState, useEffect } from "react";
import axios from "axios";

const TrackApproverRequest = () => {
  const [summaryData, setSummaryData] = useState({
    actionRequired: 0,
    pending: 0,
    approved: 0,
    allRequests: 0,
  });
  const [tableData, setTableData] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  // ✅ Fetch approval requests from backend for logged-in seller
  useEffect(() => {
    const fetchApprovals = async () => {
      try {
        const token = localStorage.getItem("sellerToken");
        if (!token) {
          console.warn("No token found in localStorage");
          return;
        }

        const { data } = await axios.get(
          "http://localhost:5000/api/seller/listings/approvals",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setTableData(data);

        // ✅ Calculate summary counts
        const counts = {
          actionRequired: data.filter(
            (item) => item.status === "Blocked" || item.status === "Inactive"
          ).length,
          pending: data.filter(
            (item) =>
              item.approvalStatus?.toLowerCase().trim() === "pending"
          ).length,
          approved: data.filter(
            (item) =>
              item.approvalStatus?.toLowerCase().trim() === "approved"
          ).length,
          allRequests: data.length,
        };
        setSummaryData(counts);
      } catch (error) {
        console.error("Error fetching approval requests:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApprovals();
  }, []);

  // ✅ Status color badges
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return "text-green-700 bg-green-100";
      case "pending":
        return "text-yellow-700 bg-yellow-100";
      case "blocked":
        return "text-red-700 bg-red-100";
      case "inactive":
        return "text-gray-700 bg-gray-100";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  // ✅ Card active style
  const getCardStyle = (filterName) =>
    `flex-1 min-w-[200px] bg-white p-4 rounded-lg shadow border cursor-pointer transition-all ${
      activeFilter === filterName
        ? "border-blue-500 ring-2 ring-blue-200"
        : "hover:bg-blue-50"
    }`;

  // ✅ Filter logic
  const filteredData = tableData.filter((item) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Action Required")
      return item.status === "Blocked" || item.status === "Inactive";
    if (activeFilter === "Pending")
      return item.approvalStatus?.toLowerCase().trim() === "pending";
    if (activeFilter === "Approved")
      return item.approvalStatus?.toLowerCase().trim() === "approved";
    return true;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50 text-gray-600">
        ⏳ Loading approval requests...
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Track Approval Requests
      </h1>

      {/* ✅ Summary Cards */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div
          className={getCardStyle("Action Required")}
          onClick={() => setActiveFilter("Action Required")}
        >
          <h3 className="text-gray-500 text-sm font-semibold">
            Action Required
          </h3>
          <p className="text-2xl font-bold mt-2 text-red-600">
            {summaryData.actionRequired}
          </p>
        </div>

        <div
          className={getCardStyle("Pending")}
          onClick={() => setActiveFilter("Pending")}
        >
          <h3 className="text-gray-500 text-sm font-semibold">Pending</h3>
          <p className="text-2xl font-bold mt-2 text-yellow-600">
            {summaryData.pending}
          </p>
        </div>

        <div
          className={getCardStyle("Approved")}
          onClick={() => setActiveFilter("Approved")}
        >
          <h3 className="text-gray-500 text-sm font-semibold">Approved</h3>
          <p className="text-2xl font-bold mt-2 text-green-600">
            {summaryData.approved}
          </p>
        </div>

        <div
          className={getCardStyle("All")}
          onClick={() => setActiveFilter("All")}
        >
          <h3 className="text-gray-500 text-sm font-semibold">All Requests</h3>
          <p className="text-2xl font-bold mt-2 text-blue-600">
            {summaryData.allRequests}
          </p>
        </div>
      </div>

      {/* ✅ Data Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow border">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="py-3 px-4 font-semibold text-gray-600">#</th>
              <th className="py-3 px-4 font-semibold text-gray-600">Brand</th>
              <th className="py-3 px-4 font-semibold text-gray-600">Category</th>
              <th className="py-3 px-4 font-semibold text-gray-600">Status</th>
              <th className="py-3 px-4 font-semibold text-gray-600">Approval</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan="5" className="py-6 text-center text-gray-500">
                  No records found for this filter.
                </td>
              </tr>
            ) : (
              filteredData.map((item, index) => (
                <tr key={item._id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-blue-600 font-medium">
                    {index + 1}
                  </td>
                  <td className="py-3 px-4">{item.brand || "-"}</td>
                  <td className="py-3 px-4">{item.category || "-"}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                        item.status
                      )}`}
                    >
                      {item.status || "—"}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                        item.approvalStatus
                      )}`}
                    >
                      {item.approvalStatus || "—"}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TrackApproverRequest;
