import { useState, useEffect, useContext } from "react";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const YourOrders = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("/orders", {
        headers: {
          Authorization: `Bearer ${user?.token}`,
        },
      });
      setOrders(res.data.orders);
      setLoading(false);
    } catch (err) {
      console.error(err.response?.data || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchOrders();

    // Poll every 5 seconds for updates
    const interval = setInterval(() => {
      if (user) fetchOrders();
    }, 5000);

    return () => clearInterval(interval);
  }, [user]);

  if (!user)
    return (
      <p className="p-6 text-white text-lg font-medium">
        Please login to view your orders.
      </p>
    );

  if (loading)
    return (
      <p className="p-6 text-white text-lg font-medium">
        Loading your orders...
      </p>
    );

  // Map backend statuses to display names
  const mapStatus = (status) => {
    switch (status) {
      case "processing":
        return "On Process";
      case "dispatched":
        return "Dispatch";
      case "delivered":
        return "Delivered";
      case "rto_initiated":
        return "RTO Initiated";
      case "rto_completed":
        return "RTO Completed";
      case "cancelled":
        return "Cancelled";
      default:
        return "Pending";
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto text-white">
      <h1 className="text-3xl font-bold mb-6 text-yellow-300">Your Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-300 text-lg">No orders yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse bg-gray-800 text-white rounded-xl shadow-lg">
            <thead>
              <tr className="border-b border-gray-700 bg-gray-700 text-yellow-300 uppercase text-sm">
                <th className="p-3">Order ID</th>
                <th className="p-3">Total Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
                <th className="p-3">Update</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b border-gray-700 hover:bg-gray-700 transition duration-200"
                >
                  <td className="p-3 font-medium text-yellow-200">{order._id}</td>
                  <td className="p-3 font-semibold text-green-400">
                    ₹{order.totalAmount}
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        order.status === "delivered"
                          ? "bg-green-600 text-white"
                          : order.status === "dispatched"
                          ? "bg-blue-600 text-white"
                          : order.status === "processing"
                          ? "bg-yellow-500 text-black"
                          : order.status.includes("rto")
                          ? "bg-red-600 text-white"
                          : "bg-gray-500 text-white"
                      }`}
                    >
                      {mapStatus(order.status)}
                    </span>
                  </td>
                  <td className="p-3 text-gray-300">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-3">
                    {order.status === "processing" && (
                      <span className="px-2 py-1 bg-yellow-600 text-black rounded-full text-sm">
                        Processing by Admin...
                      </span>
                    )}
                    {order.status === "dispatched" && (
                      <span className="px-2 py-1 bg-blue-600 text-white rounded-full text-sm">
                        Dispatched 🚚
                      </span>
                    )}
                    {order.status === "delivered" && (
                      <span className="px-2 py-1 bg-green-600 text-white rounded-full text-sm">
                        Delivered ✅
                      </span>
                    )}
                    {order.status.includes("rto") && (
                      <span className="px-2 py-1 bg-red-600 text-white rounded-full text-sm">
                        Returned to Origin (RTO)
                      </span>
                    )}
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

export default YourOrders;
