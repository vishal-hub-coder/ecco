// import axios from "axios";

// const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// const axiosInstance = axios.create({
//   baseURL: BASE_URL,
//   headers: { "Content-Type": "application/json" },
// });

// axiosInstance.interceptors.request.use((config) => {
//   const token = JSON.parse(localStorage.getItem("user"))?.token;
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });


// export default axiosInstance;
import axios from "axios";

// Base URL — env se ya localhost
const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// Axios instance create karo
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Request interceptor — har request se pehle chalega
axiosInstance.interceptors.request.use((config) => {
  // 🟢 User aur Admin dono ka token check karenge
  const userToken = JSON.parse(localStorage.getItem("user"))?.token;
  const adminToken = JSON.parse(localStorage.getItem("admin"))?.token;

  // 🟢 Admin ka token priority me (agar admin login hai)
  const token = adminToken || userToken;

  // 🟢 Agar token mil gaya to header me daal do
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Optional: Console me dekhne ke liye kiska token ja raha hai
  // console.log("🔐 Token type:", adminToken ? "Admin" : userToken ? "User" : "None");

  return config;
});

export default axiosInstance;
