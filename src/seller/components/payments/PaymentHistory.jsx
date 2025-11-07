import React, { useState } from "react";
import emptyCat from "../../assets/newimg.webp"; // 👈 यहाँ अपनी image डालो (जैसे screenshot में cat वाली image)

const PaymentHistory = () => {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", "Successful", "Failed", "Pending"];

  return (
    <div className="min-h-screen bg-gray-50 px-10 py-6">
      {/* Page Title */}
      <h2 className="text-xl font-semibold text-gray-800 mb-6">
        Service Transactions
      </h2>

      {/* Tabs */}
      <div className="flex gap-3 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-full border text-sm transition-all ${
              activeTab === tab
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden bg-white">
        <table className="w-full text-sm text-gray-700">
          <thead className="bg-gray-100 text-gray-700 font-medium">
            <tr>
              <th className="py-3 px-4 text-left">Service Name</th>
              <th className="py-3 px-4 text-left">Service Details</th>
              <th className="py-3 px-4 text-left">Service Order ID</th>
              <th className="py-3 px-4 text-left">Amount</th>
              <th className="py-3 px-4 text-left">Transaction Status</th>
              <th className="py-3 px-4 text-left">Payment Date</th>
              <th className="py-3 px-4 text-left">Message</th>
              <th className="py-3 px-4 text-left">Payment Mode</th>
            </tr>
          </thead>
          <tbody>
            {/* No Data Row */}
            <tr>
              <td colSpan="8" className="text-center py-10">
                <div className="flex flex-col items-center justify-center text-gray-500">
                  <img
                    src={emptyCat}
                    alt="No data"
                    className="w-40 h-auto mb-4 opacity-80"
                  />
                  <p className="text-sm">
                    No data found. You have not purchased any service.
                  </p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentHistory;
