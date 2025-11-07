import { useEffect, useState } from "react";
import axios from "../api/axios";
import Select from "react-select";
import { io } from "socket.io-client"; // ✅ Live notifications

const NotificationsAdmin = () => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [gstRate, setGstRate] = useState(0);
  const [expiryDate, setExpiryDate] = useState("");
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Real-time notifications
  const [liveNotifications, setLiveNotifications] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get("/products");
        setAllProducts(data.map((p) => ({ value: p._id, label: p.name })));
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const socket = io("http://localhost:5000", {
      transports: ["websocket"],
      reconnection: true,
    });

    socket.on("connect", () => console.log("🟢 Admin connected to socket"));
    socket.on("seller_verification_request", (data) => {
      console.log("📩 New Seller Notification:", data);
      setLiveNotifications((prev) => [data, ...prev]);
    });

    return () => socket.disconnect();
  }, []);

  const createOffer = async () => {
    if (!title || !message || !expiryDate || !discountPercent)
      return alert("Please fill all required fields");

    setLoading(true);
    try {
      const { data } = await axios.post("/offers", {
        title,
        description: message,
        discountPercent,
        gstRate,
        expiryDate,
        products: products.map((p) => p.value),
      });
      alert(`Offer created: ${data.title}`);
      setTitle("");
      setMessage("");
      setDiscountPercent(0);
      setGstRate(0);
      setExpiryDate("");
      setProducts([]);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to create offer");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="backdrop-blur-sm bg-white/60 border border-white/30 rounded-2xl shadow-lg p-6">
      {/* 🔔 Live Notifications */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-indigo-600 mb-2">
          Live Notifications
        </h3>

        {liveNotifications.length === 0 ? (
          <p className="text-slate-500 text-sm">No new notifications yet</p>
        ) : (
          <ul className="space-y-2 max-h-48 overflow-y-auto">
            {liveNotifications.map((n, i) => (
              <li
                key={i}
                className="p-3 bg-gradient-to-r from-sky-50 to-indigo-50 border border-white/50 rounded-lg shadow-sm"
              >
                <p className="text-slate-700 font-medium">{n.message}</p>
                <p className="text-xs text-slate-500 mt-1">
                  Status: {n.status}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 🧾 Offer Creation Form */}
      <h3 className="text-xl font-bold text-slate-800 mb-4">
        Create Offer / Notification
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="p-3 rounded-lg border border-slate-200 bg-white/80 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />

        <input
          type="text"
          placeholder="Message / Description"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="p-3 rounded-lg border border-slate-200 bg-white/80 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />

        <input
          type="number"
          placeholder="Discount %"
          value={discountPercent}
          onChange={(e) => setDiscountPercent(e.target.value)}
          className="p-3 rounded-lg border border-slate-200 bg-white/80 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />

        <input
          type="number"
          placeholder="GST %"
          value={gstRate}
          onChange={(e) => setGstRate(e.target.value)}
          className="p-3 rounded-lg border border-slate-200 bg-white/80 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />

        <input
          type="datetime-local"
          value={expiryDate}
          onChange={(e) => setExpiryDate(e.target.value)}
          className="p-3 rounded-lg border border-slate-200 bg-white/80 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />

        {/* 🎯 Multi-Select Dropdown */}
        <Select
          isMulti
          options={allProducts}
          value={products}
          onChange={setProducts}
          placeholder="Select Products..."
          classNamePrefix="react-select"
          styles={{
            control: (base) => ({
              ...base,
              backgroundColor: "rgba(255,255,255,0.8)",
              borderColor: "#cbd5e1",
              boxShadow: "none",
              borderRadius: "0.5rem",
              padding: "2px",
            }),
            multiValue: (base) => ({
              ...base,
              backgroundColor: "#e0f2fe",
              color: "#0c4a6e",
            }),
            option: (base, state) => ({
              ...base,
              backgroundColor: state.isSelected
                ? "#6366f1"
                : state.isFocused
                ? "#e0f2fe"
                : "white",
              color: state.isSelected ? "white" : "#1e293b",
            }),
          }}
        />

        <button
          onClick={createOffer}
          disabled={loading}
          className="col-span-1 md:col-span-3 mt-3 px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-400 text-white font-semibold shadow hover:scale-[1.02] transition"
        >
          {loading ? "Creating..." : "Create Offer"}
        </button>
      </div>
    </div>
  );
};

export default NotificationsAdmin;
