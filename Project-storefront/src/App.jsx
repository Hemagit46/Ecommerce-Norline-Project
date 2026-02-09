import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Components/Home";
import Navbar from "./Components/Navbar";
import About from "./Components/About";
import Shop from "./Components/Shop";
import Footer from "./Components/Footer";
import Suits from "./Pages/Suits";
import WeddingSuits from "./Pages/weddingSuits";
import Shirts from "./Pages/shrits";
import Polo from "./Pages/Polo";
import Pants from "./Pages/Pants";
import Hoodies from "./Pages/Hoodies";
import Contact from "./Components/Contact";
import Wishlist from "./Components/Wishlist";
import Cart from "./Components/Cart";
import Sitemap from "./Components/Sitemap";
import ProductDetails from "./Components/ProductDetails";
import Orders from "./Components/Orders";
import OrderHistory from "./Components/OrderHistory";
import Login from "./Components/Login";


/* ADMIN */
import AdminDashboard from "./Admin/AdminDashboard";
import Dashboard from "./Admin/Dashboard";
import Prdoucts from "./Admin/Products";
import AdminOrders from "./Admin/AdminOrders";
import Customers from "./Admin/Customers";
import AdminProfile from "./Admin/AdminProfile";

function App() {

  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  /* CART */
  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const exist = prev.find((item) => item.id === product.id);
      if (exist) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  /* WISHLIST */
  const handleAddToWishlist = (product) => {
    setWishlistItems((prev) => {
      if (prev.find((item) => item.id === product.id)) return prev;
      return [...prev, product];
    });
  };

  const handleRemoveFromWishlist = (id) => {
    setWishlistItems((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <BrowserRouter>

      <Navbar cartItems={cartItems} />

      <Routes>

        
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/sitemap" element={<Sitemap />} />
        <Route path="/login" element={<Login />} />
       

        
        <Route path="/shop" element={<Shop />} />

        <Route path="/shop/suits" element={
          <Suits
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
          />
        }/>

        <Route path="/shop/wedding-suits" element={
          <WeddingSuits
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
          />
        }/>

        <Route path="/shop/shirts" element={
          <Shirts
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
          />
        }/>

        <Route path="/shop/polo-tshirts" element={
          <Polo
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
          />
        }/>

        <Route path="/shop/pants" element={
          <Pants
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
          />
        }/>

        <Route path="/shop/hoodies" element={
          <Hoodies
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
          />
        }/>

        {/* CART & WISHLIST */}
        <Route path="/wishlist" element={
          <Wishlist
            wishlistItems={wishlistItems}
            addToCart={handleAddToCart}
            onRemove={handleRemoveFromWishlist}
          />
        }/>

        <Route path="/cart" element={
          <Cart
            cartItems={cartItems}
            setCartItems={setCartItems}
          />
        }/>

        <Route path="/product/:id" element={
          <ProductDetails onAddToCart={handleAddToCart} />
        }/>

        <Route path="/orders" element={<Orders />} />
        <Route path="/order-history" element={<OrderHistory />} />

       
        <Route path="/admin" element={<AdminDashboard />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<Prdoucts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="customers" element={<Customers />} />
          <Route path="profile" element={<AdminProfile />} />
        </Route>

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
