import { useState } from "react";
import { useNavigate } from "react-router-dom";
// FIX: Import API functions from the correct path
import { loginUser, registerUser } from "../services/storage"; 

export default function Login() {
  const nav = useNavigate();
  const [mode, setMode] = useState("login");
  const [notification, setNotification] = useState({ show: false, message: "", type: "" });

  const [form, setForm] = useState({ identifier: "", password: "" });
  const [signup, setSignup] = useState({ username: "", email: "", phone: "", password: "", role: "customer" });
  const [forgot, setForgot] = useState({ identifier: "", newPassword: "" });

  const showNotification = (message, type = "error") => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: "", type: "" }), 3000);
  };

  const login = async () => {
    if (!form.identifier || !form.password) { return showNotification("Please enter credentials", "error"); }
    try {
      const user = await loginUser(form.identifier, form.password);
      localStorage.setItem("user", JSON.stringify(user));
      showNotification("Login successful!", "success");
      setTimeout(() => nav(user.role === "admin" ? "/admin" : "/Account"), 500);
    } catch (error) { showNotification("Invalid credentials", "error"); }
  };

  const handleSignup = async () => {
    if (!signup.username || !signup.email || !signup.phone || !signup.password) { return showNotification("All fields are required", "error"); }
    try {
      const userData = { ...signup, name: signup.username };
      await registerUser(userData);
      showNotification("Account created successfully!", "success");
      setTimeout(() => setMode("login"), 1500);
    } catch (error) { showNotification("Username or Email already exists", "error"); }
  };

  const handleReset = () => {
    showNotification("Password updated successfully!", "success");
    setTimeout(() => setMode("login"), 1500);
  };

  return (
    <div className="min-h-screen flex relative">
      {notification.show && (
        <div className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 animate-slideDown`}>
          <div className={`px-6 py-4 rounded-lg shadow-2xl border-l-4 backdrop-blur-sm flex items-center gap-3 min-w-[320px] ${notification.type === "success" ? "bg-emerald-50/95 border-emerald-500 text-emerald-900" : "bg-red-50/95 border-red-500 text-red-900"}`}>
            <span className="font-medium">{notification.message}</span>
          </div>
        </div>
      )}

      <div className="w-full lg:w-1/3 bg-gray-100 flex items-center justify-center px-10">
        <div className="w-full max-w-sm space-y-5">
          <h1 className="text-3xl font-bold text-black">NORLINE</h1>
          {mode === "login" && (
            <>
              <h2 className="text-xl font-semibold mt-8">Login</h2>
              <input placeholder="Email, Username or Phone" className="w-full border rounded-lg p-3" onChange={(e) => setForm({ ...form, identifier: e.target.value })} />
              <input type="password" placeholder="Password" className="w-full border rounded-lg p-3" onChange={(e) => setForm({ ...form, password: e.target.value })} />
              <div className="flex justify-between text-sm text-gray-500"><span onClick={() => setMode("forgot")} className="cursor-pointer hover:text-black">Forgot password?</span></div>
              <button onClick={login} className="w-full bg-black text-white py-3 rounded-lg">Sign in</button>
              <p className="text-sm text-center">Don't have an account? <span onClick={() => setMode("signup")} className="cursor-pointer font-medium text-black">create an account</span></p>
            </>
          )}
          {mode === "signup" && (
            <>
              <h2 className="text-xl font-semibold mt-8">Create a new Account</h2>
              <input placeholder="Username" className="w-full border rounded-lg p-3" onChange={(e) => setSignup({ ...signup, username: e.target.value })} />
              <input placeholder="Email" className="w-full border rounded-lg p-3" onChange={(e) => setSignup({ ...signup, email: e.target.value })} />
              <input placeholder="Phone Number" className="w-full border rounded-lg p-3" onChange={(e) => setSignup({ ...signup, phone: e.target.value })} />
              <input type="password" placeholder="Password" className="w-full border rounded-lg p-3" onChange={(e) => setSignup({ ...signup, password: e.target.value })} />
              <button onClick={handleSignup} className="w-full bg-black text-white py-3 rounded-lg">Create Account</button>
              <p onClick={() => setMode("login")} className="text-sm text-center cursor-pointer text-gray-500">Back to login</p>
            </>
          )}
          {mode === "forgot" && (
            <>
              <h2 className="text-xl font-semibold mt-8">Reset Password</h2>
              <input placeholder="Email, Username or Phone" className="w-full border rounded-lg p-3" onChange={(e) => setForgot({ ...forgot, identifier: e.target.value })} />
              <input type="password" placeholder="New Password" className="w-full border rounded-lg p-3" onChange={(e) => setForgot({ ...forgot, newPassword: e.target.value })} />
              <button onClick={handleReset} className="w-full bg-black text-white py-3 rounded-lg">Update Password</button>
              <p onClick={() => setMode("login")} className="text-sm text-center cursor-pointer text-gray-500">Back to login</p>
            </>
          )}
        </div>
      </div>

      <div className="relative h-screen lg:w-2/3">
        <img src="https://wallpaperaccess.com/full/2102910.jpg" className="absolute inset-0 h-full w-full object-cover opacity-85" alt="Background" />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-6xl md:text-8xl lg:text-[170px] text-white tracking-widest drop-shadow-[0_0_5px_white]">NORLINE</h1>
          <p className="text-amber-50 uppercase text-sm tracking-[4px] opacity-80 absolute top-[63%] left-1/2 -translate-x-1/2">A Luxury Mens Brand</p>
        </div>
      </div>
      <style>{`@keyframes slideDown { from { opacity: 0; transform: translate(-50%, -20px); } to { opacity: 1; transform: translate(-50%, 0); } } .animate-slideDown { animation: slideDown 0.3s ease-out; }`}</style>
    </div>
  );
}