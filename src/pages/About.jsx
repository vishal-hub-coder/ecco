import React, { useEffect, useState, useContext } from "react";
import aboutImg from "../assets/herosection3.jpeg";
import { Link } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

const About = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data.slice(0, 3)); 
      } catch (err) {
        console.error(err);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-red-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">About V-Mart</h1>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto">
            V-Mart is your one-stop online store for everything you need — from
            electronics, fashion, home essentials, books, groceries, sports,
            toys, and more. Quality products at unbeatable prices!
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-700 mb-4">
            Founded in 2020, V-Mart has grown to become a trusted name in online
            shopping. We focus on customer satisfaction, high-quality products,
            and seamless online shopping experience.
          </p>
          <p className="text-gray-700">
            Our mission is to bring the best products to your doorstep, ensuring
            quality, affordability, and convenience every time you shop with us.
          </p>
        </div>
        <div>
          <img
            src={aboutImg}
            alt="About V-Mart"
            className="rounded-lg shadow-lg w-full"
          />
        </div>
      </section>

      {/* Products Showcase */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Top Products</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore some of the best-selling products handpicked for quality and
            customer satisfaction.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.length > 0 ? (
            products.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transform transition duration-300 flex flex-col"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm">{product.description}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-red-600 font-bold">${product.price}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={() => addToWishlist(product)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Wishlist
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-3 text-center text-gray-500">
              Loading products...
            </p>
          )}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-4">
            To provide the best online shopping experience with quality products
            and exceptional service, making shopping effortless and enjoyable.
          </p>

          <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
          <p className="text-gray-700">
            To become the most trusted and loved online marketplace in India,
            known for reliability, variety, and customer-centric approach.
          </p>
        </div>
        <div>
          <img
            src={aboutImg}
            alt="Mission & Vision"
            className="rounded-lg shadow-lg w-full"
          />
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-red-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Join the V-Mart Experience</h2>
        <p className="mb-6">
          Sign up today and discover thousands of products delivered right to
          your door!
        </p>
        <Link
          to="/contact"
          className="bg-white text-red-600 font-bold px-6 py-3 rounded-full hover:bg-gray-100 transition"
        >
          Get Started
        </Link>
      </section>
    </div>
  );
};

export default About;
