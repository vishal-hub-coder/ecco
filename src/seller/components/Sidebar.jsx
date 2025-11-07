import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  List,
  Box,
  ShoppingBag,
  CreditCard,
  MoreHorizontal,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import logo from "../assets/logo.png"

const Sidebar = () => {
  const location = useLocation();

  // State for toggling all menu groups
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  // Helper function for active styles
  const isActive = (path) =>
    location.pathname === path
      ? "bg-blue-100 text-blue-700 font-medium border-l-4 border-blue-600"
      : "hover:bg-blue-50";

  return (
    <div className="w-64 h-screen bg-white border-r shadow-sm flex flex-col">
      {/* Logo */}
      <div className="flex items-center justify-start gap-2 px-5 py-4 border-b">
        <img
          src={logo}
          alt="v-mart"
          className="h-8"
        />
        <span className="font-semibold text-blue-800 text-sm">Seller Hub</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 text-gray-700 overflow-y-auto">
        <ul className="space-y-2">

          {/* 🏠 Home */}
          <li>
            <Link
              to="/seller/home"
              className={`flex items-center gap-3 p-2 rounded-lg transition-all ${isActive(
                "/home-page"
              )}`}
            >
              <Home size={20} /> Dashboard
            </Link>
          </li>

          {/* 📦 Listings */}
          <li>
            <div
              onClick={() => toggleMenu("listings")}
              className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all ${
                openMenu === "listings" ? "bg-blue-100 text-blue-700" : "hover:bg-blue-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <List size={20} /> Listings
              </div>
              {openMenu === "listings" ? <ChevronDown /> : <ChevronRight />}
            </div>

            <div
              className={`ml-10 mt-1 overflow-hidden transition-all duration-300 ${
                openMenu === "listings" ? "max-h-40" : "max-h-0"
              }`}
            >
              <ul className="space-y-1 text-sm text-gray-700">
                <li><Link to="/seller/listings" className="block px-2 py-1 rounded hover:bg-blue-50">My Listing</Link></li>
                <li><Link to="/seller/add-new-listing" className="block px-2 py-1 rounded hover:bg-blue-50">Add New Listing</Link></li>
                <li><Link to="/seller/track-approval" className="block px-2 py-1 rounded hover:bg-blue-50">Track Approvel Request</Link></li>
                <li><Link to="/seller/audit" className="block px-2 py-1 rounded hover:bg-blue-50">My Audit</Link></li>
                {/* <li><Link to="/listings/drafts" className="block px-2 py-1 rounded hover:bg-blue-50">Selection Insights</Link></li> */}
                {/* <li><Link to="/listings/drafts" className="block px-2 py-1 rounded hover:bg-blue-50">Fashion Trends</Link></li> */}
              </ul>
            </div>
          </li>

          {/* 🧰 Inventory */}
          <li>
            <div
              onClick={() => toggleMenu("inventory")}
              className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all ${
                openMenu === "inventory" ? "bg-blue-100 text-blue-700" : "hover:bg-blue-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <Box size={20} /> Inventory
              </div>
              {openMenu === "inventory" ? <ChevronDown /> : <ChevronRight />}
            </div>

            <div
              className={`ml-10 mt-1 overflow-hidden transition-all duration-300 ${
                openMenu === "inventory" ? "max-h-40" : "max-h-0"
              }`}
            >
              <ul className="space-y-1 text-sm text-gray-700">
                <li><Link to="/seller/inventory-health" className="block px-2 py-1 rounded hover:bg-blue-50">Inventory Stock</Link></li>
                <li><Link to="/seller/inventory-warehouse" className="block px-2 py-1 rounded hover:bg-blue-50">V-Mart Warehouses Onboard</Link></li>
         
              </ul>
            </div>
          </li>

         
          <li>
            <div
              onClick={() => toggleMenu("orders")}
              className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all ${
                openMenu === "orders" ? "bg-blue-100 text-blue-700" : "hover:bg-blue-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} /> Orders
              </div>
              {openMenu === "orders" ? <ChevronDown /> : <ChevronRight />}
            </div>

            <div
              className={`ml-10 mt-1 overflow-hidden transition-all duration-300 ${
                openMenu === "orders" ? "max-h-40" : "max-h-0"
              }`}
            >
              <ul className="space-y-1 text-sm text-gray-700">
                <li><Link to="/seller/orders" className="block px-2 py-1 rounded hover:bg-blue-50">My Orders</Link></li>
                <li><Link to="/seller/returns" className="block px-2 py-1 rounded hover:bg-blue-50">Return Orders</Link></li>
                <li><Link to="/seller/cancelled-orders" className="block px-2 py-1 rounded hover:bg-blue-50">Canclled Orders</Link></li>
                {/* <li><Link to="/orders/cancelled" className="block px-2 py-1 rounded hover:bg-blue-50">Cancelled Orders</Link></li> */}
              </ul>
            </div>
          </li>

          {/* 💳 Payments */}
          <li>
            <div
              onClick={() => toggleMenu("payments")}
              className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all ${
                openMenu === "payments" ? "bg-blue-100 text-blue-700" : "hover:bg-blue-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <CreditCard size={20} /> Payments
              </div>
              {openMenu === "payments" ? <ChevronDown /> : <ChevronRight />}
            </div>

            <div
              className={`ml-10 mt-1 overflow-hidden transition-all duration-300 ${
                openMenu === "payments" ? "max-h-40" : "max-h-0"
              }`}
            >
              <ul className="space-y-1 text-sm text-gray-700">
                <li><Link to="/seller/payments-overview" className="block px-2 py-1 rounded hover:bg-blue-50">Payment Overview</Link></li>
                <li><Link to="/seller/payment-preview" className="block px-2 py-1 rounded hover:bg-blue-50">Preview Payments</Link></li>
                <li><Link to="/seller/payment-history" className="block px-2 py-1 rounded hover:bg-blue-50">Transection History</Link></li>
                {/* <li><Link to="/payments/refunds" className="block px-2 py-1 rounded hover:bg-blue-50">Refunds</Link></li> */}
              </ul>
            </div>
          </li>

          {/* ⋯ More
          <li>
            <div
              onClick={() => toggleMenu("more")}
              className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all ${
                openMenu === "more" ? "bg-blue-100 text-blue-700" : "hover:bg-blue-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <MoreHorizontal size={20} /> More
              </div>
              {openMenu === "more" ? <ChevronDown /> : <ChevronRight />}
            </div>

            <div
              className={`ml-10 mt-1 overflow-hidden transition-all duration-300 ${
                openMenu === "more" ? "max-h-40" : "max-h-0"
              }`}
            >
              <ul className="space-y-1 text-sm text-gray-700">
                <li><Link to="/more/settings" className="block px-2 py-1 rounded hover:bg-blue-50">Settings</Link></li>
                <li><Link to="/more/help" className="block px-2 py-1 rounded hover:bg-blue-50">Help Center</Link></li>
                <li><Link to="/more/reports" className="block px-2 py-1 rounded hover:bg-blue-50">Reports</Link></li>
                <li><Link to="/more/profile" className="block px-2 py-1 rounded hover:bg-blue-50">Profile</Link></li>
              </ul>
            </div>
          </li> */}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
