import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// import CustomerProfile from "./CustomerProfile";
// import CustomerOrders from "./CustomerOrders";

export default function CustomerDashboard() {
  const nav = useNavigate();
  const [active, setActive] = useState("profile");

  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    if (!user) nav("/");
  }, [user, nav]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Bar */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={
                user.photo ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  user.username || "User"
                )}&background=111827&color=fff&size=128`
              }
              alt="user"
              className="w-10 h-10 rounded-full border"
            />
            <div>
              <p className="font-semibold text-gray-900">{user.username}</p>
              <p className="text-xs text-gray-500 uppercase">{user.role}</p>
            </div>
          </div>

          <button
            onClick={() => {
              localStorage.removeItem("user");
              localStorage.removeItem("token");
              nav("/");
            }}
            className="px-4 py-2 rounded-lg bg-black text-white hover:bg-gray-900"
          >
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="max-w-6xl mx-auto px-6 pb-3 flex gap-3">
          <button
            onClick={() => setActive("profile")}
            className={`px-4 py-2 rounded-lg text-sm border ${
              active === "profile"
                ? "bg-black text-white border-black"
                : "bg-white text-black"
            }`}
          >
            Profile
          </button>

          <button
            onClick={() => setActive("orders")}
            className={`px-4 py-2 rounded-lg text-sm border ${
              active === "orders"
                ? "bg-black text-white border-black"
                : "bg-white text-black"
            }`}
          >
            Orders
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto p-6">
        {active === "profile" && <CustomerProfile />}
        {active === "orders" && <CustomerOrders />}
      </div>
    </div>
  );
}
