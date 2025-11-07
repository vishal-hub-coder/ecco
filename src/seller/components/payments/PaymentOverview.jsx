import React from "react";
import { Info, Clock, CheckCircle } from "lucide-react";

const PaymentOverview = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">
        Payments Overview
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Payments */}
        <div className="bg-white rounded-lg shadow border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-yellow-500" />
              <h2 className="font-semibold text-gray-700 text-sm">
                Upcoming Payments
              </h2>
            </div>
            <p className="text-xs text-gray-500">Updated at 11:15 AM</p>
          </div>

          {/* Dates */}
          <div className="flex flex-wrap gap-2 mb-3">
            <button className="px-3 py-1.5 text-sm rounded-full bg-blue-100 text-blue-600 border border-blue-300">
              29th Oct (₹0)
            </button>
            <button className="px-3 py-1.5 text-sm rounded-full border border-gray-300">
              3rd Nov (₹0)
            </button>
            <button className="px-3 py-1.5 text-sm rounded-full border border-gray-300">
              5th Nov (₹0)
            </button>
            <button className="px-3 py-1.5 text-sm rounded-full border border-gray-300">
              Rest (₹0)
            </button>
            <button className="px-3 py-1.5 text-sm rounded-full border border-gray-300">
              Total (₹0)
            </button>
          </div>

          <p className="text-sm text-gray-700 mb-3">
            <span className="font-semibold text-gray-800">Payable Amount:</span>{" "}
            ₹0.{" "}
            <span className="text-orange-500">
              Payment will be initiated by 5 PM (29th Oct).
            </span>
          </p>

          {/* Payment Type Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-t border-gray-200 text-sm">
              <thead>
                <tr className="text-left bg-gray-100 text-gray-700">
                  <th className="p-2 font-medium">Payment Type</th>
                  <th className="p-2 font-medium">Details</th>
                  <th className="p-2 font-medium">Prepaid (₹)</th>
                  <th className="p-2 font-medium">Postpaid (₹)</th>
                  <th className="p-2 font-medium">Total (₹)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    type: "Orders",
                    details: "Sales and Returns",
                  },
                  {
                    type: "Protection Fund",
                    details: "Order SPF / Non Order SPF",
                  },
                  {
                    type: "MP Fee Rebate",
                    details: "MP Fee Rebate (Rewards)",
                  },
                  {
                    type: "Services",
                    details: "Services",
                  },
                ].map((row, i) => (
                  <tr
                    key={i}
                    className="border-t border-gray-100 hover:bg-gray-50"
                  >
                    <td className="p-2 flex items-center gap-1">
                      <Info className="w-4 h-4 text-gray-500" />
                      {row.type}
                    </td>
                    <td className="p-2">{row.details}</td>
                    <td className="p-2 text-gray-600">0</td>
                    <td className="p-2 text-gray-600">0</td>
                    <td className="p-2 text-gray-800 font-medium">0</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Previous Payments */}
        <div className="bg-white rounded-lg shadow border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <h2 className="font-semibold text-gray-700 text-sm">
                Previous Payments
              </h2>
            </div>
            <button className="text-xs text-blue-600 hover:underline">
              See All →
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            <button className="px-3 py-1.5 text-sm rounded-full bg-green-100 text-green-700 border border-green-300">
              27th Oct (₹0)
            </button>
            <button className="px-3 py-1.5 text-sm rounded-full border border-gray-300">
              24th Oct (₹0)
            </button>
            <button className="px-3 py-1.5 text-sm rounded-full border border-gray-300">
              22nd Oct (₹0)
            </button>
            <button className="px-3 py-1.5 text-sm rounded-full border border-gray-300">
              20th Oct (₹0)
            </button>
          </div>

          <div className="text-sm text-red-600 font-medium mb-1">
            No payment, Net payable value was negative!
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Net payable value was negative on this payout date, thus no payment
            was made. The payout for this date will be adjusted along with the
            next payment date.
          </p>

          <div className="mt-4">
            <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded text-sm hover:bg-blue-50">
              Search Order Settlements
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentOverview;
