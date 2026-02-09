import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../Components/ProductCard";

const Pants = ({ onAddToCart, onAddToWishlist }) => {

  const navigate = useNavigate();
  const [pants, setPants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchPants = async () => {
      try {
        const res = await fetch("http://localhost:9000/api/pants");
        const data = await res.json();

        const pantsWithImages = data.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          category: "Pants",
          image: item.imageUrl?.startsWith("http")
            ? item.imageUrl
            : `http://localhost:9000${item.imageUrl}`
        }));

        setPants(pantsWithImages);
        setLoading(false);

      } catch (err) {
        console.error("Error fetching pants:", err);
        setLoading(false);
      }
    };

    fetchPants();

  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading pants...
      </div>
    );
  }

  return (
    <div className="bg-white">

      {/* Banner */}
      <section className="relative w-full h-[50vh]">
        <img
          src="https://i.pinimg.com/736x/5a/18/48/5a1848860784e2d18e9506dd65210c9f.jpg"
          alt="Pants Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
          <h1 className="text-5xl font-bold">Pants</h1>
          <p>Formal · Casual · Comfort Fit</p>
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
              <li onClick={() => navigate("/shop/polo-tshirts")} className="cursor-pointer">Polo T-Shirts</li>
              <li onClick={() => navigate("/shop/hoodies")} className="cursor-pointer">Hoodies</li>
              <li className="font-medium">Pants</li>
            </ul>
          </aside>

          {/* Cards */}
          <div className="md:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {pants.map((item) => (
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

export default Pants;
