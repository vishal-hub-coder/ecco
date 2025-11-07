import { useState, useEffect } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

// Images import
import slide1 from "../assets/herosection.jpeg";
import slide2 from "../assets/herosection1.jpeg";
import slide3 from "../assets/herosection2.jpeg";
import slide4 from "../assets/herosection3.jpeg";
import slide5 from "../assets/herosection4.jpeg";

const HeroSection = ({ overlayProducts }) => {
  const images = [slide1, slide2, slide3, slide4, slide5];
  const [current, setCurrent] = useState(0);
  const length = images.length;

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [length]);

  const prevSlide = () => setCurrent(current === 0 ? length - 1 : current - 1);
  const nextSlide = () => setCurrent(current === length - 1 ? 0 : current + 1);

  if (!Array.isArray(images) || images.length === 0) return null;

  return (
    <div className="relative w-full h-64 sm:h-96 md:h-[500px] overflow-hidden">

      {/* Slider Images */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-20" : "opacity-0 z-0"
          }`}
        >
          <img
            src={img}
            alt={`Slide ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-gray-700 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition z-30"
      >
        <HiChevronLeft className="w-6 h-6" />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-gray-700 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition z-30"
      >
        <HiChevronRight className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 w-full flex justify-center space-x-2 z-30">
        {images.map((_, idx) => (
          <span
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-colors duration-500 ${
              idx === current ? "bg-yellow-400" : "bg-gray-300"
            }`}
          />
        ))}
      </div>

      {/* Overlay Products */}
      {overlayProducts && overlayProducts.length > 0 && (
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center z-40 pointer-events-none">
          <div className="flex space-x-4 overflow-x-auto scrollbar-hide px-4">
            {overlayProducts.map((product, idx) => (
              <div
                key={idx}
                className="bg-white bg-opacity-90 text-black rounded shadow-md p-2 w-40 flex-shrink-0 hover:shadow-lg transition pointer-events-auto"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-24 w-full object-cover mb-2 rounded"
                />
                <p className="text-sm font-semibold">{product.name}</p>
                <p className="text-red-600 font-bold">${product.price}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSection;
