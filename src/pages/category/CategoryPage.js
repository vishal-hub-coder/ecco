import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom"; 
const CategoryPage = () => {
    const { categoryName } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const categoryMap = {
        electronics: [
            // 🔹 Main
            "smartphones",
            "mobile phones",
            "android phones",
            "iphones",
            "laptops",
            "gaming laptops",
            "tablets",
            "smart watches",
            "earphones",
            "headphones",
            "bluetooth speakers",
            "soundbars",
            "home theater",
            "power banks",
            "chargers",
            "USB cables",
            "keyboard",
            "mouse",
            "printers",
            "camera",
            "smart tv",
            "light bulbs",
            "LED lights",
            "projectors",
            "Brand: Apple",
            "Brand: Samsung",
            "Brand: Dell",
            "Brand: HP",
            "Brand: Lenovo",
            "Brand: Xiaomi",
            "Brand: OnePlus",
            "Brand: Sony",
            "Brand: JBL"
        ],

        fashion: [
            // 🔹 Men’s Fashion
            "men clothing",
            "tshirt",
            "shirts",
            "jeans",
            "trousers",
            "jackets",
            "shoes",
            "sneakers",
            "sandals",
            "belts",
            "wallets",
            "watches",
            "cloths",
            "cloth",
            // 🔹 Women’s Fashion
            "women clothing",
            "saree",
            "kurti",
            "tops",
            "dresses",
            "heels",
            "flats",
            "handbags",
            "jewellery",
            "makeup accessories",
            // 🔹 Kids Fashion
            "kids clothing",
            "baby wear",
            "school shoes",
            "accessories"
        ],

        home: [
            // 🔹 Home & Kitchen
            "kitchen appliances",
            "mixer",
            "toaster",
            "microwave",
            "pan",
            "plates",
            "bottles",
            "fork",
            "cookware",
            "storage boxes",
            "cleaning supplies",
            "home decor",
            "wall clock",
            "wall tv",
            "furniture",
            "sofa",
            "bed",
            "table",
            "chair",
            "curtains",
            "wall art",
            "lighting",
            "floor lamps",
            "candles",
            "plants",
            "kitchen organizers"
        ],

        beauty_health: [
            "makeup",
            "lipstick",
            "foundation",
            "face wash",
            "moisturizer",
            "hair shampoo",
            "conditioner",
            "hair oil",
            "perfume",
            "deodorant",
            "personal care",
            "razor",
            "trimmer",
            "vitamins",
            "health supplements"
        ],

        sports_fitness: [
            "gym equipment",
            "dumbbells",
            "yoga mat",
            "sports shoes",
            "track pants",
            "tshirts",
            "protein powder",
            "bicycle",
            "cricket bat",
            "football",
            "badminton",
            "sportswear"
        ],

        grocery: [
            "fruits",
            "vegetables",
            "snacks",
            "tea",
            "coffee",
            "rice",
            "flour",
            "spices",
            "milk",
            "baby products",
            "personal care",
            "cleaning products"
        ],

        books_stationery: [
            "books",
            "fiction",
            "non-fiction",
            "academic books",
            "stationery",
            "notebooks",
            "pens",
            "office supplies",
            "diaries",
            "art supplies"
        ],

        automotive: [
            "car accessories",
            "bike accessories",
            "seat covers",
            "helmets",
            "engine oil",
            "tyre inflator",
            "car cleaner",
            "GPS devices",
            "dash camera"
        ],

       toys_baby : [
  "toys",
  "educational toys",
  "learning toys",
  "baby care",
  "baby food",
  "diapers",
  "baby wipes",
  "feeding bottles",
  "sippy cups",
  "baby formula",
  "baby clothes",
  "baby shoes",
  "baby socks",
  "baby hats",
  "baby blankets",
  "baby stroller",
  "car seat",
  "baby carrier",
  "playpen",
  "crib",
  "crib mattress",
  "baby monitor",
  "baby bath tub",
  "baby shampoo",
  "baby soap",
  "baby lotion",
  "teething toys",
  "rattles",
  "soft toys",
  "plush toys",
  "blocks",
  "building sets",
  "puzzles",
  "action figures",
  "dolls",
  "toy cars",
  "train sets",
  "toy kitchen",
  "pretend play toys",
  "musical toys",
  "art & craft kits",
  "stacking toys",
  "shape sorters",
  "bath toys",
  "ride-on toys",
  "scooters",
  "baby books",
  "board books",
  "flash cards",
  "educational games",
  "baby swings",
  "rocking chairs",
  "push toys",
  "baby safety products",
  "baby gates",
  "pacifiers",
  "teething rings",
  "baby food storage",
  "feeding sets",
  "high chair",
  "bibs",
  "nap mats",
  "play mats",
  "baby backpacks",
  "toy storage boxes"
],


        jewellery_watches: [
            "gold jewellery",
            "silver jewellery",
            "diamond jewellery",
            "fashion jewellery",
            "bracelets",
            "rings",
            "smart watches",
            "analog watches",
            "digital watches"
        ],

        gifts: [
            "gifts",
            "greeting cards",
            "gift box",
            "photo frame",
            "custom mugs",
            "keychains",
            "birthday gifts",
            "anniversary gifts",
            "festival gifts"
        ],

        pets: [
            "dog food",
            "cat food",
            "pet toys",
            "grooming kits",
            "leash",
            "pet bed",
            "pet accessories"
        ],

        wall: [
            "wall decor",
            "photo frames",
            "wall art",
            "table box",
            "wall stickers",
            "paintings",
            "clocks",
            "mirror decor"
        ],

        computers_gaming: [
            "gaming pc",
            "gaming laptop",
            "gaming keyboard",
            "gaming mouse",
            "gaming headset",
            "console",
            "ps5",
            "xbox",
            "gaming chair",
            "graphics card"
        ],
    };


    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const res = await axios.get("http://localhost:5000/api/products");

                let filtered = res.data;

                if (categoryName.toLowerCase() !== "all") {
                    const keywords = categoryMap[categoryName.toLowerCase()] || [];
                    filtered = filtered.filter(
                        (p) =>
                            p.category &&
                            keywords.some((key) =>
                                p.category.toLowerCase().includes(key.toLowerCase())
                            )
                    );
                }

                setProducts(filtered);
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [categoryName]);

    const filteredProducts = products.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="max-w-7xl mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4 capitalize">{categoryName}</h1>

            <input
                type="text"
                placeholder="Search in this category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="mb-4 px-3 py-2 border rounded w-full"
            />

            {loading ? (
                <p>Loading products...</p>
            ) : filteredProducts.length === 0 ? (
                <p>No products found in {categoryName}</p>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                 {filteredProducts.map((p) => (
  <Link
    key={p._id}
    to={`/product/${p._id}`} // product detail page route
    className="border p-2 rounded shadow hover:shadow-lg transition block"
  >
    <img
      src={p.image}
      alt={p.name}
      className="w-full h-40 object-cover mb-2 rounded"
    />
    <h2 className="text-sm font-semibold">{p.name}</h2>
    <p className="text-red-600 font-bold">${p.price}</p>
  </Link>
))}
                </div>
            )}
        </div>
    );
};

export default CategoryPage;
