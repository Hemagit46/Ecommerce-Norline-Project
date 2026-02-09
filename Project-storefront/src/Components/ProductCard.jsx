import React from "react";
import { useNavigate } from "react-router-dom";
import { FiEye, FiHeart, FiShoppingCart } from "react-icons/fi";

const ProductCard = ({ product, onAddToCart, onAddToWishlist }) => {
  const navigate = useNavigate();

  const openDetails = () => {
    navigate(`/product/${product.id}`, {
      state: { product },
    });
  };

  const handleAddToCart = () => {
    if (!product?.id) return;

    onAddToCart(product);
    navigate("/cart");
  };

  const handleAddToWishlist = () => {
    if (!product?.id) return;

    console.log("Adding to wishlist:", product); // DEBUG
    onAddToWishlist(product);
    navigate("/wishlist");
  };

  return (
    <div className="group relative bg-white">

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-[380px] object-cover"
      />

      {/* Hover Icons */}
      <div className="absolute inset-0 bg-black/40 opacity-0 
        group-hover:opacity-100 transition flex items-center justify-center gap-4">

        {/* View */}
        <button
          onClick={openDetails}
          className="p-3 bg-white rounded-full hover:bg-black hover:text-white"
        >
          <FiEye size={18} />
        </button>

        {/* Wishlist */}
        <button
          onClick={handleAddToWishlist}
          className="p-3 bg-white rounded-full hover:bg-black hover:text-white"
        >
          <FiHeart size={18} />
        </button>

        {/* Cart */}
        <button
          onClick={handleAddToCart}
          className="p-3 bg-white rounded-full hover:bg-black hover:text-white"
        >
          <FiShoppingCart size={18} />
        </button>

      </div>

      {/* Info */}
      <div className="pt-4 text-center">
        <h3 className="font-medium">{product.name}</h3>
        <p className="mt-1 font-semibold">₹{product.price}</p>
      </div>

    </div>
  );
};

export default ProductCard;
