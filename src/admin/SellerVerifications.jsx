import React, { useEffect, useState } from "react";
import axios from "../api/axios";

const SellerVerifications = () => {
  const [sellers, setSellers] = useState([]);

  const fetchSellers = async () => {
    try {
      const res = await axios.get("/seller-verification"); // backend route
      setSellers(res.data.sellers || []);
    } catch (err) {
      console.error("Fetch Sellers Error:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchSellers();
  }, []);

  // ✅ Approve / Reject Actions
  const handleVerificationAction = async (id, status) => {
    if (!window.confirm(`Are you sure to ${status} this seller?`)) return;
    try {
      await axios.put(`/api/seller-verification/${id}`, { status });
      alert(`Seller ${status} successfully.`);
      fetchSellers(); // refresh list
    } catch (err) {
      console.error("Update Seller Error:", err.response?.data || err.message);
    }
  };

  return (
    <div className="p-8 bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-2xl shadow-xl min-h-screen">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-8 text-center">
        🧾 Seller Verification Requests
      </h2>

      {sellers.length === 0 ? (
        <p className="text-gray-500 text-center text-lg">
          No seller verification requests found.
        </p>
      ) : (
        <div className="overflow-x-auto shadow-lg rounded-xl border border-gray-200 bg-white">
          <table className="w-full border-collapse">
            <thead className="bg-gradient-to-r from-blue-50 to-indigo-100 text-gray-700 uppercase text-sm tracking-wide">
              <tr>
                <th className="p-4 text-left">Business Name</th>
                <th className="p-4 text-left">GST Number</th>
                <th className="p-4 text-left">PAN Number</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {sellers.map((s, index) => (
                <tr
                  key={s._id}
                  className={`border-t border-gray-100 hover:bg-gray-50 transition duration-200 ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="p-4 font-semibold text-gray-800">
                    {s.businessName}
                  </td>
                  <td className="p-4 text-gray-600">{s.gstNumber}</td>
                  <td className="p-4 text-gray-600">{s.panNumber}</td>
                  <td
                    className={`p-4 font-semibold ${
                      s.status === "approved"
                        ? "text-green-600"
                        : s.status === "rejected"
                        ? "text-red-500"
                        : "text-yellow-600"
                    }`}
                  >
                    {s.status}
                  </td>
                  <td className="p-4 flex gap-3 justify-center">
                    <button
                      onClick={() => handleVerificationAction(s._id, "approved")}
                      className="px-4 py-1.5 text-sm bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 hover:shadow-lg transition"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleVerificationAction(s._id, "rejected")}
                      className="px-4 py-1.5 text-sm bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 hover:shadow-lg transition"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default SellerVerifications;
