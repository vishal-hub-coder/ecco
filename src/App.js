import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { ListingProvider } from "./seller/context/ListingContext";

// 🧩 Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingOffer from "./components/FloatingOffer";
import SEO from "./components/SEO";

// 🛍️ Pages (E-commerce)
import Home from "./pages/Home";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/Profile";
import LoginRegister from "./pages/LoginRegister";
import Contact from "./pages/Contact";
import PaymentSuccess from "./pages/PaymentSuccess";
import YourOrders from "./pages/YourOrders";
import ProductsPage from "./components/ProductsPage";
import SearchResults from "./components/SearchResults";
import About from "./pages/About";
import { CareerForm } from "./pages/CareerForm";
import CategoryPage from "./pages/category/CategoryPage";
import PressRelease from "./pages/PressRelease";
import AdminDashboard from "./admin/AdminDashboard";
import AdminLoginRegister from "./admin/AdminLoginRegister";
import ProtectedRoute from "./components/ProtectedRoute";

// 🧑‍💼 Seller Pages
import VerificationPage from "./seller/pages/VerificationPage";
import LoginPage from "./seller/pages/LoginPage";
import SellerHome from "./seller/pages/Home";
import SellerProfile from "./seller/pages/profile/Profile";
import DashboardLayout from "./seller/llayout/DashboardLayout";
import MyListing from "./seller/components/MyListing";
import Account from "./seller/pages/profile/Account";
import BankDetails from "./seller/pages/profile/BankDetails";
import AccountManager from "./seller/pages/profile/AccountManager";
import AddSingleListing from "./seller/components/AddSingleListing";
import AddNewListing from "./seller/components/AddNewListing";
import TrackApproverRequest from "./seller/components/TrackApproverRequest";
import Audit from "./seller/components/Audit";
import InventoryHealth from "./seller/components/Inventory/InventoryHealth";
import InventoryWarehouse from "./seller/components/Inventory/InventoryWerehouse";
import MyOrder from "./seller/components/orders/MyOrder";
import Returns from "./seller/components/orders/Returns";
import CancelledOrders from "./seller/components/orders/CaancleOrder";
import PaymentOverview from "./seller/components/payments/PaymentOverview";
import PreviewsOrders from "./seller/components/payments/PreviewsOrders";
import PaymentHistory from "./seller/components/payments/PaymentHistory";

// ✅ Wrapper for hiding header/footer dynamically
const LayoutWrapper = ({ children }) => {
  const location = useLocation();

  // ✅ Check if route includes /seller or /admin
  const hideLayout =
    location.pathname.startsWith("/seller") || location.pathname.startsWith("/admin");

  return (
    <>
      {!hideLayout && <Header />}
      {!hideLayout && <FloatingOffer />}

      {children}

      {!hideLayout && <Footer />}
    </>
  );
};

function App() {
  return (
    <HelmetProvider>
      <SEO />
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <ListingProvider>
              <Router>
                <LayoutWrapper>
                  <Routes>
                    {/* 🛍️ E-commerce Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/career" element={<CareerForm />} />
                    <Route path="/product/:id" element={<Product />} />
                    <Route path="/press-release" element={<PressRelease />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/login" element={<LoginRegister />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/orders" element={<YourOrders />} />
                    <Route path="/payment-success" element={<PaymentSuccess />} />
                    <Route path="/admin-login" element={<AdminLoginRegister />} />
                    <Route path="/products-page" element={<ProductsPage />} />
                    <Route path="/search" element={<SearchResults />} />
                    <Route path="/category/:categoryName" element={<CategoryPage />} />
                    <Route
                      path="/admin"
                      element={
                        <ProtectedRoute role="admin">
                          <AdminDashboard />
                        </ProtectedRoute>
                      }
                    />

                    {/* 🧑‍💼 Seller Routes */}
                    <Route path="/seller-dashboard" element={<VerificationPage />} />
                    <Route path="/seller-login" element={<LoginPage />} />

                    {/* Seller Dashboard Layout */}
                    <Route element={<DashboardLayout />}>
                      <Route path="/seller/home" element={<SellerHome />} />
                      <Route path="/seller/listings" element={<MyListing />} />
                      <Route path="/seller/profile" element={<SellerProfile />} />
                      <Route path="/seller/profile/account" element={<Account />} />
                      <Route path="/seller/bank-details" element={<BankDetails />} />
                      <Route path="/seller/account-manager" element={<AccountManager />} />
                      <Route path="/seller/add-listing" element={<AddSingleListing />} />
                      <Route path="/seller/add-new-listing" element={<AddNewListing />} />
                      <Route path="/seller/track-approval" element={<TrackApproverRequest />} />
                      <Route path="/seller/audit" element={<Audit />} />
                      <Route path="/seller/inventory-health" element={<InventoryHealth />} />
                      <Route path="/seller/inventory-warehouse" element={<InventoryWarehouse />} />
                      <Route path="/seller/orders" element={<MyOrder />} />
                      <Route path="/seller/returns" element={<Returns />} />
                      <Route path="/seller/cancelled-orders" element={<CancelledOrders />} />
                      <Route path="/seller/payments-overview" element={<PaymentOverview />} />
                      <Route path="/seller/payment-preview" element={<PreviewsOrders />} />
                      <Route path="/seller/payment-history" element={<PaymentHistory />} />
                    </Route>
                  </Routes>
                </LayoutWrapper>
              </Router>
            </ListingProvider>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}

export default App;
