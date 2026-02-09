import React from "react";
import { wishlistData } from "../data/wishlistData";
import "./Wishlist.css";

const Wishlist = () => {
  return (
    <div className="wishlist-container">

      <div className="wishlist-banner">
        <h1>Wishlist</h1>
        <p>Home &gt; Wishlist</p>
      </div>

      <div className="wishlist-header">
        <span>Product</span>
        <span>Price</span>
        <span>Stock</span>
        <span>Actions</span>
      </div>

      {wishlistData.map((item) => (
        <div className="wishlist-row" key={item.id}>

          <div className="product-info">
            <img src={item.image} alt={item.name} />
            <span>{item.name}</span>
          </div>

          <div className="price">
            <span className="old-price">${item.oldPrice}</span>
            <span className="new-price">${item.newPrice}</span>
          </div>

          <div className="stock">{item.stock}</div>

          <div className="actions">
            <button className="add-cart">Add To Cart</button>
            <button className="remove">✖</button>
          </div>

        </div>
      ))}

    </div>
  );
};

export default Wishlist;
