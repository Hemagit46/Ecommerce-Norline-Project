import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginApi, registerApi, resetPasswordApi } from "../services/api";

export default function Login({ defaultMode = "login" }) {
  const nav = useNavigate();

  // ✅ START MODE FROM PROP
  const [mode, setMode] = useState(defaultMode);

  // ✅ IF ROUTE CHANGES (ex: /admin/add-admin), UPDATE MODE
  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  const [form, setForm] = useState({
    identifier: "",
    password: "",
  });

  const [signup, setSignup] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    role: "admin",
  });

  const [forgot, setForgot] = useState({
    identifier: "",
    newPassword: "",
  });

  const [popup, setPopup] = useState({ show: false, message: "" });

  // ✅ AUTO REDIRECT (refresh fix)
  useEffect(() => {
    let user = null;
    try {
      user = JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      user = null;
    }
    const token = localStorage.getItem("token");

    if (user && token) {
      const role = String(user.role || "").toLowerCase().replace("role_", "");
      nav(role === "admin" ? "/admin" : "/customer", { replace: true });
    }
  }, [nav]);

  const showError = (err, fallback = "Server not responding") => {
    const msg =
      err?.message?.includes("Failed to fetch")
        ? "Backend not reachable / CORS blocked"
        : err?.message || fallback;

    setPopup({ show: true, message: msg });
  };

  /* ---------------- LOGIN (BACKEND) ---------------- */
  const login = async () => {
    if (!form.identifier || !form.password) {
      return setPopup({ show: true, message: "All fields are required" });
    }

    try {
      const res = await loginApi({
        username: form.identifier.trim(),
        password: form.password,
      });

      const username = res?.username || form.identifier.trim();
      const role = String(res?.role || "").toLowerCase().replace("role_", "");
      const token = res?.token || res?.accessToken || res?.jwt || "";

      if (!role) {
        return setPopup({
          show: true,
          message: "Login success but role missing from backend response.",
        });
      }

      localStorage.setItem("user", JSON.stringify({ username, role }));
      if (token) localStorage.setItem("token", token);

      nav(role === "admin" ? "/admin" : "/customer");
    } catch (err) {
      showError(err, "Login failed");
    }
  };

  /* ---------------- SIGNUP (BACKEND) ---------------- */
  const handleSignup = async () => {
    if (!signup.username || !signup.email || !signup.phone || !signup.password) {
      return setPopup({ show: true, message: "All fields are required" });
    }

    try {
      const msg = await registerApi({
        username: signup.username.trim(),
        email: signup.email.trim(),
        phone: signup.phone.trim(),
        password: signup.password,
        role: "admin",
      });

      setPopup({ show: true, message: msg || "Account created!" });
      setMode("login");
    } catch (err) {
      showError(err, "Signup failed");
    }
  };

  /* ---------------- RESET PASSWORD (BACKEND) ---------------- */
  const handleReset = async () => {
    if (!forgot.identifier || !forgot.newPassword) {
      return setPopup({ show: true, message: "All fields are required" });
    }

    try {
      const msg = await resetPasswordApi({
        identifier: forgot.identifier.trim(),
        newPassword: forgot.newPassword,
      });

      setPopup({ show: true, message: msg || "Password updated!" });
      setMode("login");
    } catch (err) {
      showError(err, "Reset failed");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* ---------- LEFT FORM AREA ---------- */}
      <div className="w-full lg:w-1/3 bg-gray-100 flex items-center justify-center px-10">
        <div className="w-full max-w-sm space-y-5">
          <h1 className="text-3xl font-bold text-black text-shadow-lg">
            NORLINE
          </h1>

          {/* ---------- LOGIN ---------- */}
          {mode === "login" && (
            <>
              <h2 className="text-xl font-semibold mt-8">Login</h2>

              <input
                placeholder="Email, Username or Phone"
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-black"
                value={form.identifier}
                onChange={(e) =>
                  setForm({ ...form, identifier: e.target.value })
                }
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-black"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />

              <div className="flex justify-between text-sm text-gray-500">
                <span
                  onClick={() => setMode("forgot")}
                  className="cursor-pointer hover:text-black"
                >
                  Forgot password?
                </span>
              </div>

              <button
                onClick={login}
                className="w-full bg-black text-white py-3 rounded-lg hover:bg-white hover:text-black border transition"
              >
                Sign in
              </button>

              <p className="text-sm text-center">
                Don't have an account?{" "}
                <span
                  onClick={() => setMode("signup")}
                  className="cursor-pointer font-medium text-black"
                >
                  create an account
                </span>
              </p>
            </>
          )}

          {/* ---------- SIGNUP ---------- */}
          {mode === "signup" && (
            <>
              <h2 className="text-xl font-semibold mt-8">
                Create a new{" "}
                <b className="text-white font-semibold border rounded bg-black px-0.5 py-0.1 ">
                  Admin
                </b>{" "}
                account
              </h2>

              <input
                placeholder="Username"
                className="w-full border rounded-lg p-3"
                value={signup.username}
                onChange={(e) =>
                  setSignup({ ...signup, username: e.target.value })
                }
              />

              <input
                placeholder="Email"
                type="email"
                className="w-full border rounded-lg p-3"
                value={signup.email}
                onChange={(e) =>
                  setSignup({ ...signup, email: e.target.value })
                }
              />

              <input
                placeholder="Phone Number"
                type="tel"
                className="w-full border rounded-lg p-3"
                maxLength={10}
                value={signup.phone}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  setSignup({ ...signup, phone: value });
                }}
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full border rounded-lg p-3"
                value={signup.password}
                onChange={(e) =>
                  setSignup({ ...signup, password: e.target.value })
                }
              />

              <button
                onClick={handleSignup}
                className="w-full bg-black text-white py-3 rounded-lg"
              >
                Create Account
              </button>

              <p
                onClick={() => setMode("login")}
                className="text-sm text-center cursor-pointer text-gray-500"
              >
                Back to login
              </p>
            </>
          )}

          {/* ---------- FORGOT ---------- */}
          {mode === "forgot" && (
            <>
              <h2 className="text-xl font-semibold mt-8">Reset Password</h2>

              <input
                placeholder="Email, Username or Phone"
                className="w-full border rounded-lg p-3"
                value={forgot.identifier}
                onChange={(e) =>
                  setForgot({ ...forgot, identifier: e.target.value })
                }
              />

              <input
                type="password"
                placeholder="New Password"
                className="w-full border rounded-lg p-3"
                value={forgot.newPassword}
                onChange={(e) =>
                  setForgot({ ...forgot, newPassword: e.target.value })
                }
              />

              <button
                onClick={handleReset}
                className="w-full bg-black text-white py-3 rounded-lg"
              >
                Update Password
              </button>

              <p
                onClick={() => setMode("login")}
                className="text-sm text-center cursor-pointer text-gray-500"
              >
                Back to login
              </p>
            </>
          )}
        </div>
      </div>

      {/* ---------- RIGHT IMAGE ---------- */}
      <div className="relative h-screen lg:w-2/3">
        <img
          src="https://wallpaperaccess.com/full/2102910.jpg"
          className="absolute inset-0 h-full w-full object-cover opacity-85"
          alt="bg"
        />
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-6xl md:text-8xl lg:text-[170px] text-white tracking-widest drop-shadow-[0_0_5px_white]">
            NORLINE
          </h1>

          <p className="text-amber-50 uppercase text-sm tracking-[4px] opacity-80 absolute top-[63%] left-1/2 -translate-x-1/2">
            A Luxury Mens Brand
          </p>
        </div>
      </div>

      {/* ---------- CENTER POPUP ALERT ---------- */}
      {popup.show && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl px-8 py-6 text-center w-80">
            <p className="text-gray-800 font-medium mb-5">{popup.message}</p>
            <button
              onClick={() => setPopup({ show: false, message: "" })}
              className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
