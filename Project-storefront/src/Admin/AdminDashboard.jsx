import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Users,
  Package,
  BarChart3,
  LogOut,
  ChevronDown,
} from "lucide-react";

export default function AdminDashboard() {

  const navigate = useNavigate();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const admin = JSON.parse(localStorage.getItem("currentUser")) || {
    username: "Admin",
    role: "admin",
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-72 bg-black text-white p-6 flex flex-col">

        <h1 className="text-2xl font-bold mb-10">NORLINE Admin</h1>

        {/* NAV LINKS */}
        <nav className="flex flex-col gap-3 flex-1">

          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl ${
                isActive ? "bg-white text-black" : "hover:bg-gray-800"
              }`
            }
          >
            <BarChart3 size={18} /> Dashboard
          </NavLink>

          <NavLink
            to="/admin/products"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl ${
                isActive ? "bg-white text-black" : "hover:bg-gray-800"
              }`
            }
          >
            <Package size={18} /> Products
          </NavLink>

          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl ${
                isActive ? "bg-white text-black" : "hover:bg-gray-800"
              }`
            }
          >
            <ShoppingBag size={18} /> Orders
          </NavLink>

          <NavLink
            to="/admin/customers"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl ${
                isActive ? "bg-white text-black" : "hover:bg-gray-800"
              }`
            }
          >
            <Users size={18} /> Customers
          </NavLink>

        </nav>

        {/* PROFILE SECTION */}
        <div className="relative">

          <button
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            className="w-full flex justify-between items-center bg-gray-900 px-4 py-3 rounded-xl hover:bg-gray-800"
          >
            <div>
              <p className="font-semibold">{admin.username}</p>
              <p className="text-xs text-gray-400">{admin.role}</p>
            </div>

            <ChevronDown
              size={18}
              className={`transition ${
                showProfileDropdown ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* DROPDOWN */}
          {showProfileDropdown && (
            <div className="absolute bottom-14 left-0 w-full bg-white text-black rounded-xl overflow-hidden shadow-lg">

              {/* EDIT PROFILE */}
              <button
                onClick={() => {
                  setShowProfileDropdown(false);
                  navigate("/admin/profile");
                }}
                className="w-full px-4 py-3 hover:bg-gray-200 flex items-center gap-2"
              >
                ✏️ Edit Profile
              </button>

              {/* LOGOUT */}
              <button
                onClick={handleLogout}
                className="w-full px-4 py-3 hover:bg-red-100 text-red-600 flex items-center gap-2"
              >
                <LogOut size={16} /> Logout
              </button>

            </div>
          )}

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>

    </div>
  );
}
