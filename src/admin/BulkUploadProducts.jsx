import { useState } from "react";
import axiosInstance from "../api/axios";
import { jsPDF } from "jspdf";

const BulkUploadProducts = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return setMessage("⚠️ Please select a CSV file.");

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setMessage("");

    try {
      const response = await axiosInstance.post("/products/bulk-upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(response.data.message || "✅ Products uploaded successfully!");
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "❌ Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ PDF Download Function
  const downloadPDFFormat = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("SAP Agleerp Pvt Ltd", 105, 20, { align: "center" });

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("Bulk Product Upload Format", 105, 30, { align: "center" });

    const headers = [["Name", "Description", "Price", "Category", "Stock", "Image"]];
    const content = [];

    if (typeof doc.autoTable === "function") {
      doc.autoTable({
        head: headers,
        body: content,
        startY: 40,
        styles: { fontSize: 10 },
      });
    } else {
      doc.text("Name, Description, Price, Category, Stock, Image", 14, 40);
    }

    doc.save("product_bulk_upload_format.pdf");
  };

  return (
    <div className="relative p-8 rounded-2xl shadow-2xl overflow-hidden mb-8 bg-gradient-to-br from-gray-900/60 via-gray-800/60 to-gray-900/60 backdrop-blur-xl border border-gray-700/30 text-white">
      {/* Gradient Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent rounded-2xl pointer-events-none"></div>

      <h2 className="text-3xl font-bold mb-6 text-yellow-400 tracking-wide">
        Bulk Upload Products
      </h2>

      <form onSubmit={handleUpload} className="space-y-6 relative z-10">
        <div className="flex flex-col gap-4">
          <label className="font-semibold text-gray-200">Select CSV File</label>
          <input
            type="file"
            accept=".csv"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full p-3 bg-gray-900/40 text-white rounded-xl border border-gray-700 focus:ring-2 focus:ring-yellow-400 outline-none file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-yellow-400 file:text-black hover:file:bg-yellow-500"
          />
        </div>

        <div className="flex flex-wrap gap-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-yellow-400 text-black font-bold rounded-xl shadow-md hover:bg-yellow-500 transition-all duration-300 disabled:opacity-60"
          >
            {loading ? "Uploading..." : "Upload"}
          </button>

          <button
            type="button"
            onClick={downloadPDFFormat}
            className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold rounded-xl shadow-md hover:from-yellow-400 hover:to-yellow-600 transition-all duration-300"
          >
            Download PDF Format
          </button>
        </div>
      </form>

      {message && (
        <p
          className={`mt-6 text-lg font-medium ${
            message.includes("✅")
              ? "text-green-400"
              : message.includes("⚠️")
              ? "text-yellow-400"
              : "text-red-400"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default BulkUploadProducts;
