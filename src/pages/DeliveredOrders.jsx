import { useNavigate } from "react-router-dom";

export default function DeliveredOrders() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <button onClick={() => navigate("/account")} className="mb-6 text-gray-400 hover:text-white">
        ← Back to Account
      </button>

      <h1 className="text-3xl font-bold mb-8">Delivered Orders</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-zinc-900 rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
            alt="Luxury Hoodie"
            className="h-80 w-full object-cover grayscale"
          />
          <div className="p-4">
            <h2 className="font-semibold text-lg">Oversized Hoodie</h2>
            <p className="text-gray-400">₹3,499</p>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
            alt="Denim"
            className="h-80 w-full object-cover grayscale"
          />
          <div className="p-4">
            <h2 className="font-semibold text-lg">Premium Black Denim</h2>
            <p className="text-gray-400">₹3,999</p>
          </div>
        </div>
      </div>
    </div>
  );
}
