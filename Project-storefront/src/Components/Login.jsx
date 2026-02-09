import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthPanel() {
  const nav = useNavigate();

  const [mode, setMode] = useState("login"); 

  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [forgotForm, setForgotForm] = useState({ username: "", newPassword: "" });

  const [popup, setPopup] = useState({ show: false, message: "" });

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (!users.find((u) => u.username === "admin")) {
      users.push({ username: "admin", password: "admin123", role: "admin" });
      localStorage.setItem("users", JSON.stringify(users));
    }
  }, []);

  
  const login = () => {
    if (!loginForm.username || !loginForm.password) {
      setPopup({ show: true, message: "All fields required" });
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find(
      (u) => u.username === loginForm.username && u.password === loginForm.password
    );

    if (!foundUser) {
      setPopup({ show: true, message: "Invalid credentials" });
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(foundUser));
    nav(foundUser.role === "admin" ? "/admin" : "/customer");
  };


  const register = () => {
    if (!registerForm.username || !registerForm.password || !registerForm.confirmPassword) {
      setPopup({ show: true, message: "All fields required" });
      return;
    }
    if (registerForm.password !== registerForm.confirmPassword) {
      setPopup({ show: true, message: "Passwords do not match" });
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find((u) => u.username === registerForm.username)) {
      setPopup({ show: true, message: "Username already exists" });
      return;
    }

    const newUser = { username: registerForm.username, password: registerForm.password, role: "customer" };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    setPopup({ show: true, message: "Account created! Redirecting..." });
    nav("/customer");
  };


  const resetPassword = () => {
    if (!forgotForm.username || !forgotForm.newPassword) {
      setPopup({ show: true, message: "All fields required" });
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const index = users.findIndex((u) => u.username === forgotForm.username);

    if (index === -1) {
      setPopup({ show: true, message: "Username not found" });
      return;
    }

    users[index].password = forgotForm.newPassword;
    localStorage.setItem("users", JSON.stringify(users));
    setPopup({ show: true, message: "Password updated successfully" });
    setMode("login");
  };

  return (
    <div className="min-h-screen flex">
      {/* LEFT PANEL */}
      <div className="w-full lg:w-1/3 bg-gray-100 flex items-center justify-center px-10">
        <div className="w-full max-w-sm space-y-5">
          <h1 className="text-3xl font-bold text-black">NORLINE</h1>

          {/* LOGIN */}
          {mode === "login" && (
            <>
              <h2 className="text-xl font-semibold mt-6">Login</h2>
              <input
                placeholder="Username"
                className="w-full border rounded-lg p-3"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full border rounded-lg p-3"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              />
              <button
                onClick={login}
                className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-900"
              >
                Sign in
              </button>
              <div className="flex justify-between mt-2 text-sm">
                <button onClick={() => setMode("forgot")} className="text-blue-600 hover:underline">
                  Forgot Password?
                </button>
                <button onClick={() => setMode("register")} className="text-blue-600 hover:underline">
                  Don't have an account?
                </button>
              </div>
            </>
          )}

          {/* REGISTER */}
          {mode === "register" && (
            <>
              <h2 className="text-xl font-semibold mt-6">Create Account</h2>
              <input
                placeholder="Username"
                className="w-full border rounded-lg p-3"
                value={registerForm.username}
                onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })}
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full border rounded-lg p-3"
                value={registerForm.password}
                onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
              />
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full border rounded-lg p-3"
                value={registerForm.confirmPassword}
                onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
              />
              <button
                onClick={register}
                className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-900"
              >
                Register
              </button>
              <button onClick={() => setMode("login")} className="w-full text-blue-600 hover:underline mt-2">
                Back to Login
              </button>
            </>
          )}

          {/* FORGOT PASSWORD */}
          {mode === "forgot" && (
            <>
              <h2 className="text-xl font-semibold mt-6">Reset Password</h2>
              <input
                placeholder="Username"
                className="w-full border rounded-lg p-3"
                value={forgotForm.username}
                onChange={(e) => setForgotForm({ ...forgotForm, username: e.target.value })}
              />
              <input
                type="password"
                placeholder="New Password"
                className="w-full border rounded-lg p-3"
                value={forgotForm.newPassword}
                onChange={(e) => setForgotForm({ ...forgotForm, newPassword: e.target.value })}
              />
              <button
                onClick={resetPassword}
                className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-900"
              >
                Update Password
              </button>
              <button onClick={() => setMode("login")} className="w-full text-blue-600 hover:underline mt-2">
                Back to Login
              </button>
            </>
          )}
        </div>
      </div>

      {/* RIGHT IMAGE PANEL */}
      <div className="hidden lg:block lg:w-2/3 relative">
        <img
          src="https://wallpaperaccess.com/full/2102910.jpg"
          alt="bg"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-[160px] text-white tracking-widest font-bold drop-shadow-lg">NORLINE</h1>
          <p className="absolute top-[62%] text-white tracking-[5px] text-sm opacity-80">
            A LUXURY MENS BRAND
          </p>
        </div>
      </div>

      {/* POPUP */}
      {popup.show && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-xl px-8 py-6 text-center w-80">
            <p className="text-gray-800 mb-5">{popup.message}</p>
            <button
              onClick={() => setPopup({ show: false, message: "" })}
              className="w-full bg-black text-white py-2 rounded-lg"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
