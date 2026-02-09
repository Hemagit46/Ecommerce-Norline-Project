import React from "react";
import { useNavigate } from "react-router-dom";

const Wishlist = ({ wishlistItems, addToCart, onRemove }) => {

  const navigate = useNavigate();

  const handleAddToCart = (item) => {
    addToCart(item);
    navigate("/cart");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-white text-black">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Wishlist</h1>
        <p className="text-gray-500">Home &gt; Wishlist</p>
      </div>

      {/* Table Head */}
      <div className="grid grid-cols-4 gap-4 font-semibold border-b py-2">
        <span>Product</span>
        <span>Price</span>
        <span>Category</span>
        <span>Actions</span>
      </div>

      {/* Items */}
      {wishlistItems.map((item) => (
        <div
          key={item.id}
          className="grid grid-cols-4 gap-4 items-center border-b py-4"
        >

          {/* Product */}
          <div className="flex items-center gap-4">
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover rounded"
            />
            <span className="font-medium">{item.name}</span>
          </div>

          {/* Price */}
          <span className="font-semibold">₹{item.price}</span>

          {/* Category */}
          <span>{item.category}</span>

          {/* Actions */}
          <div className="flex gap-2">

            <button
              onClick={() => handleAddToCart(item)}
              className="border px-3 py-1 rounded hover:bg-black hover:text-white"
            >
              Add To Cart
            </button>

            <button
              onClick={() => onRemove(item.id)}
              className="border px-3 py-1 rounded hover:bg-black hover:text-white"
            >
              ✖
            </button>

          </div>

        </div>
      ))}

      {/* Empty State */}
      {wishlistItems.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          Your wishlist is empty.
        </p>
      )}

    </div>
  );
};

export default Wishlist;
