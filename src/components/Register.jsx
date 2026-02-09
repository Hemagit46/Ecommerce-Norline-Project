import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
// FIX: Import the backend registration function from your services folder
import { registerUser } from "../services/storage"; 

export default function Register() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [phonenumber, setPhonenumber] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!name || !username || !password || !phonenumber || !email) {
      setMessage("All fields are required");
      return;
    }

    try {
      // Prepare data object to match your Java Backend expectations
      const newUser = {
        name,
        username,
        password,
        phone: phonenumber, // Maps phonenumber state to database 'phone' column
        email,
        role: "customer"
      };

      // Call the API instead of saving to local browser storage
      await registerUser(newUser);
      
      setMessage("Account created successfully! Redirecting to login...");
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      setMessage("Username or Email already exists in the database");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Create an account</h2>
        <input placeholder="Enter your name" className="w-full p-2 mb-3 border rounded" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Username" className="w-full p-2 mb-3 border rounded" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" className="w-full p-2 mb-3 border rounded" value={password} onChange={(e) => setPassword(e.target.value)} />
        <input placeholder="Phone number" className="w-full p-2 mb-3 border rounded" value={phonenumber} onChange={(e) => setPhonenumber(e.target.value)} />
        <input type="email" placeholder="Email" className="w-full p-2 mb-4 border rounded" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button onClick={handleRegister} className="w-full bg-green-600 text-white py-2 rounded">Register</button>
        {message && <p className={`text-center mt-3 ${message.includes("successfully") ? "text-green-600" : "text-red-500"}`}>{message}</p>}
        <p className="text-center mt-4 text-sm">Already have an account? <Link to="/" className="text-blue-600 ml-1">Login</Link></p>
      </div>
    </div>
  );
}