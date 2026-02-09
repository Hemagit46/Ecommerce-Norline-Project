import { useNavigate } from "react-router-dom";

export default function ReturnedOrders() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <button onClick={() => navigate("/account")} className="mb-6 text-gray-400 hover:text-white">
        ← Back to Account
      </button>

      <h1 className="text-3xl font-bold mb-8">Returned Orders</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-zinc-900 rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce"
            alt="Luxury Coat"
            className="h-80 w-full object-cover grayscale"
          />
          <div className="p-4">
            <h2 className="font-semibold text-lg">Long Wool Coat</h2>
            <p className="text-gray-400">₹8,999</p>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf"
            alt="Formal Shirt"
            className="h-80 w-full object-cover grayscale"
          />
          <div className="p-4">
            <h2 className="font-semibold text-lg">Luxury Formal Shirt</h2>
            <p className="text-gray-400">₹2,799</p>
          </div>
        </div>
      </div>
    </div>
  );
}
