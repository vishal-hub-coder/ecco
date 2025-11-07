import React, { useState, useEffect } from "react";
import { FaInfoCircle } from "react-icons/fa";
import axios from "axios";
import img from "../../assets/logo.png";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const InventoryHealth = () => {
  const [inventory, setInventory] = useState([]);
  const [filteredInventory, setFilteredInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [counts, setCounts] = useState({ all: 0, low: 0, out: 0 });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const token =
          localStorage.getItem("sellerToken") || localStorage.getItem("token");
        if (!token) {
          console.warn("⚠️ No token found!");
          setLoading(false);
          return;
        }

        const response = await axios.get(
          "http://localhost:5000/api/seller/listings",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        let data = [];
        if (Array.isArray(response.data)) data = response.data;
        else if (response.data?.listings) data = response.data.listings;
        else if (response.data?.data) data = response.data.data;

        const allCount = data.length;
        const lowCount = data.filter((p) => p.stock > 0 && p.stock < 10).length;
        const outCount = data.filter((p) => !p.stock || p.stock === 0).length;

        setCounts({ all: allCount, low: lowCount, out: outCount });
        setInventory(data);
        setFilteredInventory(data);
      } catch (err) {
        console.error("❌ Error fetching inventory:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchInventory();
  }, []);

  const getStatus = (stock) => {
    if (!stock || stock === 0) return "Out of Stock";
    if (stock < 10) return "Low Stock";
    return "In Stock";
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1);
    if (tab === "all") setFilteredInventory(inventory);
    else if (tab === "low")
      setFilteredInventory(inventory.filter((i) => i.stock > 0 && i.stock < 10));
    else if (tab === "out")
      setFilteredInventory(inventory.filter((i) => !i.stock || i.stock === 0));
  };

  const totalPages = Math.ceil(filteredInventory.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredInventory.slice(startIndex, endIndex);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  // ✅ Update Stock Function
  const handleStockChange = async (id, newStock) => {
    try {
      const token =
        localStorage.getItem("sellerToken") || localStorage.getItem("token");
      if (!token) return alert("Token missing!");

      await axios.put(
        `http://localhost:5000/api/seller/listings/${id}`,
        { stock: newStock },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setInventory((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, stock: newStock } : item
        )
      );

      setFilteredInventory((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, stock: newStock } : item
        )
      );
    } catch (err) {
      console.error("Stock update error:", err);
      alert("Failed to update stock!");
    }
  };

  // ✅ PDF Download Function
  const handleDownloadPDF = () => {
    if (!filteredInventory.length) {
      alert("No data to download!");
      return;
    }

    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.setTextColor(200, 0, 0);
    doc.text("SAPEEGLE Inventory Report", 14, 20);
    doc.setFontSize(11);
    doc.setTextColor(60, 60, 60);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);

    const tableColumn = ["Title", "Brand", "Stock", "Status"];
    const tableRows = [];

    filteredInventory.forEach((item) => {
      tableRows.push([
        item.title || "Untitled Product",
        item.brand || "-",
        item.stock ?? 0,
        getStatus(item.stock),
      ]);
    });

    autoTable(doc, {
      startY: 35,
      head: [tableColumn],
      body: tableRows,
      styles: { fontSize: 10, cellPadding: 4, valign: "middle", halign: "center" },
      headStyles: { fillColor: [66, 133, 244], textColor: [255, 255, 255] },
    });

    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(10);
    doc.setTextColor(120, 120, 120);
    doc.text("© sapeegle | Confidential Inventory Data", 14, finalY);

    doc.save("Inventory_Report.pdf");
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen text-gray-800">
      <div className="text-sm text-gray-500 mb-3">
        Home &gt; <span className="text-blue-600">Inventory</span>
      </div>

      <h1 className="text-2xl font-semibold mb-5">Inventory Stocks</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          {
            key: "all",
            title: "All Inventory",
            value: `${counts.all} SKUs`,
            color: "border-blue-500 bg-blue-50",
          },
          {
            key: "low",
            title: "Low Stock",
            value: `${counts.low} SKUs`,
            color: "border-yellow-500 bg-yellow-50",
          },
          {
            key: "out",
            title: "Out of Stock",
            value: `${counts.out} SKUs`,
            color: "border-red-500 bg-red-50",
          },
        ].map((item) => (
          <div
            key={item.key}
            onClick={() => handleTabClick(item.key)}
            className={`border rounded-md p-4 shadow-sm cursor-pointer transition 
            ${activeTab === item.key ? "ring-2 ring-blue-400" : ""}
            ${item.color}`}
          >
            <h3 className="font-medium">{item.title}</h3>
            <p className="text-sm text-gray-600 mt-1">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="flex items-start gap-2 bg-yellow-50 border border-yellow-200 text-yellow-700 p-3 rounded-md mb-5">
        <FaInfoCircle className="mt-1" />
        <p className="text-sm">
          Starting April 29, 2025, you can update stock quantity up to 5,000
          units per location. For listings with Minimum Order Quantity (MinOQ),
          limit is 5,000 × MinOQ per location.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <button className="border border-gray-300 rounded-md px-3 py-2 bg-white hover:bg-gray-50 text-sm">
          Bulk Stock Update ▾
        </button>
        <button
          onClick={handleDownloadPDF}
          className="bg-red-600 hover:bg-red-700 text-white rounded-md px-4 py-2 text-sm"
        >
          📄 Download PDF Report
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white border border-gray-200 rounded-md shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="text-left px-4 py-2 font-medium">Product</th>
              <th className="text-left px-4 py-2 font-medium">Brand</th>
              <th className="text-left px-4 py-2 font-medium">Stock</th>
              <th className="text-left px-4 py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : currentItems.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  No data available
                </td>
              </tr>
            ) : (
              currentItems.map((item) => (
                <tr key={item._id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2 flex items-center gap-3">
                    <img
                      src={item.images?.[0] || img}
                      alt={item.title}
                      className="w-10 h-10 object-cover rounded"
                      onError={(e) => (e.target.src = img)}
                    />
                    <span>{item.title || "Untitled Product"}</span>
                  </td>
                  <td className="px-4 py-2">{item.brand || "-"}</td>

                  {/* ✅ Fixed Increment-Decrement */}
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          handleStockChange(
                            item._id,
                            Math.max((item.stock || 0) - 1, 0)
                          )
                        }
                        className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded"
                      >
                        −
                      </button>
                      <span>{item.stock ?? 0}</span>
                      <button
                        onClick={() =>
                          handleStockChange(item._id, (item.stock || 0) + 1)
                        }
                        className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded"
                      >
                        +
                      </button>
                    </div>
                  </td>

                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 text-xs rounded ${
                        getStatus(item.stock) === "Low Stock"
                          ? "bg-yellow-100 text-yellow-700"
                          : getStatus(item.stock) === "Out of Stock"
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {getStatus(item.stock)}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-between items-center px-4 py-3 text-xs text-gray-600 border-t bg-gray-50">
          <div>
            Showing {startIndex + 1}–
            {Math.min(endIndex, filteredInventory.length)} of{" "}
            {filteredInventory.length} items
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className={`px-3 py-1 rounded-md border text-sm ${
                currentPage === 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white hover:bg-gray-100"
              }`}
            >
              Prev
            </button>
            <span>
              Page {currentPage} of {totalPages || 1}
            </span>
            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className={`px-3 py-1 rounded-md border text-sm ${
                currentPage === totalPages
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white hover:bg-gray-100"
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryHealth;
