import { useState } from "react";
import { Link } from "react-router-dom";

const HeaderDropdown = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "About V-Mart", link: "/about" },
    { name: "Careers", link: "/career" },
    { name: "Press Releases", link: "/press-release" },
    { name: "V-Mart Science", link: "/science" },
  ];

  return (
    <div className="relative">
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between bg-white text-black px-4 py-2 rounded-lg shadow-md hover:bg-gray-100 transition-colors duration-200 text-sm sm:text-base font-medium"
      >
        Menu
        <svg
          className={`w-4 h-4 ml-2 transform transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute top-full left-0 mt-2 w-52 bg-white text-black shadow-xl rounded-lg z-50 overflow-hidden border border-gray-200">
          <ul>
            {menuItems.map((item) => (
              <li key={item.name} className="group">
                <Link
                  to={item.link}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 text-sm text-gray-800 hover:bg-red-600 hover:text-white transition-colors duration-200"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default HeaderDropdown;
