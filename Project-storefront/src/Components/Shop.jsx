import React from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../Components/ProductCard";

const Shop = ({ onAddToCart }) => {
  const navigate = useNavigate();

  // ✅ Static products (No API)
  const products = [
    {
      id: 1,
      name: "Black Cotton Shirt",
      category: "Shirts",
      price: 1999,
      image: "https://i.pinimg.com/736x/e5/55/91/e55591428ca47074e60546501132c0f1.jpg",
    },
    {
      id: 2,
      name: "Classic Black Hoodie",
      category: "Hoodies",
      price: 2999,
      image: "https://i.pinimg.com/1200x/7f/10/f5/7f10f5bdc7645a8b93340f0d94707b16.jpg",
    },
    {
      id: 3,
      name: "Slim Fit Pants",
      category: "Pants",
      price: 2499,
      image: "https://i.pinimg.com/1200x/7d/e7/cb/7de7cb6b0e56299f4247024710585f21.jpg",
    },
    {
      id: 4,
      name: "Royal Wedding Suit",
      category: "Wedding",
      price: 28999,
      image: "https://i.pinimg.com/736x/ec/18/91/ec1891709dea6e4d9e1d2c252f79c0eb.jpg",
    },
    {
      id: 5,
      name: "Classic Polo T-Shirt",
      category: "Polo",
      price: 1499,
      image: "https://i.pinimg.com/1200x/78/db/35/78db355ffabe9decbf5666d01aaea190.jpg",
    },
    {
      id: 6,
      name: "Formal Navy Suit",
      category: "Suits",
      price: 15999,
      image: "https://i.pinimg.com/1200x/46/5f/09/465f091cb65aed9e6d7b2e641db25222.jpg",
    },
  ];

  return (
    <div className="bg-white">

      {/* BANNER */}
      <section className="relative w-full h-[55vh]">
        <img
          src="https://i.pinimg.com/1200x/ef/88/db/ef88dbcbeb7f57885c2027b6346e3fe4.jpg"
          alt="Shop Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white">
          <h1 className="text-5xl font-serif font-bold mb-2">Shop</h1>
          <p className="text-sm tracking-wide">
            Suits · Wedding · Shirts · Polo · Hoodies · Pants
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-14">

        <div className="max-w-[90%] mx-auto grid grid-cols-1 md:grid-cols-5 gap-6">

          {/* SIDEBAR */}
          <aside className="md:col-span-1 space-y-8">

            <h3 className="font-semibold mb-4 text-sm">MEN</h3>

            <ul className="space-y-2 text-sm">

              <li onClick={() => navigate("/shop/suits")} className="cursor-pointer hover:text-black">Suits</li>
              <li onClick={() => navigate("/shop/wedding-suits")} className="cursor-pointer hover:text-black">Wedding Suits</li>
              <li onClick={() => navigate("/shop/shirts")} className="cursor-pointer hover:text-black">Shirts</li>
              <li onClick={() => navigate("/shop/polo-tshirts")} className="cursor-pointer hover:text-black">Polo T-Shirts</li>
              <li onClick={() => navigate("/shop/hoodies")} className="cursor-pointer hover:text-black">Hoodies</li>
              <li onClick={() => navigate("/shop/pants")} className="cursor-pointer hover:text-black">Pants</li>

            </ul>

          </aside>

          {/* PRODUCTS */}
          <div className="md:col-span-4">

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

              {products.map((product) => (

                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />

              ))}

            </div>

          </div>

        </div>
      </section>
    </div>
  );
};

export default Shop;
