import { useNavigate } from "react-router-dom";

export default function UnpaidOrders() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <button onClick={() => navigate("/account")} className="mb-6 text-gray-400 hover:text-white">
        ← Back to Account
      </button>

      <h1 className="text-3xl font-bold mb-8">Unpaid Orders</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-zinc-900 rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1520975916090-3105956dac38"
            alt="Luxury Jacket"
            className="h-80 w-full object-cover grayscale"
          />
          <div className="p-4">
            <h2 className="font-semibold text-lg">Black Leather Jacket</h2>
            <p className="text-gray-400">₹4,999</p>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
            alt="Luxury Shirt"
            className="h-80 w-full object-cover grayscale"
          />
          <div className="p-4">
            <h2 className="font-semibold text-lg">Minimal White Shirt</h2>
            <p className="text-gray-400">₹2,499</p>
          </div>
        </div>
      </div>
    </div>
  );
}
