import { useEffect, useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const PaymentSuccess = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const confirmPayment = async () => {
      try {
        const params = new URLSearchParams(location.search);
        const session_id = params.get("session_id");
        if (!session_id) throw new Error("session_id not found");

        const token = localStorage.getItem("token");

        // Call backend to confirm payment
        const { data } = await axios.post(
          "/orders/confirm",
          { sessionId: session_id },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (data.success) {
          setMessage("Payment successful! Your order is confirmed ✅");
        } else {
          setMessage(data.message || "Payment could not be confirmed ❌");
        }
      } catch (err) {
        console.error(err);
        setMessage(err.response?.data?.message || "Payment failed ❌");
      } finally {
        setLoading(false);
      }
    };

    confirmPayment();
  }, [location]);

  if (!user) return <p className="p-4">Please login first</p>;

  return (
    <div className="min-h-screen bg-gray-50">
      
      <div className="max-w-2xl mx-auto p-6 mt-20 bg-white rounded-2xl shadow-md text-center">
        {loading ? (
          <p className="text-gray-600">Processing your payment...</p>
        ) : (
          <p className="text-xl font-semibold text-gray-800">{message}</p>
        )}
        <button
          onClick={() => navigate("/")}
          className="mt-6 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
