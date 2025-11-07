import { useEffect, useState } from "react";
import axios from "../api/axios";

const FloatingOffer = ({ productId }) => {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        let url = "/offers/active";
        if (productId) url += `?productId=${productId}`;
        const { data } = await axios.get(url);
        setOffers(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchOffers();
  }, [productId]);

  if (offers.length === 0) return null;

  return (
    <>
      {offers.map((offer) => (
        <OfferPopup key={offer._id} offer={offer} />
      ))}
    </>
  );
};

const OfferPopup = ({ offer }) => {
  const [timeLeft, setTimeLeft] = useState(
    Math.max(new Date(offer.expiryDate) - new Date(), 0)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      const diff = Math.max(new Date(offer.expiryDate) - new Date(), 0);
      setTimeLeft(diff);
    }, 1000);

    return () => clearInterval(timer);
  }, [offer.expiryDate]);

  const formatTime = (ms) => {
    const totalSec = Math.floor(ms / 1000);
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${h}h ${m}m ${s}s`;
  };

  if (timeLeft <= 0) return null;

  return (
    <div className="fixed bottom-5 right-5 w-80 max-w-full bg-gradient-to-r from-yellow-200 to-yellow-100 rounded-xl shadow-2xl p-5 z-50 transform transition duration-500 hover:scale-105 animate-slide-in">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold text-gray-800 truncate">{offer.title}</h3>
        <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-md">
          {offer.discountPercent}% OFF
        </span>
      </div>
      
      {/* Description */}
      <p className="text-gray-700 mb-3 line-clamp-3">{offer.description}</p>

      {/* Discount & GST */}
      <div className="flex items-center justify-between mb-3">
        <span className="font-medium text-gray-800">Discount: {offer.discountPercent}%</span>
        <span className="font-medium text-gray-800">GST: {offer.gstRate}%</span>
      </div>

      {/* Coupon Code */}
      <div className="mb-3 text-center">
        <span className="bg-green-100 text-green-700 font-semibold px-3 py-1 rounded-md shadow-sm">
          Use this coupon: <span className="text-green-800 font-bold">WELCOME10</span>
        </span>
      </div>

      {/* Expiry Timer */}
      <div className="bg-red-100 text-red-600 font-semibold text-center py-2 rounded-md shadow-inner">
        Expires in: {formatTime(timeLeft)}
      </div>
    </div>
  );
};

export default FloatingOffer;
