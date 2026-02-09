import React from "react";
import "./App.css";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";
import PrivacyPolicy from "./components/Privacy-Policy";
import Account from "./components/Account";

import UnpaidOrders from "./pages/UnpaidOrders";
import ProcessingOrders from "./pages/ProcessingOrders";
import DeliveredOrders from "./pages/DeliveredOrders";
import ReturnedOrders from "./pages/ReturnedOrders";

const App = () => {
  // FIX: Sync this variable with the "user" key used in storage.js
  const isLoggedIn = localStorage.getItem("user");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/account" element={<Account />} />

        {/* Order Pages */}
        <Route path="/unpaid-orders" element={<UnpaidOrders />} />
        <Route path="/processing-orders" element={<ProcessingOrders />} />
        <Route path="/delivered-orders" element={<DeliveredOrders />} />
        <Route path="/returned-orders" element={<ReturnedOrders />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;