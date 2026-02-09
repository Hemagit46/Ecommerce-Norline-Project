import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../Components/ProductCard";

const Suits = ({ onAddToCart, onAddToWishlist }) => {

  const navigate = useNavigate();
  const [suits, setSuits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSuits = async () => {
      try {
        const res = await fetch("http://localhost:9000/api/suits");
        const data = await res.json();

        // ✅ Normalize suits
        const suitsWithImages = data.map((suit) => ({
          id: suit.id,
          name: suit.name,
          price: suit.price,
          category: "Suits",
          image: suit.imageUrl?.startsWith("http")
            ? suit.imageUrl
            : `http://localhost:9000${suit.imageUrl}`
        }));

        setSuits(suitsWithImages);
        setLoading(false);

      } catch (err) {
        console.error("Error fetching suits:", err);
        setLoading(false);
      }
    };

    fetchSuits();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-sm">
        Loading suits...
      </div>
    );
  }

  return (
    <div className="bg-white">

      {/* Banner */}
      <section className="relative w-full h-[50vh]">
        <img
          src="https://i.pinimg.com/1200x/ff/3d/8d/ff3d8dd2b93c3173b2d9b1405b203839.jpg"
          alt="Suits Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center">
          <h1 className="text-5xl font-serif font-bold mb-2">Suits</h1>
          <p className="text-sm tracking-wide">
            Premium · Formal · Elegant
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-14">
        <div className="max-w-[90%] mx-auto grid grid-cols-1 md:grid-cols-5 gap-6">

          {/* Sidebar */}
          <aside className="md:col-span-1 space-y-8">

            <h3 className="font-semibold mb-4 text-sm">MEN</h3>

            <ul className="space-y-2 text-sm">
              <li className="cursor-pointer text-black font-medium">Suits</li>
              <li onClick={() => navigate("/shop/wedding-suits")} className="cursor-pointer text-gray-600 hover:text-black">Wedding Suits</li>
              <li onClick={() => navigate("/shop/shirts")} className="cursor-pointer text-gray-600 hover:text-black">Shirts</li>
              <li onClick={() => navigate("/shop/polo-tshirts")} className="cursor-pointer text-gray-600 hover:text-black">Polo T-Shirts</li>
              <li onClick={() => navigate("/shop/hoodies")} className="cursor-pointer text-gray-600 hover:text-black">Hoodies</li>
              <li onClick={() => navigate("/shop/pants")} className="cursor-pointer text-gray-600 hover:text-black">Pants</li>
            </ul>

          </aside>

          {/* Products */}
          <div className="md:col-span-4">

            {suits.length === 0 ? (
              <p className="text-sm text-gray-500">No suits available.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                {suits.map((suit) => (
                  <ProductCard
                    key={suit.id}
                    product={suit}
                    onAddToCart={onAddToCart}
                    onAddToWishlist={onAddToWishlist}
                  />
                ))}

              </div>
            )}

          </div>

        </div>
      </section>

    </div>
  );
};

export default Suits;
