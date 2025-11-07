import { useEffect, useState, useContext } from "react";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState({});
  const [orders, setOrders] = useState([]);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    profileImage: null,
  });
  const [preview, setPreview] = useState("");

  const fetchProfile = async () => {
    const res = await axios.get("/users/profile");
    setProfile(res.data);
    setForm({ ...res.data, password: "", profileImage: null });
    setPreview(res.data.profileImage || "");
  };

  const fetchOrders = async () => {
    const res = await axios.get("/orders");
    setOrders(res.data.orders);
  };

  useEffect(() => {
    if (user) {
      fetchProfile();
      fetchOrders();
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profileImage" && files.length > 0) {
      setForm({ ...form, profileImage: files[0] });
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleUpdate = async () => {
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("address", form.address);
    if (form.password) formData.append("password", form.password);
    if (form.profileImage) formData.append("profileImage", form.profileImage);

    await axios.put("/users/profile", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    setEdit(false);
    fetchProfile();
    alert("Profile updated successfully!");
  };

  if (!user)
    return (
      <p className="p-4 text-center text-red-600">
        Please login to see your profile
      </p>
    );

  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-8 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-8 border-b pb-4 text-gray-800">
          My Profile
        </h1>

        {/* Profile Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Edit Mode */}
          {edit ? (
            <div className="space-y-4">
              <div className="flex justify-center mb-4">
                {preview && (
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-32 sm:w-40 h-32 sm:h-40 rounded-full object-cover shadow-lg border-2 border-red-500"
                  />
                )}
              </div>

              <input
                type="file"
                name="profileImage"
                accept="image/*"
                onChange={handleChange}
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
              />
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
              />
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
              />

              <div className="flex flex-col sm:flex-row gap-4 mt-2">
                <button
                  onClick={handleUpdate}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold shadow-md transition transform hover:scale-105"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setEdit(false)}
                  className="flex-1 bg-gray-400 hover:bg-gray-500 text-white py-3 rounded-xl font-semibold shadow-md transition transform hover:scale-105"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            // View Mode
            <div className="space-y-4 text-gray-700">
              {profile.profileImage && (
                <div className="flex justify-center mb-4">
                  <img
                    src={profile.profileImage}
                    alt="Profile"
                    className="w-32 sm:w-40 h-32 sm:h-40 rounded-full object-cover shadow-lg border-2 border-red-500"
                  />
                </div>
              )}
              <p className="text-lg sm:text-xl">
                <span className="font-semibold text-gray-800">Name:</span>{" "}
                {profile.name}
              </p>
              <p className="text-lg sm:text-xl">
                <span className="font-semibold text-gray-800">Email:</span>{" "}
                {profile.email}
              </p>
              <p className="text-lg sm:text-xl">
                <span className="font-semibold text-gray-800">Address:</span>{" "}
                {profile.address || "-"}
              </p>
              <button
                onClick={() => setEdit(true)}
                className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold shadow-md transition transform hover:scale-105"
              >
                Edit Profile
              </button>
            </div>
          )}
        </div>

        {/* Orders Section */}
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 border-b pb-3 text-gray-800">
          My Orders
        </h2>
        {orders.length === 0 ? (
          <p className="text-gray-500">You haven't placed any orders yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {orders.map((o) => (
              <div
                key={o._id}
                className="p-4 bg-white rounded-2xl shadow hover:shadow-xl transition transform hover:-translate-y-1 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
              >
                <div>
                  <p className="text-sm text-gray-500">Order ID</p>
                  <p className="font-medium text-gray-800 break-all">{o._id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <p
                    className={`font-medium ${
                      o.status === "Delivered"
                        ? "text-green-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {o.status}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total</p>
                  <p className="font-medium text-gray-800">${o.totalAmount}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
