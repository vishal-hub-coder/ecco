import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axios";

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // ✅ Fetch all orders (Admin only)
  const fetchOrders = async () => {
    try {
      const res = await axiosInstance.get("/orders/admin"); // 🔥 admin endpoint
      setOrders(res.data.orders);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching orders:", err.response?.data || err.message);
      setLoading(false);
      setMessage("Failed to fetch orders");
    }
  };

  // ✅ Update Order Status (Admin)
  const updateOrderStatus = async (orderId, status) => {
    try {
      const res = await axiosInstance.put(`/orders/status/${orderId}`, { status });
      setMessage(res.data.message || `Order updated to ${status}`);
      fetchOrders();
    } catch (err) {
      console.error("Error updating status:", err.response?.data || err.message);
      setMessage("Failed to update order status");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <p className="text-gray-700 p-6 text-lg text-center font-semibold">
        Loading orders...
      </p>
    );
  }

  return (
    <div className="relative p-8 rounded-2xl shadow-2xl overflow-hidden mb-8 bg-gradient-to-br from-gray-100 via-white to-gray-100 backdrop-blur-xl border border-gray-300/50 text-gray-800">
      {/* Decorative Glow Layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/10 to-transparent rounded-2xl pointer-events-none"></div>

      <h2 className="text-3xl font-bold mb-6 text-yellow-500 text-center drop-shadow-md">
        🧾 Manage All Orders
      </h2>

      {message && (
        <div className="mb-4 text-center text-sm font-semibold text-green-600">
          {message}
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-gray-300/60 shadow-inner">
        <table className="w-full text-left border-collapse bg-white/70 backdrop-blur-xl rounded-2xl overflow-hidden">
          <thead>
            <tr className="bg-gradient-to-r from-yellow-400/80 to-yellow-300/70 text-gray-900 text-sm font-semibold uppercase">
              <th className="p-3">Order ID</th>
              <th className="p-3">User</th>
              <th className="p-3">Email</th>
              <th className="p-3">Total (₹)</th>
              <th className="p-3">Status</th>
              <th className="p-3">Created At</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b border-gray-200 hover:bg-yellow-50 transition-all duration-200"
                >
                  <td className="p-3 text-gray-800 font-medium">{order._id}</td>
                  <td className="p-3">{order.user?.name || "N/A"}</td>
                  <td className="p-3">{order.user?.email || "N/A"}</td>
                  <td className="p-3 font-semibold text-gray-900">
                    ₹{order.totalAmount}
                  </td>

                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow ${
                        order.status === "delivered"
                          ? "bg-green-500"
                          : order.status === "dispatched"
                          ? "bg-blue-500"
                          : order.status === "processing"
                          ? "bg-yellow-500 text-black"
                          : order.status === "rto_initiated"
                          ? "bg-red-500"
                          : order.status === "cancelled"
                          ? "bg-gray-400"
                          : "bg-slate-400"
                      }`}
                    >
                      {order.status || "pending"}
                    </span>
                  </td>

                  <td className="p-3 text-gray-600">
                    {new Date(order.createdAt).toLocaleString()}
                  </td>

                  <td className="p-3 flex flex-wrap gap-2 justify-center">
                    <button
                      onClick={() => updateOrderStatus(order._id, "processing")}
                      className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-black rounded-lg text-xs font-semibold shadow-sm"
                    >
                      Processing
                    </button>
                    <button
                      onClick={() => updateOrderStatus(order._id, "dispatched")}
                      className="px-3 py-1 bg-blue-400 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold shadow-sm"
                    >
                      Dispatch
                    </button>
                    <button
                      onClick={() => updateOrderStatus(order._id, "delivered")}
                      className="px-3 py-1 bg-green-400 hover:bg-green-500 text-white rounded-lg text-xs font-semibold shadow-sm"
                    >
                      Delivered
                    </button>
                    <button
                      onClick={() =>
                        updateOrderStatus(order._id, "rto_initiated")
                      }
                      className="px-3 py-1 bg-red-400 hover:bg-red-500 text-white rounded-lg text-xs font-semibold shadow-sm"
                    >
                      RTO
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="text-center py-6 text-gray-500 text-sm"
                >
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageOrders;
