import { useNavigate } from "react-router-dom";

export default function ProcessingOrders() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <button onClick={() => navigate("/account")} className="mb-6 text-gray-400 hover:text-white">
        ← Back to Account
      </button>

      <h1 className="text-3xl font-bold mb-8">Processing Orders</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-zinc-900 rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
            alt="Blazer"
            className="h-80 w-full object-cover grayscale"
          />
          <div className="p-4">
            <h2 className="font-semibold text-lg">Classic Black Blazer</h2>
            <p className="text-gray-400">₹6,999</p>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1516826957135-700dedea698c"
            alt="Turtleneck"
            className="h-80 w-full object-cover grayscale"
          />
          <div className="p-4">
            <h2 className="font-semibold text-lg">Black Turtleneck</h2>
            <p className="text-gray-400">₹2,999</p>
          </div>
        </div>
      </div>
    </div>
  );
}
