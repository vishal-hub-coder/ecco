import React from "react";
import { Search } from "lucide-react";

const PreviewsOrders = () => {
  const payments = [
    {
      date: "November 3, 2025",
      bankAccount: "N/A",
      neftId: "N/A",
      balanceType: "Postpaid",
      amount: "₹0 (Net Balance Negative)",
    },
    {
      date: "November 3, 2025",
      bankAccount: "N/A",
      neftId: "N/A",
      balanceType: "Prepaid",
      amount: "₹0 (Net Balance Negative)",
    },
  ];

  return (
    <div className="min-h-screen bg-white px-10 py-6">
      {/* Title */}
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Previous Payments
      </h2>

      {/* Info Note */}
      <div className="border rounded-md p-3 bg-blue-50 text-sm text-gray-700 mb-6">
        Details of payments before Jun’25 can be found through{" "}
        <span className="text-blue-600 font-medium cursor-pointer hover:underline">
          Report Centre
        </span>{" "}
        &gt; Request New Report &gt; Payments Reports &gt; Financial Year Report
        <button className="ml-3 text-blue-600 hover:underline font-medium">
          Go to Report Centre
        </button>
      </div>

      {/* Search Bar */}
      <div className="flex justify-end mb-4">
        <div className="flex items-center border rounded-md px-3 py-2 w-72">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search by NEFT ID"
            className="ml-2 w-full outline-none text-sm"
          />
        </div>
      </div>

      {/* Month Tabs */}
      <div className="flex gap-5 border-b mb-6 text-sm">
        {["Nov’25", "Oct’25", "Sep’25", "Aug’25", "Jul’25", "Jun’25", "Other Dates"].map(
          (month, index) => (
            <button
              key={index}
              className={`pb-2 ${
                month === "Nov’25"
                  ? "text-blue-600 border-b-2 border-blue-600 font-medium"
                  : "text-gray-500 hover:text-blue-500"
              }`}
            >
              {month}
            </button>
          )
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-md">
        <table className="w-full text-left text-sm text-gray-700">
          <thead className="bg-gray-100 text-gray-700 font-medium">
            <tr>
              <th className="py-3 px-4">Payment Date</th>
              <th className="py-3 px-4">Bank Account</th>
              <th className="py-3 px-4">NEFT ID</th>
              <th className="py-3 px-4">Balance Account Type</th>
              <th className="py-3 px-4">Payment Amount</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p, i) => (
              <tr
                key={i}
                className="border-t hover:bg-gray-50 transition-colors"
              >
                <td className="py-3 px-4">{p.date}</td>
                <td className="py-3 px-4">{p.bankAccount}</td>
                <td className="py-3 px-4">{p.neftId}</td>
                <td className="py-3 px-4">{p.balanceType}</td>
                <td className="py-3 px-4 text-gray-600">{p.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Help Button */}
      <div className="fixed bottom-6 right-6">
        <button className="bg-gray-800 text-white px-4 py-2 rounded-full shadow-md text-sm hover:bg-gray-700 transition">
          Help ?
        </button>
      </div>
    </div>
  );
};

export default PreviewsOrders;
