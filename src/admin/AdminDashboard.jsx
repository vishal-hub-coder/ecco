import { useState, useEffect } from "react";
import axios from "../api/axios";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import CareerSubmissions from "./CareerSubmissions";
import BulkUploadProducts from "./BulkUploadProducts";
import NotificationsAdmin from "./NotificationsAdmin";
import ManageOrders from "../admin/ManageOrders";
import NotificationBell from "../admin/NotificationBell";
import SellerVerifications from "./SellerVerifications";
import AdminNotifications from "./AdminNotifications";

/**
 * AdminDashboard (Glassmorphic + Gradient Fusion UI)
 * - NOTE: backend logic (axios calls, handlers) kept exactly as before
 * - Only UI structure/classes changed
 */

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [activeTab, setActiveTab] = useState("products");
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    image: null,
  });

  const [selectedProducts, setSelectedProducts] = useState([]);

  // Fetch Products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Fetch Products Error:", err.response?.data || err.message);
    }
  };

  // Fetch Orders (Admin)
  const fetchOrders = async () => {
    try {
      const res = await axios.get("/orders/admin");
      setOrders(res.data.orders);
    } catch (err) {
      console.error("Fetch Orders Error:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  useEffect(() => {
    if (editingProduct) {
      setForm({
        name: editingProduct.name,
        description: editingProduct.description,
        price: editingProduct.price,
        category: editingProduct.category,
        stock: editingProduct.stock,
        image: null,
      });
    } else {
      setForm({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
        image: null,
      });
    }
  }, [editingProduct]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value !== null) formData.append(key, value);
    });

    try {
      if (editingProduct) {
        await axios.put(`/products/${editingProduct._id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await axios.post("/products", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      setEditingProduct(null);
      fetchProducts();
    } catch (err) {
      console.error("Submit Error:", err.response?.data || err.message);
    }
  };

  const handleEdit = (product) => setEditingProduct(product);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/products/${id}`);
      fetchProducts();
      setSelectedProducts(selectedProducts.filter((pid) => pid !== id));
    } catch (err) {
      console.error("Delete Error:", err.response?.data || err.message);
    }
  };

  const handleDeleteSelected = async () => {
    if (!window.confirm("Are you sure you want to delete selected products?"))
      return;
    try {
      await Promise.all(
        selectedProducts.map((id) => axios.delete(`/products/${id}`))
      );
      setSelectedProducts([]);
      fetchProducts();
    } catch (err) {
      console.error("Bulk Delete Error:", err.response?.data || err.message);
    }
  };

  const handleSelectProduct = (id) => {
    if (selectedProducts.includes(id)) {
      setSelectedProducts(selectedProducts.filter((pid) => pid !== id));
    } else {
      setSelectedProducts([...selectedProducts, id]);
    }
  };

  const handleSelectAll = () => {
    if (selectedProducts.length === products.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(products.map((p) => p._id));
    }
  };

  // Update order status
  const updateOrderStatus = async (id, status) => {
    try {
      await axios.post(`/orders/${status}/${id}`);
      fetchOrders();
    } catch (err) {
      console.error("Order Status Update Error:", err.response?.data || err.message);
    }
  };

  // Analytics
  const totalOrders = orders.length;
  const totalProducts = products.length;
  const totalRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0);

  const categoryData = Object.entries(
    products.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {})
  ).map(([category, count]) => ({ category, count }));

  // ---------- UI ----------
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-sky-50 to-white px-6 py-8">
      <div className="max-w-7xl mx-auto flex gap-6">
        {/* Sidebar (glass) */}
        <aside className="w-64 sticky top-6 h-[calc(100vh-48px)] self-start">
          <div className="backdrop-blur-sm bg-white/40 border border-white/30 rounded-2xl p-4 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-11 w-11 rounded-lg bg-gradient-to-br from-indigo-400 to-cyan-300 flex items-center justify-center text-white font-bold text-lg shadow-inner">
                AD
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-700">Admin</h3>
                <p className="text-xs text-slate-500">Super Dashboard</p>
              </div>
            </div>

            <nav className="space-y-1">
              {[
                ["products", "Manage Products", "boxes"],
                ["bulk", "Bulk Upload", "upload"],
                ["orders", "Manage Orders", "orders"],
                ["analytics", "Analytics", "chart"],
                ["career", "Career Submissions", "briefcase"],
                ["verifications", "Seller Verifications", "shield"],
              ].map(([key, label], idx) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm transition ${
                    activeTab === key
                      ? "bg-gradient-to-r from-indigo-500 to-cyan-400 text-white shadow-md"
                      : "text-slate-700 hover:bg-white/60"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {/* simple icon placeholder - keep lightweight */}
                    <span
                      className={`h-7 w-7 rounded-md flex items-center justify-center text-xs ${
                        activeTab === key ? "bg-white/20" : "bg-white/30"
                      }`}
                    >
                      {label.charAt(0)}
                    </span>
                    {label}
                  </span>
                  <span className="text-xs opacity-70">→</span>
                </button>
              ))}
            </nav>

            <div className="mt-6">
              <button
                onClick={() => {
                  // quick action: go to add product
                  setActiveTab("products");
                }}
                className="w-full px-3 py-2 rounded-lg bg-gradient-to-r from-rose-400 to-orange-400 text-white font-semibold shadow hover:scale-[1.01] transition"
              >
                + New Product
              </button>
            </div>
          </div>

          {/* Small stats pill */}
          <div className="mt-4 grid grid-cols-1 gap-3">
            <div className="backdrop-blur-sm bg-white/40 border border-white/30 rounded-xl p-3 text-xs text-slate-700 flex justify-between">
              <span>Active Listings</span>
              <span className="font-semibold">{totalProducts}</span>
            </div>
            <div className="backdrop-blur-sm bg-white/40 border border-white/30 rounded-xl p-3 text-xs text-slate-700 flex justify-between">
              <span>Pending Orders</span>
              <span className="font-semibold">{totalOrders}</span>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1">
          {/* Topbar */}
          <header className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 leading-tight">
                Dashboard
              </h1>
              <p className="text-sm text-slate-500">
  Welcome to Your <span className="text-yellow-400 font-bold">Control Hub</span> 

</p>

            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm border border-white/40 rounded-full px-3 py-1">
                <NotificationBell />
                <AdminNotifications />
              </div>

              <div className="flex items-center gap-2">
                <button className="px-3 py-2 rounded-lg bg-white/90 border hover:scale-105 transition text-sm">
                  Settings
                </button>
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400 flex items-center justify-center text-white font-semibold">
                  V
                </div>
              </div>
            </div>
          </header>

          {/* Overview cards */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
            <div className="p-4 rounded-2xl backdrop-blur-sm bg-gradient-to-br from-white/70 to-sky-50 border border-white/40 shadow-lg transform hover:-translate-y-1 transition">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs text-slate-500">Total Revenue</h4>
                  <p className="text-lg font-bold text-rose-600 mt-1">
                    ₹{totalRevenue.toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="text-xs bg-rose-100/80 px-2 py-1 rounded-md text-rose-700">+12%</div>
              </div>
              <p className="text-xs text-slate-500 mt-3">This month</p>
            </div>

            <div className="p-4 rounded-2xl backdrop-blur-sm bg-gradient-to-br from-white/70 to-emerald-50 border border-white/40 shadow-lg transform hover:-translate-y-1 transition">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs text-slate-500">Total Orders</h4>
                  <p className="text-lg font-bold text-emerald-700 mt-1">{totalOrders}</p>
                </div>
                <div className="text-xs bg-emerald-100/80 px-2 py-1 rounded-md text-emerald-700">Stable</div>
              </div>
              <p className="text-xs text-slate-500 mt-3">Last 30 days</p>
            </div>

            <div className="p-4 rounded-2xl backdrop-blur-sm bg-gradient-to-br from-white/70 to-yellow-50 border border-white/40 shadow-lg transform hover:-translate-y-1 transition">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs text-slate-500">Total Products</h4>
                  <p className="text-lg font-bold text-yellow-600 mt-1">{totalProducts}</p>
                </div>
                <div className="text-xs bg-yellow-100/80 px-2 py-1 rounded-md text-yellow-700">Catalog</div>
              </div>
              <p className="text-xs text-slate-500 mt-3">Live</p>
            </div>
          </section>

          {/* Content area */}
          <section className="space-y-6">
            {/* Notifications Strip */}
            <div className="rounded-xl p-3 backdrop-blur-sm bg-white/60 border border-white/30 shadow-inner flex items-center justify-between">
              <NotificationsAdmin />
            </div>

            {/* Tabs bar (floating style) */}
            <div className="rounded-full p-1 bg-white/50 backdrop-blur-sm border border-white/30 shadow-sm inline-flex gap-2 mb-2">
              {[
                ["products", "Products"],
                ["bulk", "Bulk Upload"],
                ["orders", "Orders"],
                ["analytics", "Analytics"],
                ["career", "Careers"],
                ["verifications", "Verifications"],
              ].map(([k, label]) => (
                <button
                  key={k}
                  onClick={() => setActiveTab(k)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                    activeTab === k
                      ? "bg-gradient-to-r from-indigo-500 to-cyan-400 text-white shadow"
                      : "text-slate-700 hover:bg-white/60"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Active Pane */}
            {activeTab === "career" && <CareerSubmissions />}

            {activeTab === "products" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Add/Edit Form (glass card) */}
                <div className="col-span-1 p-5 rounded-2xl backdrop-blur-sm bg-white/60 border border-white/30 shadow-lg">
                  <h3 className="text-lg font-semibold text-slate-800 mb-3">
                    {editingProduct ? "Edit Product" : "Add Product"}
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                      type="text"
                      placeholder="Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full p-2 rounded border border-gray-200 focus:outline-none"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Description"
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      className="w-full p-2 rounded border border-gray-200 focus:outline-none"
                      required
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        placeholder="Price"
                        value={form.price}
                        onChange={(e) => setForm({ ...form, price: e.target.value })}
                        className="p-2 rounded border border-gray-200 focus:outline-none"
                        required
                      />
                      <input
                        type="number"
                        placeholder="Stock"
                        value={form.stock}
                        onChange={(e) => setForm({ ...form, stock: e.target.value })}
                        className="p-2 rounded border border-gray-200 focus:outline-none"
                        required
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Category"
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full p-2 rounded border border-gray-200 focus:outline-none"
                      required
                    />
                    <input
                      type="file"
                      onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
                      className="w-full p-2 rounded border border-gray-200"
                      accept="image/*"
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-400 text-white font-semibold"
                      >
                        {editingProduct ? "Update" : "Add"}
                      </button>
                      {editingProduct && (
                        <button
                          type="button"
                          onClick={() => setEditingProduct(null)}
                          className="px-4 py-2 rounded-lg border"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* Right: Table (spans 2 columns) */}
                <div className="col-span-2 p-4 rounded-2xl backdrop-blur-sm bg-white/60 border border-white/30 shadow-lg overflow-auto">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={selectedProducts.length === products.length && products.length > 0}
                        onChange={handleSelectAll}
                        className="h-4 w-4"
                      />
                      <button
                        onClick={handleDeleteSelected}
                        disabled={selectedProducts.length === 0}
                        className={`px-3 py-1 rounded text-sm font-medium transition ${
                          selectedProducts.length > 0
                            ? "bg-red-500 text-white"
                            : "bg-gray-100 text-gray-400 cursor-not-allowed"
                        }`}
                      >
                        Delete Selected ({selectedProducts.length})
                      </button>
                    </div>

                    <div className="text-xs text-slate-500">
                      Showing {products.length} products
                    </div>
                  </div>

                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-xs text-slate-600 border-b">
                        <th className="p-3">#</th>
                        <th className="p-3">Image</th>
                        <th className="p-3">Name</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Price</th>
                        <th className="p-3">Stock</th>
                        <th className="p-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((p, idx) => (
                        <tr
                          key={p._id}
                          className="text-sm text-slate-700 even:bg-white/40 hover:bg-white/70 transition"
                        >
                          <td className="p-3 align-top">
                            <input
                              type="checkbox"
                              checked={selectedProducts.includes(p._id)}
                              onChange={() => handleSelectProduct(p._id)}
                              className="h-4 w-4"
                            />
                          </td>
                          <td className="p-3 align-top">
                            {p.image ? (
                              <img
                                src={p.image}
                                alt={p.name}
                                className="h-12 w-12 rounded object-cover border"
                              />
                            ) : (
                              <div className="h-12 w-12 rounded bg-gray-100 flex items-center justify-center text-xs text-slate-400">
                                No Image
                              </div>
                            )}
                          </td>
                          <td className="p-3 align-top">{p.name}</td>
                          <td className="p-3 align-top">{p.category}</td>
                          <td className="p-3 align-top font-semibold">₹{p.price}</td>
                          <td className="p-3 align-top">{p.stock}</td>
                          <td className="p-3 align-top space-x-2">
                            <button
                              onClick={() => handleEdit(p)}
                              className="px-3 py-1 rounded-md bg-indigo-500 text-white text-sm"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(p._id)}
                              className="px-3 py-1 rounded-md bg-red-500 text-white text-sm"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <ManageOrders orders={orders} updateOrderStatus={updateOrderStatus} />
            )}

            {activeTab === "analytics" && (
              <div className="p-5 rounded-2xl backdrop-blur-sm bg-white/60 border border-white/30 shadow-lg">
                <h2 className="text-xl font-semibold text-slate-800 mb-4">Product Categories</h2>
                <div style={{ width: "100%", height: 300 }}>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={categoryData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e6eef8" />
                      <XAxis dataKey="category" stroke="#475569" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#6366f1" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {activeTab === "bulk" && <BulkUploadProducts />}
            {activeTab === "verifications" && <SellerVerifications />}
          </section>
        </main>
      </div>

      {/* Floating help / action button */}
      <div className="fixed right-6 bottom-6">
        <button
          className="p-4 rounded-full shadow-2xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white transform hover:scale-105 transition"
          title="Help & Quick Actions"
          onClick={() => alert("Quick actions coming soon ✨")}
        >
          ?
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
