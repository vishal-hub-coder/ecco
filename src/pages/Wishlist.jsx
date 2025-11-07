import { useEffect, useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosInstance from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const Wishlist = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState({ products: [] });

  const fetchWishlist = async () => {
    try {
      const res = await axiosInstance.get("/wishlist");
      setWishlist(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) fetchWishlist();
  }, [user]);

  const removeFromWishlist = async (productId) => {
    await axiosInstance.post("/wishlist/remove", { productId });
    fetchWishlist();
  };

  if (!user) return <p className="p-4">Please login to see your wishlist</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">My Wishlist</h1>
      {wishlist.products.length === 0 ? (
        <p>Your wishlist is empty</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {wishlist.products.map((p) => (
            <div key={p._id} className="border p-4 rounded shadow hover:shadow-lg">
              <img
                src={p.image}
                alt={p.name}
                className="h-40 w-full object-cover mb-2 rounded"
              />
              <h2 className="font-bold">{p.name}</h2>
              <p>₹{p.price}</p>
              <div className="mt-2 flex gap-2">
                <Link
                  to={`/product/${p._id}`}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  View
                </Link>
                <button
                  onClick={() => removeFromWishlist(p._id)}
                  className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
