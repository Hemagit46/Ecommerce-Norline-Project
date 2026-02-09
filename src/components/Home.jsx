import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  
  // FIX: Read from "user" (the key used in Login.jsx) and parse the JSON
  const userString = localStorage.getItem("user"); 
  const user = userString ? JSON.parse(userString) : null;

  const logout = () => {
    // FIX: Clear the correct "user" key
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow w-96">
        {/* FIX: Access the name property from your database object */}
        <h2 className="text-2xl font-bold text-center mb-6">
          Welcome, {user ? user.name : "Guest"}!
        </h2>
        <button
          onClick={() => navigate("/privacy-policy")}
          className="w-full bg-blue-600 text-white py-2 rounded mb-4"
        >
          View Privacy Policy
        </button>
        <button
          onClick={logout}
          className="w-full bg-red-600 text-white py-2 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}