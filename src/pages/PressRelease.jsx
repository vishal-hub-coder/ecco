// src/pages/PressRelease.jsx
import React, { useState } from "react";

const mockPressReleases = [
  {
    id: 1,
    title: "Amazon India signs MoU with Army Welfare Placement Organization to create career opportunities for Veterans, Military Spouses and War Widows",
    date: "7 October 2025",
    category: "Community",
  },
  {
    id: 2,
    title: "I4C and Amazon India launch a nationwide consumer awareness campaign against online frauds and scams",
    date: "14 September 2025",
    category: "Policy news and views",
  },
  {
    id: 3,
    title: "Amazon gets ready for the festive season, announces major network expansion with the launch of 12 new fulfillment centers and 6 new sort centers",
    date: "28 August 2025",
    category: "Company News",
  },
  // Add more items...
];

const categories = [
  "All",
  "Community",
  "Company News",
  "Devices",
  "Operations",
  "Policy news and views",
  "Retail",
  "Small business",
  "Sustainability",
  "Transportation",
  "Workplace",
];

const sortOptions = ["Most Recent", "Relevancy"];

const PressRelease = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Most Recent");
  const [visibleCount, setVisibleCount] = useState(5);

  // Filter and search logic
  let filteredReleases = mockPressReleases.filter(
    (item) =>
      (selectedCategory === "All" || item.category === selectedCategory) &&
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort logic
  filteredReleases = filteredReleases.sort((a, b) => {
    if (sortBy === "Most Recent") {
      return new Date(b.date) - new Date(a.date);
    }
    return 0;
  });

  const visibleReleases = filteredReleases.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center sm:text-left">
        Press Center
      </h1>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-6">
        <input
          type="text"
          placeholder="Search press releases..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-3 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1 w-full sm:w-auto"
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border p-3 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border p-3 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
        >
          {sortOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Press Release Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {visibleReleases.map((release) => (
          <div
            key={release.id}
            className="border rounded-lg p-4 sm:p-5 shadow-sm hover:shadow-lg transition-shadow bg-white"
          >
            <h2 className="text-base sm:text-lg font-semibold mb-2">
              {release.title}
            </h2>
            <p className="text-sm text-gray-500 mb-1">{release.date}</p>
            <p className="text-sm text-gray-700 mb-3">
              Category: <span className="font-medium">{release.category}</span>
            </p>
            <button className="text-blue-600 hover:underline font-medium text-sm sm:text-base">
              Read more
            </button>
          </div>
        ))}
      </div>

      {/* Load More */}
      {visibleCount < filteredReleases.length && (
        <div className="mt-6 text-center">
          <button
            onClick={handleLoadMore}
            className="px-5 py-2 sm:px-6 sm:py-3 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition text-sm sm:text-base"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default PressRelease;
