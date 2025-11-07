import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const Cart = () => {
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const navigate = useNavigate();

  // ------------------- Load Razorpay Script -------------------
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => {
        console.error("❌ Razorpay script failed to load");
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  // ------------------- Fetch Cart -------------------
  const fetchCart = async () => {
    try {
      const res = await axiosInstance.get("/cart");
      console.log("🛒 Cart fetched:", res.data);
      setCart(res.data);
    } catch (err) {
      console.error("❌ Error fetching cart:", err);
    }
  };

  useEffect(() => {
    if (user) fetchCart();
  }, [user]);

  // ------------------- Update Quantity -------------------
  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) return;
    try {
      await axiosInstance.put(`/cart/update/${itemId}`, { quantity });
      console.log(`📦 Updated quantity for item ${itemId}: ${quantity}`);
      fetchCart();
      setDiscount(0); // reset discount
      setAppliedCoupon(null);
      setCouponCode("");
    } catch (err) {
      console.error("❌ Error updating quantity:", err);
    }
  };

  // ------------------- Remove Item -------------------
  const removeItem = async (itemId) => {
    try {
      await axiosInstance.delete(`/cart/remove/${itemId}`);
      console.log(`🗑️ Removed item ${itemId}`);
      fetchCart();
      setDiscount(0); // reset discount
      setAppliedCoupon(null);
      setCouponCode("");
    } catch (err) {
      console.error("❌ Error removing item:", err);
    }
  };

  // ------------------- Apply Coupon -------------------
  const applyCoupon = async () => {
    if (!couponCode) return alert("Please enter a coupon code");
    if (appliedCoupon)
      return alert(`Coupon "${appliedCoupon}" already applied`);

    try {
      const { data } = await axiosInstance.post("/coupons/apply", {
        code: couponCode,
        totalAmount: cart.totalPrice,
      });

      if (data.discount) {
        setDiscount(data.discount);
        setAppliedCoupon(data.code);
        console.log(`✅ Coupon applied: ${data.code}, discount: ₹${data.discount}`);
        alert(`Coupon applied! Discount: ₹${data.discount}`);
      } else {
        alert(data.message || "Invalid coupon");
        setDiscount(0);
        setAppliedCoupon(null);
      }
    } catch (err) {
      console.error("❌ Error applying coupon:", err);
      alert(err.response?.data?.message || "Coupon apply failed");
      setDiscount(0);
      setAppliedCoupon(null);
    }
  };

  // ------------------- Proceed to Payment -------------------
  // ------------------- Proceed to Payment -------------------
const proceedToPayment = async () => {
  if (!cart.items.length) {
    alert("Cart is empty!");
    return;
  }

  const scriptLoaded = await loadRazorpayScript();
  if (!scriptLoaded) {
    alert("Razorpay SDK failed to load");
    return;
  }

  try {
    // Send discountAmount & couponCode to backend for verification
    const { data } = await axiosInstance.post("/orders/create", {
      discountAmount: discount,
      couponCode: appliedCoupon,
    });

    // ✅ FIX: Read correct path for Razorpay order ID
    const razorpayOrderId = data?.order?.paymentInfo?.razorpay_order_id;

    if (!razorpayOrderId) {
      alert("Razorpay order ID not received!");
      console.error("Response data:", data);
      return;
    }

    const finalTotal = cart.totalPrice - discount;

    const options = {
      key: data.key,
      amount: data.amount,
      currency: data.currency,
      name: "V-Mart",
      description: "Shopping Cart Payment",
      order_id: razorpayOrderId, // ✅ Correct order ID
      handler: async function (response) {
        try {
          const verifyRes = await axiosInstance.post("/orders/confirm", {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            discountAmount: discount,
            couponCode: appliedCoupon,
          });

          if (verifyRes.data.success) {
            alert("Payment successful! 🎉");
            fetchCart();
            setDiscount(0);
            setAppliedCoupon(null);
            setCouponCode("");
            navigate("/payment-success");
          } else {
            alert("Payment verification failed ❌");
            navigate("/payment-fail");
          }
        } catch (err) {
          console.error("❌ Payment verification error:", err);
          alert("Payment verification error ❌");
          navigate("/payment-fail");
        }
      },
      prefill: { name: user.name, email: user.email },
      theme: { color: "#F59E0B" },
    };

    console.log("🖥️ Opening Razorpay modal...");
    const razorpay = new window.Razorpay(options);
    razorpay.open();
  } catch (err) {
    console.error("❌ Payment initiation error:", err);
    alert(err.response?.data?.message || "Payment failed ❌");
  }
};


  if (!user)
    return (
      <p className="p-4 text-center text-gray-700 font-medium">
        Please login to see your cart
      </p>
    );

  const finalTotal = cart.totalPrice - discount;

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-5xl mx-auto space-y-6">
        {cart.items.length === 0 ? (
          <p className="text-center text-gray-600 text-lg font-medium">
            Your cart is empty
          </p>
        ) : (
          <>
            {/* Coupon Input */}
            <div className="bg-white p-4 rounded-2xl shadow-md flex gap-3 items-center">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="border rounded-lg p-2 flex-1 focus:ring-2 focus:ring-red-500 outline-none"
                disabled={!!appliedCoupon}
              />
              <button
                onClick={applyCoupon}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl font-semibold"
              >
                {appliedCoupon ? "Applied" : "Apply"}
              </button>
            </div>

            {/* Cart Items */}
            {cart.items.map((item) => (
              <div
                key={item._id}
                className="flex flex-col md:flex-row items-center justify-between bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-xl mb-4 md:mb-0"
                />
                <div className="flex-1 md:ml-6 text-center md:text-left">
                  <h2 className="font-semibold text-gray-800 text-lg md:text-xl">
                    {item.product.name}
                  </h2>
                  <p className="text-red-600 font-bold mt-1 text-md md:text-lg">
                    ₹{item.price}
                  </p>
                  <div className="mt-3 flex items-center justify-center md:justify-start gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(item._id, item.quantity - 1)
                      }
                      className="w-8 h-8 flex items-center justify-center border rounded-full text-lg hover:bg-gray-200 transition"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 border rounded-full">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item._id, item.quantity + 1)
                      }
                      className="w-8 h-8 flex items-center justify-center border rounded-full text-lg hover:bg-gray-200 transition"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeItem(item._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition ml-4"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Total & Payment */}
            <div className="flex flex-col md:flex-row items-center justify-between bg-white p-6 rounded-2xl shadow-md mt-6">
              <div className="text-xl md:text-2xl font-bold text-gray-800">
                <p>Total: ₹{cart.totalPrice}</p>
                {discount > 0 && (
                  <p className="text-green-600 mt-1">
                    Coupon ({appliedCoupon}): -₹{discount}
                  </p>
                )}
                <p className="mt-2 text-2xl md:text-3xl font-extrabold">
                  Payable: ₹{finalTotal}
                </p>
              </div>
              <button
                onClick={proceedToPayment}
                className="mt-4 md:mt-0 bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-3 rounded-2xl transition"
              >
                Proceed to Payment
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
