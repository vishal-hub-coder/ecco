import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FcApprove,
  FcBusinessman,
  FcHome,
  FcMoneyTransfer,
  FcContacts,
  FcApproval,
} from "react-icons/fc";

const Account = () => {
  const [sellerData, setSellerData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    businessName: "",
    businessType: "",
    gstNumber: "",
    panNumber: "",
    address: "",
  });

  useEffect(() => {
    const fetchSellerData = async () => {
      try {
        const sellerId = localStorage.getItem("sellerId");
        // const token = localStorage.getItem("token");
        const token = localStorage.getItem("sellerToken");


        if (!sellerId || !token) {
          alert(" Seller not logged in!");
          return;
        }

        const res = await axios.get(
          `http://localhost:5000/api/verification/${sellerId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setSellerData(res.data.data);
        setFormData({
          businessName: res.data.data.businessName || "",
          businessType: res.data.data.businessType || "",
          gstNumber: res.data.data.gstNumber || "",
          panNumber: res.data.data.panNumber || "",
          address: res.data.data.address || "",
        });
      } catch (error) {
        console.error(" Error fetching seller:", error);
        alert(error.response?.data?.message || "Error loading seller data");
      } finally {
        setLoading(false);
      }
    };

    fetchSellerData();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const sellerId = localStorage.getItem("sellerId");
      const token = localStorage.getItem("token");

      const res = await axios.put(
        `http://localhost:5000/api/verification/${sellerId}/update`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(" Details updated successfully!");
      setSellerData(res.data.data);
      setEditMode(false);
    } catch (error) {
      console.error(" Update error:", error);
      alert(error.response?.data?.message || "Failed to update details");
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;
  if (!sellerData) return <div className="p-6">No data found.</div>;

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 via-white to-blue-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 border-b-4 border-blue-500 inline-block pb-2 flex items-center gap-2">
        <FcBusinessman className="text-4xl" /> Account
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Display Information */}
        <div className="bg-gradient-to-br from-blue-100 to-blue-50 border border-blue-200 rounded-2xl shadow-md p-5 hover:shadow-lg hover:-translate-y-1 transition-all">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold text-blue-700 text-lg flex items-center gap-2">
              <FcBusinessman /> Display Information
            </h2>
            {!editMode && (
              <button
                className="text-blue-600 text-sm font-medium hover:text-blue-800"
                onClick={() => setEditMode(true)}
              >
                EDIT
              </button>
            )}
          </div>

          {!editMode ? (
            <>
              <p className="text-gray-800 flex items-center gap-2">
                <strong>Business Name:</strong>{" "}
                <span className="text-blue-700 font-medium">
                  {sellerData.businessName}
                </span>{" "}
                {sellerData.status === "approved" ? <FcApprove /> : "⏳ Pending"}
              </p>
              <p className="text-gray-700 mt-2">
                <strong>Business Type:</strong> {sellerData.businessType}
              </p>
              <p className="text-gray-700 mt-2">
                <strong>GST:</strong> {sellerData.gstNumber}
              </p>
              <p className="text-gray-700 mt-2">
                <strong>PAN:</strong> {sellerData.panNumber}
              </p>
              <p className="text-gray-700 mt-2">
                <strong>Address:</strong> {sellerData.address}
              </p>
            </>
          ) : (
            <form onSubmit={handleUpdate} className="space-y-3">
              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleInputChange}
                placeholder="Business Name"
                className="w-full p-2 border rounded-lg"
              />
              <input
                type="text"
                name="businessType"
                value={formData.businessType}
                onChange={handleInputChange}
                placeholder="Business Type"
                className="w-full p-2 border rounded-lg"
              />
              <input
                type="text"
                name="gstNumber"
                value={formData.gstNumber}
                onChange={handleInputChange}
                placeholder="GST Number"
                className="w-full p-2 border rounded-lg"
              />
              <input
                type="text"
                name="panNumber"
                value={formData.panNumber}
                onChange={handleInputChange}
                placeholder="PAN Number"
                className="w-full p-2 border rounded-lg"
              />
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Address"
                className="w-full p-2 border rounded-lg"
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setEditMode(false)}
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Update
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Pickup Address */}
        <div className="bg-gradient-to-br from-green-100 to-green-50 border border-green-200 rounded-2xl shadow-md p-5">
          <h2 className="font-semibold text-green-700 text-lg mb-3 flex items-center gap-2">
            <FcHome /> Pickup Address
          </h2>
          <p>
            <strong>Room:</strong> {sellerData.pickupAddress?.room}
          </p>
          <p>
            <strong>Street:</strong> {sellerData.pickupAddress?.street}
          </p>
          <p>
            <strong>Landmark:</strong> {sellerData.pickupAddress?.landmark}
          </p>
          <p>
            <strong>City:</strong> {sellerData.pickupAddress?.city}
          </p>
          <p>
            <strong>Pincode:</strong> {sellerData.pickupAddress?.pincode}
          </p>
          <p>
            <strong>State:</strong> {sellerData.pickupAddress?.state}
          </p>
        </div>

        {/* Bank Details */}
        <div className="bg-gradient-to-br from-yellow-100 to-yellow-50 border border-yellow-200 rounded-2xl shadow-md p-5">
          <h2 className="font-semibold text-yellow-700 text-lg mb-3 flex items-center gap-2">
            <FcMoneyTransfer /> Bank Details
          </h2>
          <p>Account: {sellerData.bankDetails?.accountNumber}</p>
          <p>IFSC: {sellerData.bankDetails?.ifsc}</p>
          <p>Bank: {sellerData.bankDetails?.bankName}</p>
          <p>Branch: {sellerData.bankDetails?.branchName}</p>
        </div>

        {/* Contact Info */}
        <div className="bg-gradient-to-br from-purple-100 to-purple-50 border border-purple-200 rounded-2xl shadow-md p-5">
          <h2 className="font-semibold text-purple-700 text-lg mb-3 flex items-center gap-2">
            <FcContacts /> Contact Info
          </h2>
          <p>
            <strong>Name:</strong> {sellerData.supplierName}
          </p>
          <p>
            <strong>Email:</strong> {sellerData.email}
          </p>
          <p>
            <strong>Phone:</strong> +91 {sellerData.contactNumber}
          </p>
        </div>

        {/* Status */}
        <div className="bg-gradient-to-br from-pink-100 to-pink-50 border border-pink-200 rounded-2xl shadow-md p-5 md:col-span-2">
          <h2 className="font-semibold text-pink-700 text-lg mb-3 flex items-center gap-2">
            <FcApproval /> Verification Status
          </h2>
          <p className="text-red-800 text-lg font-medium">
            {sellerData.isVerified
              ? " Verified"
              : "⏳ Waiting for admin approval"}
          </p>
          <p className="text-red-700 bg-yellow-300 rounded-full px-3 py-1 w-fit font-medium shadow-sm animate-pulse">
            <strong>Status:</strong> {sellerData.status}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Account;
