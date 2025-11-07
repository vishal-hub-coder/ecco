import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom"; // 🔑 import useNavigate
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const LoginRegister = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate(); // 🔑 initialize navigate

  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [otp, setOtp] = useState("");
  const [emailForOtp, setEmailForOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // ---------------- Register ----------------
  const handleRegister = async () => {
    try {
      if (!form.name || !form.email || !form.password) {
        return alert("All fields are required!");
      }

      setLoading(true);

      const res = await axios.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
        role: "user",
      });

      alert(res.data.message);
      setEmailForOtp(form.email);
      setIsRegister(true); // Show OTP input
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- Verify OTP ----------------
  const handleVerifyOtp = async () => {
    try {
      if (!otp) return alert("Enter OTP");

      setLoading(true);

      const res = await axios.post("/auth/verify-otp", {
        email: emailForOtp,
        otp,
      });

      alert(res.data.message);
      setIsRegister(false);
      setForm({ name: "", email: emailForOtp, password: "" });
      setOtp("");
      setEmailForOtp("");

      navigate("/"); // 🔑 Navigate to home page after OTP
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- Login ----------------
  const handleLogin = async () => {
    try {
      if (!form.email || !form.password) {
        return alert("Email and password are required!");
      }

      setLoading(true);

      const res = await axios.post("/auth/login", {
        email: form.email,
        password: form.password,
      });

      login(res.data);
      alert("Login successful!");

      navigate("/"); // 🔑 Navigate to home page after login
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="p-4 max-w-md mx-auto mt-8">
        {emailForOtp && isRegister ? (
          <div className="space-y-4 border p-6 rounded shadow">
            <h2 className="text-xl font-bold">Enter OTP sent to {emailForOtp}</h2>
            <input
              type="text"
              placeholder="OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="border p-2 w-full rounded"
            />
            <button
              onClick={handleVerifyOtp}
              disabled={loading}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </div>
        ) : (
          <div className="space-y-4 border p-6 rounded shadow">
            <h2 className="text-xl font-bold">{isRegister ? "Register" : "Login"}</h2>

            {isRegister && (
              <input
                type="text"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border p-2 w-full rounded"
              />
            )}

            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="border p-2 w-full rounded"
            />

            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="border p-2 w-full rounded"
            />

            <button
              onClick={isRegister ? handleRegister : handleLogin}
              disabled={loading}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 w-full"
            >
              {loading ? (isRegister ? "Registering..." : "Logging in...") : isRegister ? "Register" : "Login"}
            </button>

            <p
              className="mt-2 text-gray-600 cursor-pointer text-center hover:underline"
              onClick={() => {
                setIsRegister(!isRegister);
                setForm({ name: "", email: "", password: "" });
                setOtp("");
                setEmailForOtp("");
              }}
            >
              {isRegister ? "Already have an account? Login" : "Don't have an account? Register"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginRegister;
