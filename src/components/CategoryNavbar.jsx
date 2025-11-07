// src/components/CategoryNavbar.jsx
import { Link } from "react-router-dom";
import { useState } from "react";

const categories = [
  { name: "All", link: "/" },
  { name: "Electronics", link: "/category/electronics" },
  { name: "Fashion", link: "/category/fashion" },
  { name: "Home & Kitchen", link: "/category/home" },
  { name: "Beauty & Health", link: "/category/beauty_health" },
  { name: "Sports & Fitness", link: "/category/sports_fitness" },
  { name: "Grocery", link: "/category/grocery" },
  { name: "Books & Stationery", link: "/category/books_stationery" },
  { name: "Automotive", link: "/category/automotive" },
  // Remaining categories for dropdown
  { name: "Toys & Baby", link: "/category/toys_baby" },
  { name: "Jewellery & Watches", link: "/category/jewellery_watches" },
  { name: "Gifts", link: "/category/gifts" },
  { name: "Pets", link: "/category/pets" },
  { name: "Wall Decor", link: "/category/wall" },
  { name: "Computers & Gaming", link: "/category/computers_gaming" },
  { name: "Deals", link: "/deals" },
  { name: "Music Instruments", link: "/category/music" },
  { name: "Garden & Outdoor", link: "/category/garden" },
  { name: "Office Supplies", link: "/category/office" },
  { name: "Travel", link: "/category/travel" },
  { name: "Footwear", link: "/category/footwear" },
];

const CategoryNavbar = () => {
  const mainCategories = categories.slice(0, 9); // First 9
  const dropdownCategories = categories.slice(9); // Rest in More

  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="bg-red-700 text-white shadow-md relative">
      <div className="max-w-7xl mx-auto px-4 flex items-center space-x-2 sm:space-x-4 py-2  scrollbar-hide">
        {mainCategories.map((cat) => (
          <Link
            key={cat.name}
            to={cat.link}
            className="py-2 px-3 hover:bg-red-600 rounded whitespace-nowrap text-sm sm:text-base transition-colors duration-200 flex-shrink-0"
          >
            {cat.name}
          </Link>
        ))}

        {/* More Dropdown */}
        {dropdownCategories.length > 0 && (
          <div
            className="relative flex-shrink-0"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <button className="py-2 px-3 hover:bg-red-600 rounded whitespace-nowrap text-sm sm:text-base flex items-center">
              More ▼
            </button>

            {showDropdown && (
              <div className="absolute bg-white text-black rounded shadow-lg top-full right-0 w-56 z-50">
                {dropdownCategories.map((cat) => (
                  <Link
                    key={cat.name}
                    to={cat.link}
                    className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryNavbar;
