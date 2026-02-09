import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../Components/ProductCard";

const Polo = ({ onAddToCart, onAddToWishlist }) => {

  const navigate = useNavigate();
  const [poloTshirts, setPoloTshirts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchPoloTshirts = async () => {
      try {
        const res = await fetch("http://localhost:9000/api/polotshirts");
        const data = await res.json();

        const poloWithImages = data.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          category: "Polo T-Shirts",
          image: item.imageUrl?.startsWith("http")
            ? item.imageUrl
            : `http://localhost:9000${item.imageUrl}`
        }));

        setPoloTshirts(poloWithImages);
        setLoading(false);

      } catch (err) {
        console.error("Error fetching polo tshirts:", err);
        setLoading(false);
      }
    };

    fetchPoloTshirts();

  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading polo t-shirts...
      </div>
    );
  }

  return (
    <div className="bg-white">

      {/* Banner */}
      <section className="relative w-full h-[50vh]">
        <img
          src="https://i.pinimg.com/1200x/ca/f5/c0/caf5c04061119c50b9d22b330ef8b9b7.jpg"
          alt="Polo Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
          <h1 className="text-5xl font-bold">Polo T-Shirts</h1>
          <p>Casual · Sporty · Stylish</p>
        </div>
      </section>

      {/* Products */}
      <section className="py-14">
        <div className="max-w-[90%] mx-auto grid grid-cols-1 md:grid-cols-5 gap-6">

          {/* Sidebar */}
          <aside className="md:col-span-1">
            <ul className="space-y-2 text-sm">
              <li onClick={() => navigate("/shop/suits")} className="cursor-pointer">Suits</li>
              <li onClick={() => navigate("/shop/wedding-suits")} className="cursor-pointer">Wedding Suits</li>
              <li onClick={() => navigate("/shop/shirts")} className="cursor-pointer">Shirts</li>
              <li className="font-medium">Polo T-Shirts</li>
              <li onClick={() => navigate("/shop/hoodies")} className="cursor-pointer">Hoodies</li>
              <li onClick={() => navigate("/shop/pants")} className="cursor-pointer">Pants</li>
            </ul>
          </aside>

          {/* Cards */}
          <div className="md:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {poloTshirts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onAddToCart={onAddToCart}
                onAddToWishlist={onAddToWishlist}
              />
            ))}

          </div>

        </div>
      </section>

    </div>
  );
};

export default Polo;
