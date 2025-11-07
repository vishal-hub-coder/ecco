import { useEffect, useState } from "react";
import axios from "../api/axios";
import Header from "./Header";
import ProductCard from "./ProductCard";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const fetchAllProducts = async () => {
    try {
      const sellerToken = localStorage.getItem("sellerToken");

      // ✅ Fetch seller listings
      let sellerProducts = [];
      if (sellerToken) {
        const sellerRes = await axios.get(
          "http://localhost:5000/api/seller/listings",
          { headers: { Authorization: `Bearer ${sellerToken}` } }
        );
        sellerProducts = Array.isArray(sellerRes.data)
          ? sellerRes.data
          : sellerRes.data?.listings || [];

        console.log("💜 Seller Listings:", sellerProducts); // <-- LOG SELLER
      } else {
        console.log("⚠️ No seller token found");
      }

      // ✅ Fetch normal products
      const res = await axios.get("/products");
      const normalProducts = res.data || [];
      console.log("💙 Normal Products:", normalProducts); // <-- LOG NORMAL PRODUCTS

      // ✅ Merge both lists
      const combined = [
        ...normalProducts,
        ...sellerProducts.map((p) => ({
          _id: p._id,
          name: p.title,
          description: p.description,
          price: p.price,
          category: p.category,
          image: p.images?.[0] || "",
          stock: p.stock,
          seller: p.sellerId,
        })),
      ];

      console.log("💚 Combined Products:", combined); // <-- LOG MERGED DATA

      setProducts(combined);
    } catch (err) {
      console.error("❌ Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  fetchAllProducts();
}, []);


  useEffect(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter((p) =>
        p.name?.toLowerCase().includes(term)
      );
      setFilteredProducts(filtered);
    }
  }, [searchTerm, products]);

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading...</p>;

  return (
    <div>
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.length ? (
          filteredProducts.map((p) => <ProductCard key={p._id} product={p} />)
        ) : (
          <p className="p-4 text-center col-span-full">No products found</p>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
