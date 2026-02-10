import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Login from "./components/Login";
import CustomerDashboard from "./components/CustomerDashboard";
import AdminDashboard from "./components/AdminDashboard";
import Products from "./components/Products";
import Orders from "./components/Orders";
import Customers from "./components/Customers";
import Dashboard from "./components/Dashboard";

function RequireAuth({ role, children }) {
  const location = useLocation();

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  const token = localStorage.getItem("token");

  // ✅ not logged in -> go login, and remember current page
  if (!user || !token) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }

  const userRole = String(user.role || "").toLowerCase().replace("role_", "");

  // ✅ wrong role -> back to login
  if (role && userRole !== role) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }

  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* CUSTOMER */}
        <Route
          path="/customer"
          element={
            <RequireAuth role="customer">
              <CustomerDashboard />
            </RequireAuth>
          }
        />

        {/* ADMIN + NESTED ROUTES */}
        <Route
          path="/admin"
          element={
            <RequireAuth role="admin">
              <AdminDashboard />
            </RequireAuth>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders admin={true} />} />
          <Route path="customers" element={<Customers />} />

          {/* ✅ Add New Admin opens signup mode */}
          <Route path="add-admin" element={<Login defaultMode="signup" />} />
        </Route>

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
