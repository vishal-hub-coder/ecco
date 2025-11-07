import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Truck, Warehouse, Activity } from "lucide-react";
import workerImage from "../../assets/warehouseIImage.jpg";

const warehouses = [
  {
    id: 1,
    name: "V-Mart Warehouse - Delhi NCR",
    location: "Gurgaon, Haryana",
    capacity: 85,
    status: "Operational",
    address: "Plot No. 24, Sector 37, Industrial Area, Gurgaon, Haryana",
  },
  {
    id: 2,
    name: "V-Mart Warehouse - Mumbai",
    location: "Bhiwandi, Maharashtra",
    capacity: 72,
    status: "Operational",
    address: "Warehouse Zone, Dapode Road, Bhiwandi, Maharashtra",
  },
  {
    id: 3,
    name: "V-Mart Warehouse - Bangalore",
    location: "Hoskote, Karnataka",
    capacity: 40,
    status: "Under Maintenance",
    address: "NH 75, Hoskote Industrial Area, Bangalore, Karnataka",
  },
  {
    id: 4,
    name: "V-Mart Warehouse - Gujrat",
    location: "Vadodara, Gujrat",
    capacity: 67,
    status: "Operational",
    address: "NH-8 Logistic Park, Vadodara, Gujrat",
  },
];

const InventoryWarehouse = () => {
  const [trackingId, setTrackingId] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 px-8 py-6">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-4">
        <Link to="/home-page" className="hover:underline">
          Home
        </Link>{" "}
        <span className="mx-2">{">"}</span>
        <span className="text-gray-700 font-medium">V-Mart Warehouses</span>
      </div>

      {/* Page Title */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
          <Warehouse className="text-sky-600" /> V-Mart Warehouses
        </h1>
      </div>

      {/* Warehouse Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-md border border-gray-100">
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-sky-200 text-gray-700 text-sm uppercase tracking-wide">
            <tr>
              <th className="px-6 py-3">Warehouse Name</th>
              <th className="px-6 py-3">Location</th>
              <th className="px-6 py-3">Capacity Used</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-center">Tracking</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {warehouses.map((wh) => (
              <tr key={wh.id} className="hover:bg-gray-50 transition duration-150">
                <td className="px-6 py-3 font-medium text-gray-800 flex items-center gap-2">
                  <Warehouse className="text-sky-600" size={18} /> {wh.name}
                </td>
                <td className="px-6 py-3 text-gray-600 flex items-center gap-1">
                  <MapPin size={16} className="text-gray-500" /> {wh.location}
                </td>
                <td className="px-6 py-3">
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full ${
                        wh.capacity >= 80
                          ? "bg-red-500"
                          : wh.capacity >= 60
                          ? "bg-yellow-400"
                          : "bg-green-500"
                      }`}
                      style={{ width: `${wh.capacity}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{wh.capacity}% Used</p>
                </td>
                <td
                  className={`px-6 py-3 font-semibold ${
                    wh.status === "Operational"
                      ? "text-green-600"
                      : "text-orange-500"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Activity size={16} /> {wh.status}
                  </div>
                </td>
                <td className="px-6 py-3 text-center">
                  <button
                    onClick={() =>
                      setTrackingId(trackingId === wh.id ? null : wh.id)
                    }
                    className="text-sky-600 hover:text-sky-800 font-medium flex items-center justify-center gap-1"
                  >
                    <Truck size={16} />
                    {trackingId === wh.id ? "Hide" : "Track"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Tracking Section */}
        {trackingId && (
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 animate-fadeIn">
            {warehouses
              .filter((w) => w.id === trackingId)
              .map((w) => (
                <div key={w.id}>
                  <h2 className="text-lg font-semibold text-gray-700 mb-2">
                    🚛 Tracking {w.name}
                  </h2>
                  <p className="text-gray-600 mb-2">
                    <strong>Current Status:</strong>{" "}
                    {w.status === "Operational"
                      ? "All shipments running smoothly ✅"
                      : "Maintenance in progress 🔧"}
                  </p>
                  <p className="text-gray-600 mb-2">
                    <strong>Location:</strong> {w.address}
                  </p>
                  <div className="mt-3 w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                    <div
                      className="bg-sky-500 h-2.5 animate-pulse"
                      style={{ width: `${Math.min(w.capacity, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Shipment load movement simulated for demo
                  </p>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Bottom Image Section */}
      <div className="flex flex-col items-center justify-center text-center mt-12">
        <img
          src={workerImage}
          alt="Worker illustration"
          className="w-72 h-auto mb-6 rounded-lg shadow"
        />
        <p className="text-gray-500 text-sm max-w-md">
          Please reach out to V-Mart Seller Support to know more about warehouse tracking
        </p>
      </div>
    </div>
  );
};

export default InventoryWarehouse;
