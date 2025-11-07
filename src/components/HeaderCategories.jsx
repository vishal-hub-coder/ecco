import { useContext } from "react";
import { CategoryContext } from "../context/CategoryContext";

const HeaderCategories = () => {
  const { setCategory } = useContext(CategoryContext);

  const categories = [
    { name: "All", value: "all" },
    { name: "Electronics", value: "electronics" },
    { name: "Fashion", value: "fashion" },
    { name: "Home", value: "home" },
    { name: "Books", value: "books" },
    { name: "Grocery", value: "grocery" },
    { name: "Sports", value: "sports" },
    { name: "Toys", value: "toys" },
    { name: "Deals", value: "deals" },
  ];

  return (
    <div className="bg-gray-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex items-center space-x-4 overflow-x-auto scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.value}
            className="py-2 px-3 hover:bg-gray-700 rounded"
            onClick={() => setCategory(cat.value)}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default HeaderCategories;
