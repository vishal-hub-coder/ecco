import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom"; // 🔑 import useNavigate
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const AdminLoginRegister = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate(); // 🔑 initialize navigate

  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [otp, setOtp] = useState("");
  const [emailForOtp, setEmailForOtp] = useState("");
  const [showOtpForm, setShowOtpForm] = useState(false);
  const [tempPassword, setTempPassword] = useState("");

  const ADMIN_SECRET = "mySuperSecretKey123"; // 🔑 Default admin secret

  // ---------------- Register ----------------
  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password) {
      return alert("All fields are required!");
    }

    try {
      setLoading(true);

      const res = await axios.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
        role: "admin",
        adminSecret: ADMIN_SECRET,
      });

      alert(res.data.message);

      setEmailForOtp(form.email);
      setTempPassword(form.password);
      setShowOtpForm(true);
      setForm({ ...form, password: "" });

    } catch (err) {
      console.error(err.response?.data);
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- Verify OTP & Auto Login ----------------
  const handleVerifyOtp = async () => {
    if (!otp) return alert("Enter OTP");

    try {
      setLoading(true);

      await axios.post("/auth/verify-otp", {
        email: emailForOtp,
        otp: otp.toString(),
      });

      alert("OTP verified successfully!");

      const loginRes = await axios.post("/auth/login", {
        email: emailForOtp,
        password: tempPassword,
      });

      const user = loginRes.data;

      if (user.role !== "admin") {
        return alert("This login is only for Admins!");
      }

      localStorage.setItem("token", user.token);
      login(user);

      alert("Admin logged in successfully!");
      navigate("/admin"); // 🔑 Use navigate instead of window.location.href

    } catch (err) {
      console.error(err.response?.data);
      alert(err.response?.data?.message || "OTP verification/login failed");
    } finally {
      setLoading(false);
      resetForm();
    }
  };

  // ---------------- Login ----------------
  const handleLogin = async () => {
    if (!form.email || !form.password) return alert("Email and password are required!");

    try {
      setLoading(true);

      const res = await axios.post("/auth/login", {
        email: form.email,
        password: form.password,
      });

      const user = res.data;

      if (user.role !== "admin") {
        return alert("This login is only for Admins!");
      }

        localStorage.setItem("adminToken", user.token);
      login(user);

      alert("Admin login successful!");
      navigate("/admin"); // 🔑 navigate to admin dashboard

    } catch (err) {
      console.error(err.response?.data);
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
      resetForm();
    }
  };

  const resetForm = () => {
    setOtp("");
    setEmailForOtp("");
    setTempPassword("");
    setShowOtpForm(false);
    setForm({ name: "", email: "", password: "" });
    setIsRegister(false);
  };

  return (
    <div className="p-4 max-w-md mx-auto mt-8">
      {showOtpForm ? (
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
            {loading ? "Verifying..." : "Verify OTP & Login"}
          </button>
        </div>
      ) : (
        <div className="space-y-4 border p-6 rounded shadow">
          <h2 className="text-xl font-bold">{isRegister ? "Admin Register" : "Admin Login"}</h2>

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
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
          >
            {loading ? (isRegister ? "Registering..." : "Logging in...") : isRegister ? "Register" : "Login"}
          </button>

          <p
            className="mt-2 text-gray-600 cursor-pointer text-center hover:underline"
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "Already have an account? Login" : "Don't have an account? Register"}
          </p>
        </div>
      )}
    </div>
  );
};

export default AdminLoginRegister;
