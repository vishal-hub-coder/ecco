// ✅ AddSingleListing.jsx (Full-width + Compact UI + File Upload Button)
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddSingleListing = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    sku: "",
    price: "",
    category: "",
    brand: "",
    description: "",
    images: "",
    stock: "",
    status: "Ready for Activation",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState(null); // ✅ image preview (UI only)

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // ✅ handle file selection (UI only)
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, images: file.name }); // keeping same field
      const previewURL = URL.createObjectURL(file);
      setPreview(previewURL);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const token =
        localStorage.getItem("sellerToken") || localStorage.getItem("token");
      if (!token) {
        setMessage("❌ No token found. Please login first.");
        setLoading(false);
        return;
      }

      const payload = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        images: typeof formData.images === "string"
          ? formData.images
              .split(",")
              .map((url) => url.trim())
              .filter((url) => url)
          : [formData.images],
      };

      const res = await axios.post(
        "http://localhost:5000/api/seller/listings",
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("✅ Listing Added:", res.data);
      setMessage("✅ Listing added successfully!");
      setTimeout(() => navigate("/listings"), 1500);
    } catch (err) {
      console.error("❌ Error:", err);
      setMessage("❌ Failed to add listing.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center">
      <div className="bg-white shadow-lg rounded-xl w-[95%] md:w-[90%] lg:w-[85%] xl:w-[75%] p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-800 mb-5 text-center">
          ➕ Add Single Listing
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {[
            { name: "title", label: "Title" },
            { name: "sku", label: "SKU" },
            { name: "price", label: "Price ($)" },
            { name: "category", label: "Category" },
            { name: "brand", label: "Brand" },
            { name: "description", label: "Description" },
            { name: "stock", label: "Stock" },
          ].map((field) => (
            <div key={field.name} className="flex flex-col">
              <label className="text-sm text-gray-600 mb-1">{field.label}</label>
              <input
                type="text"
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>
          ))}

          {/* ✅ File Upload Field */}
          <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">Upload Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="border border-gray-300 rounded-md px-3 py-1.5 text-sm cursor-pointer file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-sm file:bg-blue-600 file:text-white hover:file:bg-blue-700 transition-all"
            />

            {/* ✅ Small preview (optional) */}
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-2 h-16 w-16 object-cover rounded-md border border-gray-300"
              />
            )}
          </div>

          {/* ✅ Status Dropdown */}
          <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option>Ready for Activation</option>
              <option>Active</option>
              <option>Inactive</option>
              <option>Blocked</option>
            </select>
          </div>

          {/* ✅ Message */}
          {message && (
            <div className="col-span-full text-center">
              <p
                className={`text-sm font-medium ${
                  message.includes("✅") ? "text-green-600" : "text-red-600"
                }`}
              >
                {message}
              </p>
            </div>
          )}

          {/* ✅ Buttons */}
          <div className="col-span-full flex justify-between mt-4">
            <button
              type="button"
              onClick={() => navigate("/listings")}
              className="px-4 py-2 bg-gray-200 rounded-md text-gray-700 text-sm hover:bg-gray-300 transition-all"
            >
              ← Back
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-all"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSingleListing;
