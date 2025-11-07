import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product/${product._id}`)}
      className="cursor-pointer bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all transform hover:scale-105 overflow-hidden flex flex-col"
    >
      {/* Product Image */}
      <div className="relative h-60 w-full bg-gray-50 flex items-center justify-center p-4 rounded-t-2xl overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-52 object-contain transition-transform duration-300 ease-in-out transform hover:scale-110 rounded-lg"
        />
        {/* Optional: New / Sale Badge */}
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
            New
          </span>
        )}
        {product.onSale && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
            Sale
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <h2 className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 truncate">
          {product.name}
        </h2>

        {/* Rating Stars (Optional) */}
        {product.rating && (
          <div className="flex items-center mt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 sm:w-5 sm:h-5 ${
                  i < Math.round(product.rating)
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.37 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.447a1 1 0 00-1.175 0l-3.37 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.07 9.384c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.957z" />
              </svg>
            ))}
            <span className="ml-2 text-xs text-gray-500">({product.reviews || 0})</span>
          </div>
        )}

        {/* Price */}
        <div className="mt-2 flex items-center justify-between">
          <p className="text-red-600 font-bold text-md sm:text-lg">
            ₹{product.price.toFixed(2)}
          </p>

          {/* Optional: Add to Cart Button */}
          <button className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm sm:text-base hover:bg-blue-700 transition-colors">
            view
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
