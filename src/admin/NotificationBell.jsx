import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NotificationBell = () => {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const [animateBell, setAnimateBell] = useState(false);
  const [socketConnected, setSocketConnected] = useState(false);

  useEffect(() => {
    const socket = io("http://localhost:5000", {
      transports: ["websocket"],
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socket.on("connect", () => {
      console.log("🟢 Socket connected:", socket.id);
      setSocketConnected(true);
    });

    socket.on("disconnect", () => {
      console.warn("🔴 Socket disconnected");
      setSocketConnected(false);
    });

    // ✅ Listen for new verification requests from sellers
    socket.on("new_verification_request", (data) => {
      console.log("📩 Admin got new verification request:", data);

      // 🧠 Add new notification at top
      setNotifications((prev) => {
        const updated = [
          {
            message: `${data?.sellerName || "A Seller"} submitted documents for verification.`,
            time: new Date().toLocaleTimeString(),
          },
          ...prev,
        ];
        console.log("🔢 Updated notification count:", updated.length);
        return updated;
      });

      // 🔔 Animate bell
      setAnimateBell(true);
      setTimeout(() => setAnimateBell(false), 800);
    });

    return () => socket.disconnect();
  }, []);

  const unreadCount = notifications.length;

  // 👀 Debugging console
  console.log("🧮 Current unread count:", unreadCount);

  return (
    <div className="relative inline-block text-left">
      {/* 🔔 Bell Icon */}
      <motion.div
        animate={
          animateBell
            ? { rotate: [0, -15, 15, -10, 10, 0], scale: [1, 1.1, 1] }
            : {}
        }
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        <button
          onClick={() => setOpen(!open)}
          className="relative inline-flex items-center justify-center p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition focus:outline-none"
          title={socketConnected ? "Connected" : "Disconnected"}
        >
          <Bell size={25} className="text-yellow-400" />

          {/* ✅ Real-time Notification Count */}
          {unreadCount > 0 && (
            <span className="absolute top-0 right-0 -mt-1 -mr-1 bg-red-600 text-white text-[10px] font-bold px-[6px] py-[1px] rounded-full shadow-md border border-gray-800">
              {unreadCount}
            </span>
          )}
        </button>
      </motion.div>

      {/* 🧾 Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-80 bg-gray-800 border border-gray-700 rounded-xl shadow-xl z-50"
          >
            <div className="p-3 border-b border-gray-700 flex justify-between">
              <h4 className="text-yellow-400 font-semibold">
                Notifications ({unreadCount})
              </h4>
              {unreadCount > 0 && (
                <button
                  onClick={() => setNotifications([])}
                  className="text-xs text-gray-400 hover:text-red-400"
                >
                  Clear All
                </button>
              )}
            </div>

            <div className="max-h-64 overflow-y-auto">
              {notifications.length === 0 ? (
                <p className="p-4 text-gray-400 text-sm text-center">
                  No new notifications
                </p>
              ) : (
                notifications.map((n, i) => (
                  <div
                    key={i}
                    className="p-3 hover:bg-gray-700 transition border-b border-gray-700"
                  >
                    <p className="text-white text-sm">{n.message}</p>
                    <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationBell;
