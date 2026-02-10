import { useState, useEffect } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Users,
  Package,
  BarChart3,
  LogOut,
  DollarSign,
  ChevronDown,
  X,
  Camera,
  UserPlus,
} from "lucide-react";

import { getUserProfileApi, updateUserProfileApi } from "../services/api";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  // ✅ UI Model (same look as your first code)
  const [adminData, setAdminData] = useState({
    name: "Admin",
    email: "admin@norline.com",
    role: "admin",
    phone: "+1 234 567 8900",
    photo:
      "https://ui-avatars.com/api/?name=Admin&background=6366f1&color=fff&size=128",
  });

  // ✅ Edit form state (from second code)
  const [editData, setEditData] = useState({
    name: "",
    email: "",
    phone: "",
    photo: "",
  });

  // ✅ Load profile from backend using username from localStorage
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user")); // { username, role } expected
    if (!user?.username) return;

    (async () => {
      try {
        const profile = await getUserProfileApi(user.username);
        const username = profile?.username || user.username || "Admin";

        const photoUrl =
          profile?.photo ||
          `https://ui-avatars.com/api/?name=${encodeURIComponent(
            username
          )}&background=6366f1&color=fff&size=128`;

        setAdminData({
          name: username,
          email: profile?.email || "admin@norline.com",
          role: profile?.role || user.role || "admin",
          phone: profile?.phone || "+1 234 567 8900",
          photo: photoUrl,
        });
      } catch (e) {
        // fallback: still show localStorage data
        setAdminData((prev) => ({
          ...prev,
          name: user.username || prev.name,
          role: user.role || prev.role,
        }));
      }
    })();
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  // ✅ Open edit modal and fill editData from adminData
  const openEditModal = () => {
    setEditData({
      name: adminData.name,
      email: adminData.email,
      phone: adminData.phone,
      photo: adminData.photo,
    });
    setShowEditModal(true);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setEditData((prev) => ({ ...prev, photo: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  // ✅ Save to backend (second code functionality)
  const saveProfile = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user?.username) return alert("No user found in localStorage");

    try {
      // backend allows: email, phone, photo (and username is path param)
      const updated = await updateUserProfileApi(user.username, {
        email: editData.email,
        phone: editData.phone,
        photo: editData.photo,
      });

      const username = updated?.username || user.username || adminData.name;

      setAdminData({
        name: username,
        email: updated?.email || "",
        role: updated?.role || adminData.role,
        phone: updated?.phone || "",
        photo:
          updated?.photo ||
          `https://ui-avatars.com/api/?name=${encodeURIComponent(
            username
          )}&background=6366f1&color=fff&size=128`,
      });

      // keep localStorage consistent
      localStorage.setItem(
        "user",
        JSON.stringify({ username: username, role: updated?.role || adminData.role })
      );

      setShowEditModal(false);
    } catch (e) {
      alert(e?.message || "Failed to update profile");
    }
  };

  return (
    <div className="min-h-screen bg-white text-white flex">
      {/* ================= SIDEBAR ================= */}
      <aside className="w-64 bg-black p-6 flex flex-col">
        <h1 className="text-2xl font-bold text-white mb-8">Norline Admin</h1>

        {/* ================= PROFILE SECTION ================= */}
        <div className="relative mb-6">
          <button
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            className="w-full flex items-center gap-3 p-3 rounded-xl bg-gray-800 hover:bg-gray-750 transition"
          >
            <img
              src={adminData.photo}
              alt={adminData.name}
              className="w-10 h-10 rounded-full object-cover"
            />

            <div className="flex-1 text-left">
              <p className="font-semibold text-sm">{adminData.name}</p>
              <p className="text-xs text-gray-400">{adminData.role}</p>
            </div>

            <ChevronDown
              size={18}
              className={`text-gray-400 transition-transform ${
                showProfileDropdown ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Profile Dropdown */}
          {showProfileDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-gray-800 rounded-xl shadow-lg border border-gray-700 z-50 overflow-hidden">
              <div className="p-4 border-b border-gray-700">
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={adminData.photo}
                    alt={adminData.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{adminData.name}</p>
                    <p className="text-xs text-gray-400">{adminData.role}</p>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div>
                    <p className="text-gray-400 text-xs">Email</p>
                    <p className="text-white">{adminData.email}</p>
                  </div>

                  <div>
                    <p className="text-gray-400 text-xs">Phone</p>
                    <p className="text-white">{adminData.phone}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  openEditModal();
                  setShowProfileDropdown(false);
                }}
                className="w-full px-4 py-3 text-left text-sm hover:bg-gray-700 transition text-indigo-400 font-medium"
              >
                Edit Profile
              </button>
            </div>
          )}
        </div>

        {/* ================= NAVIGATION ================= */}
        <nav className="flex flex-col gap-2">
          <MenuItem to="/admin" icon={<BarChart3 size={20} />} label="Dashboard" />
          <MenuItem to="/admin/products" icon={<ShoppingBag size={20} />} label="Products" />
          <MenuItem to="/admin/customers" icon={<Users size={20} />} label="Customers" />
          <MenuItem to="/admin/orders" icon={<Package size={20} />} label="Orders" />
          {/* <MenuItem to="/admin/add-admin" icon={<UserPlus size={20} />} label="Add new Admin" /> */}

        </nav>

        <button
          onClick={logout}
          className="mt-auto bg-white text-black border border-gray-300
          hover:bg-gray-900 hover:text-white hover:border-white 
          transition-all duration-200
          py-2 rounded-lg flex items-center justify-center gap-2 shadow-sm"
        >
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>

      {/* ================= EDIT PROFILE MODAL ================= */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-2xl p-6 w-full max-w-md border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Edit Profile</h2>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            {/* Photo */}
            <div className="flex flex-col items-center mb-4">
              <div className="relative">
                <img
                  src={editData.photo || adminData.photo}
                  alt={adminData.name}
                  className="w-24 h-24 rounded-full object-cover"
                />
                <label
                  htmlFor="photo-upload"
                  className="absolute bottom-0 right-0 bg-indigo-600 p-2 rounded-full cursor-pointer hover:bg-indigo-700"
                >
                  <Camera size={16} />
                </label>
                <input
                  id="photo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </div>
            </div>

            <div className="space-y-4">
              {/* Name (username) - disabled */}
              <input
                type="text"
                value={editData.name}
                disabled
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg opacity-70 cursor-not-allowed"
              />

              <input
                type="email"
                value={editData.email}
                onChange={(e) =>
                  setEditData((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg"
                placeholder="Email"
              />

              <input
                type="tel"
                value={editData.phone}
                onChange={(e) =>
                  setEditData((prev) => ({ ...prev, phone: e.target.value }))
                }
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg"
                placeholder="Phone"
              />

              <button
                onClick={saveProfile}
                className="w-full px-4 py-2 bg-indigo-600 rounded-lg"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Sidebar Menu Item ---------- */
function MenuItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2 rounded-xl transition ${
          isActive
            ? "bg-gray-800 text-white"
            : "text-gray-300 hover:bg-gray-800"
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}

