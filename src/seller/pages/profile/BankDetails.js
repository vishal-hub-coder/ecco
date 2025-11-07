import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaUniversity, FaUser } from "react-icons/fa";

const BankDetails = () => {
  const [sellerData, setSellerData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [showLdcForm, setShowLdcForm] = useState(false);
  const [formData, setFormData] = useState({
    bankName: "",
    branchName: "",
    accountNumber: "",
    ifsc: "",
  });

  const [ldcData, setLdcData] = useState({
    certificateNumber: "",
    issuedDate: "",
    validTill: "",
  });

  // 🔹 Fetch seller data
  useEffect(() => {
    const fetchSellerData = async () => {
      try {
        const sellerId = localStorage.getItem("sellerId");
        const token = localStorage.getItem("sellerToken");
        if (!sellerId || !token) {
          alert("❌ Seller not logged in!");
          return;
        }

        const res = await axios.get(
          `http://localhost:5000/api/verification/${sellerId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setSellerData(res.data.data);
        const bank = res.data.data.bankDetails || {};
        setFormData({
          bankName: bank.bankName || "",
          branchName: bank.branchName || "",
          accountNumber: bank.accountNumber || "",
          ifsc: bank.ifsc || "",
        });

        // 👇 preload ldc data if exists
        setLdcData(res.data.data.ldcDetails || {});
      } catch (error) {
        console.error("❌ Error fetching seller:", error);
        alert(error.response?.data?.message || "Error loading seller data");
      } finally {
        setLoading(false);
      }
    };

    fetchSellerData();
  }, []);

  const handleInputChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLdcChange = (e) =>
    setLdcData({ ...ldcData, [e.target.name]: e.target.value });

  // 🔹 Update Bank Details
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const sellerId = localStorage.getItem("sellerId");
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/verification/${sellerId}/bank`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("✅ Bank details updated successfully!");
      setSellerData((prev) => ({ ...prev, bankDetails: formData }));
      setEditMode(false);
    } catch (error) {
      console.error("❌ Update error:", error);
      alert(error.response?.data?.message || "Failed to update bank details");
    }
  };

  // 🔹 Handle LDC Form Submit + show in UI instantly
  const handleLdcSubmit = async (e) => {
    e.preventDefault();
    try {
      const sellerId = localStorage.getItem("sellerId");
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/verification/${sellerId}/ldc`,
        ldcData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("✅ LDC details added successfully!");

      // 👇 Update UI instantly
      setSellerData((prev) => ({
        ...prev,
        ldcDetails: { ...ldcData },
      }));

      setShowLdcForm(false);
      setLdcData({ certificateNumber: "", issuedDate: "", validTill: "" });
    } catch (error) {
      console.error("❌ LDC submission error:", error);
      alert(error.response?.data?.message || "Failed to add LDC details");
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;
  if (!sellerData) return <div className="p-6">No data found.</div>;

  const bank = sellerData.bankDetails || {};
  const ldc = sellerData.ldcDetails || {};

  return (
    <div className="p-6 bg-gray-100 min-h-screen relative">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Bank Details</h2>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* ==================== LEFT CARD ==================== */}
        <div className="bg-white p-6 rounded-2xl shadow-md flex-1">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-gray-700">
              Bank Account Information
            </h3>

            {!editMode && (
              <button
                onClick={() => setEditMode(true)}
                className="text-blue-600 hover:underline text-sm font-medium"
              >
                Edit
              </button>
            )}
          </div>

          {!editMode ? (
            <>
              <p className="text-sm text-gray-500 mb-5">
                For successful verification, account name must match GSTIN name.
              </p>

              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <FaUniversity className="text-gray-700" />
                    <span className="text-gray-700 font-medium">
                      Account Number
                    </span>
                  </div>
                  <p className="text-gray-800 text-lg font-semibold">
                    {bank.accountNumber || "Not Available"}
                  </p>
                </div>

                <div>
                  <span className="text-gray-700 font-medium block mb-1">
                    IFSC Code
                  </span>
                  <p className="text-gray-800 font-semibold">
                    {bank.ifsc || "Not Available"}
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
                  <p className="font-semibold text-gray-800">
                    🏦 {bank.bankName || "Bank Name Not Available"}
                  </p>
                  <p className="text-gray-600">
                    Branch: {bank.branchName || "Not specified"}
                  </p>
                </div>

                <hr className="my-4" />

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <FaUser className="text-gray-700" />
                    <span className="text-gray-700 font-medium">
                      Account Holder's Name
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="text-gray-800 font-semibold">
                      {sellerData.supplierName || "N/A"}
                    </p>
                    <span className="bg-green-100 text-green-600 text-xs px-3 py-1 rounded-full font-medium">
                      Matches with GST
                    </span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block font-medium text-gray-700">
                  Bank Name
                </label>
                <input
                  type="text"
                  name="bankName"
                  value={formData.bankName}
                  onChange={handleInputChange}
                  className="w-full mt-1 p-2 border rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block font-medium text-gray-700">
                  Branch Name
                </label>
                <input
                  type="text"
                  name="branchName"
                  value={formData.branchName}
                  onChange={handleInputChange}
                  className="w-full mt-1 p-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block font-medium text-gray-700">
                  Account Number
                </label>
                <input
                  type="text"
                  name="accountNumber"
                  value={formData.accountNumber}
                  onChange={handleInputChange}
                  className="w-full mt-1 p-2 border rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block font-medium text-gray-700">
                  IFSC Code
                </label>
                <input
                  type="text"
                  name="ifsc"
                  value={formData.ifsc}
                  onChange={handleInputChange}
                  className="w-full mt-1 p-2 border rounded-lg"
                  required
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditMode(false)}
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Update
                </button>
              </div>
            </form>
          )}
        </div>

        {/* ==================== RIGHT CARD ==================== */}
        <div className="bg-white p-6 rounded-2xl shadow-md w-full lg:w-1/3">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Claim LDC for TDS under 194O <span className="text-red-500">*</span>
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Please provide us your LDC details
          </p>

          {/* 🔹 Add Details Button */}
          <button
            onClick={() => setShowLdcForm(!showLdcForm)}
            className="bg-blue-700 hover:bg-blue-800 text-white font-medium px-5 py-2 rounded-lg"
          >
            {showLdcForm ? "Hide Form" : "ADD DETAILS"}
          </button>

          {/* 🔹 Inline Form Below Button */}
          {showLdcForm && (
            <form onSubmit={handleLdcSubmit} className="mt-5 space-y-3 border-t pt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Certificate Number
                </label>
                <input
                  type="text"
                  name="certificateNumber"
                  value={ldcData.certificateNumber}
                  onChange={handleLdcChange}
                  required
                  className="w-full border rounded-lg p-2 mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Issued Date
                </label>
                <input
                  type="date"
                  name="issuedDate"
                  value={ldcData.issuedDate}
                  onChange={handleLdcChange}
                  className="w-full border rounded-lg p-2 mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Valid Till
                </label>
                <input
                  type="date"
                  name="validTill"
                  value={ldcData.validTill}
                  onChange={handleLdcChange}
                  className="w-full border rounded-lg p-2 mt-1"
                />
              </div>

              <div className="flex justify-end gap-3 mt-3">
                <button
                  type="button"
                  onClick={() => setShowLdcForm(false)}
                  className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg"
                >
                  Save
                </button>
              </div>
            </form>
          )}

          {/* 🔹 Show Saved LDC Details (after saving) */}
          {ldc.certificateNumber && !showLdcForm && (
            <div className="mt-5 border-t pt-4 bg-blue-50 rounded-lg p-3">
              <h4 className="text-gray-800 font-semibold mb-2">LDC Details</h4>
              <p>
                <strong>Certificate No:</strong> {ldc.certificateNumber}
              </p>
              <p>
                <strong>Issued Date:</strong>{" "}
                {ldc.issuedDate ? new Date(ldc.issuedDate).toLocaleDateString() : "N/A"}
              </p>
              <p>
                <strong>Valid Till:</strong>{" "}
                {ldc.validTill ? new Date(ldc.validTill).toLocaleDateString() : "N/A"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BankDetails;
