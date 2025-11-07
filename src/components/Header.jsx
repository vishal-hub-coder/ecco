import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import logo from "../assets/ecom1.png";
import {
  HiOutlineShoppingCart,
  HiOutlineHeart,
  HiOutlineLocationMarker,
  HiOutlineSearch,
} from "react-icons/hi";
import HeaderDropdown from "./HeaderDropdown";
import CategoryNavbar from "./CategoryNavbar";
import LocationMap from "./LocationMap";

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const cartContext = useContext(CartContext);
  const wishlistContext = useContext(WishlistContext);

  const cartCount = cartContext?.cartCount || 0;
  const wishlistCount = wishlistContext?.wishlistCount || 0;

  const [mobileMenu, setMobileMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchTerm.trim() !== "" || selectedCategory !== "All") {
      navigate(`/search`, { state: { searchTerm, selectedCategory } });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-gradient-to-r from-red-600 via-red-500 to-red-400 text-white">
        {/* Top Header */}
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap md:flex-nowrap items-center justify-between gap-3">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-center flex-shrink-0">
            <img
              src={logo}
              alt="V-Mart Logo"
              className="w-16 md:w-24 h-auto mb-1 rounded-lg"
            />
            <span className="text-white text-xs italic">V-Mart</span>
          </Link>

          {/* Location */}
          <div className="hidden sm:flex items-center bg-red-700 px-2 py-1 rounded flex-shrink-0">
            <HiOutlineLocationMarker className="w-5 h-5 text-yellow-400" />
            <div className="ml-2 text-xs">
              <div>
                Delivering to <strong>New Delhi 110005</strong>
              </div>
              <div className="text-gray-100 hover:underline cursor-pointer">
                Update location
              </div>
            </div>
            <div className="absolute top-full left-0 hidden group-hover:block bg-white rounded shadow-lg w-64 h-48 z-50">
              <LocationMap />
            </div>
          </div>

          {/* Search */}
          <div className="flex flex-1 w-full sm:w-auto md:flex-1 mt-2 md:mt-0 bg-white rounded-lg  shadow-md">
            <HeaderDropdown /> {/* Ye naya dropdown */}
            <input
              type="text"
              placeholder="Search products..."
              className="flex-1 px-2 py-2 text-black outline-none text-sm sm:text-base"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button
              onClick={handleSearch}
              className="bg-yellow-400 hover:bg-yellow-500 px-3 sm:px-4 flex items-center justify-center"
            >
              <HiOutlineSearch className="w-5 h-5 text-black" />
            </button>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6 mt-2 md:mt-0">
            <div className="relative group text-xs text-white">
              <div>Hello, {user ? user.name : "Sign in"}</div>
              <span className="font-bold hover:underline cursor-pointer">
                Account & Lists
              </span>

              <div className="absolute hidden group-hover:block bg-white text-black shadow-xl rounded-lg top-full right-0 w-56 z-50 transition-all duration-200">
                <ul className="py-2">
                  {!user && (
                    <li>
                      <Link
                        to="/login"
                        className="flex items-center px-4 py-2 hover:bg-gray-100 text-sm font-medium"
                      >
                        Sign in
                      </Link>
                    </li>
                  )}
                  {user && (
                    <li>
                      <button
                        onClick={logout}
                        className="w-full flex items-center px-4 py-2 hover:bg-gray-100 text-sm font-medium"
                      >
                        Logout
                      </button>
                    </li>
                  )}

                  <li className="border-t border-gray-200 mt-1"></li>

                  <li>
                    <Link
                      to="/orders"
                      className="flex items-center px-4 py-2 hover:bg-gray-100 text-sm font-medium"
                    >
                      Your Orders
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/profile"
                      className="flex items-center px-4 py-2 hover:bg-gray-100 text-sm font-medium"
                    >
                      Your Account
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/wishlist"
                      className="flex items-center px-4 py-2 hover:bg-gray-100 text-sm font-medium"
                    >
                      Your Wishlist
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/cart"
                      className="flex items-center px-4 py-2 hover:bg-gray-100 text-sm font-medium"
                    >
                      Add to Cart
                    </Link>
                  </li>

                  <li className="border-t border-gray-200 mt-1"></li>

                  <li>
                    <Link
                      to="/contact"
                      className="flex items-center px-4 py-2 hover:bg-gray-100 text-sm font-medium"
                    >
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

       {/* Become a Seller Button  */}
<a
  href="/seller-dashboard"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded-md shadow-md transition-all duration-200 text-sm"
>
  Start Seller
</a>


            <div className="text-xs text-white">
              <div>Returns</div>
              <Link to="/orders" className="font-bold hover:underline">
                & Orders
              </Link>
            </div>

            <Link to="/cart" className="relative flex items-center">
              <HiOutlineShoppingCart className="w-7 h-7" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-black rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link to="/wishlist" className="relative flex items-center">
              <HiOutlineHeart className="w-7 h-7" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {wishlistCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center ml-2 mt-2 md:mt-0">
            <button onClick={() => setMobileMenu(!mobileMenu)}>
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenu ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Categories */}
        <CategoryNavbar />

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden bg-red-700 px-4 py-4 space-y-2 text-white text-sm">
            <Link to="/" className="block hover:text-yellow-400">
              Home
            </Link>
            <Link
              to={user ? "/profile" : "/login"}
              className="block hover:text-yellow-400"
            >
              {user ? "Account & Lists" : "Sign in"}
            </Link>
            <Link to="/orders" className="block hover:text-yellow-400">
              & Orders
            </Link>
            <Link to="/cart" className="block hover:text-yellow-400">
              Cart {cartCount > 0 && `(${cartCount})`}
            </Link>
            <Link to="/wishlist" className="block hover:text-yellow-400">
              Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
            </Link>
            <Link to="/contact" className="block hover:text-yellow-400">
              Contact Us
            </Link>

{/* Become Seller in Mobile Menu ✅ */}
<a
  href="http://localhost:3001"
  target="_blank"
  rel="noopener noreferrer"
  className="block hover:text-yellow-400 font-semibold"
>
  Start Seller
</a>

          </div>
        )}
      </header>
    </>
  );
};

export default Header;
