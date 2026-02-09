import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { WishlistProvider } from "./context/WishlistContext";
import Wishlist from "./components/Wishlist";

function App() {
  return (
    <WishlistProvider>
      <Router>
        <nav
          style={{
            padding: "12px",
            borderBottom: "2px solid black",
            backgroundColor: "black",
          }}
        >
          <Link
            to="/wishlist"
            style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}
          >
            Wishlist ❤️
          </Link>
        </nav>

        <Routes>
          <Route path="/wishlist" element={<Wishlist />} />
        </Routes>
      </Router>
    </WishlistProvider>
  );
}

export default App;
