import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axiosInstance from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { HiOutlineHeart, HiOutlineShoppingCart } from "react-icons/hi";
import SEO from "../components/SEO";
// Toastify
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {FaStar} from "react-icons/fa";

// Slider
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [allProducts, setAllProducts] = useState([]);
  const [selectedColor, setSelectedColor] = useState(null);

  const [review , setReview] = useState([]);
  const [rating , setRating] = useState(0);
  const [comment , setComment] = useState("");
  const [image , setImage] = useState([]);


  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axiosInstance.get(`/products/${id}`);
      setProduct(res.data);
    };

    const fetchAllProducts = async () => {
      const res = await axiosInstance.get("/products");
      setAllProducts(res.data.filter((p) => p._id !== id));
    };

    fetchProduct();
    fetchAllProducts();
  }, [id]);



 useEffect(() => {
  const fetchReviews = async () => {
    try {
      const res = await axiosInstance.get(`/reviews/${id}`);
      setReview(res.data);
    } catch (error) {
      console.error("Error fetching reviews :", error);
    }
  };
  fetchReviews();
}, [id]);


    const handleReviewSubmit = async (e) =>{
      e.preventDefault();
      if(!user) return navigate("/login");
      const formData = new FormData();
      formData.append("rating", rating);
      formData.append("comment", comment);
      for(let i =0 ; i<image.length; i++){
        formData.append("images", image[i]);
      }
      try{

        await axiosInstance.post(`/reviews/${id}`, formData, {
          headers:{
            "Content-Type" : "multipart/form-data"

          }
        });
        toast.success("Review submited successfully");
        setRating(0);
        setComment("");
        setImage([]);
        const res = await axiosInstance.get(`/reviews/${id}`);
        setReview(res.data);

      }catch(error){
        console.error("Error submitting review :", error);
        toast.error("Failed to submit review");
      }
    }



  const addToCart = async () => {
    if (!user) return navigate("/login");
    await axiosInstance.post("/cart/add", { productId: id, quantity: qty });
    toast.success("Added to cart");
  };

  const addToWishlist = async () => {
    if (!user) return navigate("/login");
    await axiosInstance.post("/wishlist/add", { productId: id });
    toast.success("Added to wishlist");
  };

  if (!product) return <p className="p-4 text-center">Loading...</p>;

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true
  };

  // Example colors (can come from product.colors from backend)
  const colors = ["red", "blue", "green", "yellow"];

  return (
    <>
      <SEO
        title={product.name}
        description={`Buy ${product.name} at V-Mart. Great quality and fast delivery.`}
      />

      <div className="bg-gray-100 min-h-screen w-full py-6">
        <div className="w-full px-4 md:px-8">
          <div className="flex flex-col md:flex-row gap-8">
            
            {/* Product Images + Side Thumbnails */}
            <div className="md:w-1/2 flex flex-row md:flex-row gap-4">
              
              {/* Vertical Thumbnails */}
              <div className="hidden md:flex flex-col gap-4">
                {[product.image, product.image, product.image].map((img, idx) => (
                  <div
                    key={idx}
                    className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-300 hover:border-red-500 cursor-pointer shadow-sm"
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx}`}
                      className="w-full h-full object-cover rounded-full"
                      onClick={() => console.log("Switch main image to this thumbnail")}
                    />
                  </div>
                ))}
              </div>

              {/* Main Image */}
              <div className="flex-1 h-96 md:h-[400px] rounded-xl overflow-hidden shadow-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Product Details */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{product.name}</h1>
                <p className="text-gray-700 mt-3 md:mt-4">{product.description}</p>
                <p className="text-2xl md:text-3xl font-extrabold mt-4 md:mt-6 text-red-600">
                  ₹{product.price}
                </p>
              </div>

              <div className="mt-4 md:mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <input
                  type="number"
                  min="1"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="border rounded-lg p-2 w-20 text-center focus:ring-2 focus:ring-red-500 outline-none"
                />
                <button
                  onClick={addToCart}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-semibold transition"
                >
                  <HiOutlineShoppingCart className="w-5 h-5" /> Add to Cart
                </button>
                <button
                  onClick={addToWishlist}
                  className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded-lg font-semibold transition"
                >
                  <HiOutlineHeart className="w-5 h-5" /> Wishlist
                </button>
              </div>
            </div>
          </div>

          {/* Color Swatches */}
          <div className="mt-6 flex gap-4">
            {colors.map((color) => (
              <div
                key={color}
                className={`w-10 h-10 rounded-full border-2 cursor-pointer ${
                  selectedColor === color ? "border-black" : "border-gray-300"
                }`}
                style={{ backgroundColor: color }}
                onClick={() => setSelectedColor(color)}
              ></div>
            ))}
          </div>

          {/* Slider for related product images */}

 <div className="mt-10">
  <h2 className="text-3xl md:text-4xl font-extrabold text-center text-red-700 mb-6">
    TRENDING PRODUCTS
  </h2>

  <Slider {...sliderSettings}>
    {allProducts.slice(0, 6).map((p) => (
      <div key={p._id} className="px-3">
        <img
          src={p.image}
          alt={p.name}
          className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg cursor-pointer"
          // onClick={() => navigate("/cart")}
        />
      </div>
    ))}
  </Slider>
</div>








          {/* See More Products */}
          <div className="mt-6">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">See More Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
              {allProducts.slice(0, 12).map((p) => (
                <div
                  key={p._id}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden flex flex-col text-sm"
                >
                  <Link to={`/product/${p._id}`}>
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-32 md:h-40 object-cover"
                    />
                    <div className="p-2 md:p-3">
                      <p className="font-semibold text-gray-800 truncate">{p.name}</p>
                      <p className="text-red-600 font-bold text-sm md:text-base">₹{p.price}</p>
                    </div>
                  </Link>
                  <div className="flex justify-between items-center p-2 border-t mt-auto text-xs">
                    <button
                      onClick={() => {
                        if (!user) return navigate("/login");
                        axiosInstance.post("/cart/add", { productId: p._id, quantity: 1 });
                        toast.success("Added to cart");
                      }}
                      className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded flex items-center gap-1"
                    >
                      <HiOutlineShoppingCart className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => {
                        if (!user) return navigate("/login");
                        axiosInstance.post("/wishlist/add", { productId: p._id });
                        toast.success("Added to wishlist");
                      }}
                      className="bg-gray-600 hover:bg-gray-700 text-white px-2 py-1 rounded flex items-center gap-1"
                    >
                      <HiOutlineHeart className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>



                    {/* Review Section  */}
{/* ✅ Review Section (Fixed & Improved) */}
<div className="mt-12 bg-white rounded-xl shadow-md p-6">
  <h2 className="text-2xl md:text-3xl font-bold mb-4">Customer Reviews</h2>

  {/* ---- Review Form ---- */}
  <form onSubmit={handleReviewSubmit} className="mb-6">
    {/* ⭐ Rating stars */}
    <div className="flex items-center gap-2 mb-3">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          className={`cursor-pointer text-2xl transition-colors ${
            star <= rating ? "text-yellow-400" : "text-gray-300"
          }`}
          onClick={() => setRating(star)}
        />
      ))}
    </div>

    {/* ✍️ Comment input */}
    <textarea
      value={comment}
      onChange={(e) => setComment(e.target.value)}
      placeholder="Write your review..."
      className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
      rows="4"
      required
    ></textarea>

    {/* 📸 Image upload */}
    <input
      type="file"
      multiple
      accept="image/*"
      onChange={(e) => setImage(e.target.files)}
      className="mt-3"
    />

    {/* 🚀 Submit Button */}
    <button
      type="submit"
      className="mt-4 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-semibold transition"
    >
      Submit Review
    </button>
  </form>

  {/* ---- Show All Reviews ---- */}
  <div className="space-y-6">
    {review.length === 0 ? (
      <p className="text-gray-600">No reviews yet. Be the first to review!</p>
    ) : (
      review.map((rev) => (
        <div
          key={rev._id}
          className="border-b pb-4 border-gray-200 last:border-none"
        >
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-gray-800">{rev.user?.name}</h4>

            {/* ⭐ Display rating */}
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((_, i) => (
                <FaStar
                  key={i}
                  className={`${
                    i < rev.rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 💬 Comment */}
          <p className="text-gray-700 mt-2">{rev.comment}</p>

          {/* 🖼️ Images */}
          {rev.images && rev.images.length > 0 && (
            <div className="flex gap-3 mt-3 flex-wrap">
              {rev.images.map((imgUrl, idx) => (
                <img
                  key={idx}
                  src={imgUrl}
                  alt="review"
                  className="w-20 h-20 rounded-lg object-cover border"
                />
              ))}
            </div>
          )}
        </div>
      ))
    )}
  </div>
</div>




        </div>
      </div>

      {/* Toastify Container */}
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  );
};

export default Product;
