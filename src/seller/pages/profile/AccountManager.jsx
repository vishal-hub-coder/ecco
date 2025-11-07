import React, { useEffect, useState } from "react";
import axios from "axios";
import { User, Phone, Mail } from "lucide-react";

const AccountManager = () => {
  const [sellerData, setSellerData] = useState(null);
  const [loading, setLoading] = useState(true);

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
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setSellerData(res.data.data);
      } catch (error) {
        console.error("❌ Error fetching seller data:", error);
        alert(error.response?.data?.message || "Failed to load manager info");
      } finally {
        setLoading(false);
      }
    };

    fetchSellerData();
  }, []);

  if (loading) return <div className="p-6 text-center">Loading...</div>;
  if (!sellerData) return <div className="p-6 text-center">No data found.</div>;

  return (
    <div className="p-6 bg-gradient-to-br from-gray-100 via-white to-gray-50 min-h-screen flex items-center justify-center">
      <div className="bg-white border border-gray-200 p-8 rounded-2xl shadow-lg w-full md:w-2/3 lg:w-1/2 space-y-6 transition-all duration-300 hover:shadow-xl">
        {/* Header */}
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">
          Account Manager Details
        </h2>

        {/* Name */}
        <div className="flex items-center space-x-4 border-b pb-3">
          <User className="text-blue-500 w-6 h-6" />
          <div>
            <h3 className="text-gray-600 text-sm font-medium">Name</h3>
            <p className="text-gray-900 text-lg font-semibold mt-1">
              {sellerData.supplierName || "N/A"}
            </p>
          </div>
        </div>

        {/* Contact No */}
        <div className="flex items-center space-x-4 border-b pb-3">
          <Phone className="text-green-500 w-6 h-6" />
          <div>
            <h3 className="text-gray-600 text-sm font-medium">Contact No.</h3>
            <p className="text-gray-900 text-lg font-semibold mt-1">
              +91 {sellerData.contactNumber || "N/A"}
            </p>
          </div>
        </div>

        {/* Email Id */}
        <div className="flex items-center space-x-4 border-b pb-3">
          <Mail className="text-red-500 w-6 h-6" />
          <div>
            <h3 className="text-gray-600 text-sm font-medium">Email Id</h3>
            <p className="text-gray-900 text-lg font-semibold mt-1">
              {sellerData.email || "N/A"}
            </p>
          </div>
        </div>

        {/* Info Note */}
        <p className="text-sm text-gray-500 italic text-center pt-4">
          *Contact number is for business discussions between 10am and 7pm only.
        </p>
      </div>
    </div>
  );
};

export default AccountManager;
