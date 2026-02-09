import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";

const Orders = ({ setCartItems }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const { items, total } = location.state || {};

  const [showSuccess, setShowSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    payment: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  // Safety check
  if (!items || items.length === 0) {
    alert("No products found. Please add items first.");
    navigate("/shop");
    return null;
  }

  // UPI Details
  const upiId = "hemastore@upi";
  const upiName = "Norline Store";

  const upiLink = `upi://pay?pa=${upiId}&pn=${upiName}&am=${total}&cu=INR`;

  // Handle Input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Place Order
  const placeOrder = () => {

    // Validation (clear messages)

    if (!form.name) return alert("Enter your name");
    if (!form.phone) return alert("Enter phone number");
    if (!form.address) return alert("Enter address");
    if (!form.city) return alert("Enter city");
    if (!form.pincode) return alert("Enter pincode");
    if (!form.payment) return alert("Select payment method");

    if (form.payment === "Card") {
      if (!form.cardNumber)
        return alert("Enter card number");

      if (!form.expiry)
        return alert("Enter expiry date");

      if (!form.cvv)
        return alert("Enter CVV");
    }

    // Save order
    const oldOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    const newOrder = {
      id: Date.now(),
      items,
      total,
      customer: form,
      date: new Date().toLocaleString(),
    };

    localStorage.setItem(
      "orders",
      JSON.stringify([...oldOrders, newOrder])
    );

    // Clear cart
    if (setCartItems) {
      setCartItems([]);
    }

    // Show success
    setShowSuccess(true);

    // Redirect
    setTimeout(() => {
      navigate("/order-history");
    }, 3000);
  };

  // SUCCESS PAGE
  if (showSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-green-100 p-10 rounded text-center shadow">

          <div className="text-5xl text-green-600 mb-4">
            ✔
          </div>

          <h2 className="text-2xl font-bold text-green-700">
            Order Placed Successfully
          </h2>

          <p className="text-gray-600 mt-2">
            Redirecting...
          </p>

        </div>
      </div>
    );
  }

  // MAIN PAGE
  return (
    <div className="max-w-6xl mx-auto p-6 py-12 grid md:grid-cols-2 gap-10">

      {/* LEFT FORM */}
      <div className="bg-white p-6 rounded shadow">

        <h2 className="text-xl font-bold mb-6">
          Delivery Details
        </h2>

        <input
          name="name"
          placeholder="Full Name"
          className="border p-3 w-full mb-3"
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone"
          className="border p-3 w-full mb-3"
          onChange={handleChange}
        />

        <input
          name="city"
          placeholder="City"
          className="border p-3 w-full mb-3"
          onChange={handleChange}
        />

        <input
          name="pincode"
          placeholder="Pincode"
          className="border p-3 w-full mb-3"
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Full Address"
          className="border p-3 w-full mb-3"
          rows="3"
          onChange={handleChange}
        />

        {/* PAYMENT */}
        <h3 className="font-semibold mb-3">
          Payment Method
        </h3>

        <label className="block mb-2">
          <input
            type="radio"
            name="payment"
            value="COD"
            onChange={handleChange}
          />{" "}
          Cash On Delivery
        </label>

        <label className="block mb-2">
          <input
            type="radio"
            name="payment"
            value="UPI"
            onChange={handleChange}
          />{" "}
          UPI
        </label>

        <label className="block mb-4">
          <input
            type="radio"
            name="payment"
            value="Card"
            onChange={handleChange}
          />{" "}
          Debit / Credit Card
        </label>

        {/* UPI QR */}
        {form.payment === "UPI" && (
          <div className="border p-4 text-center rounded mb-4">

            <p className="font-semibold mb-2">
              Scan to Pay ₹{total}
            </p>

            <div className="flex justify-center">
              <QRCode value={upiLink} size={180} />
            </div>

            <p className="text-sm text-gray-500 mt-2">
              Pay using any UPI app
            </p>

          </div>
        )}

        {/* CARD INPUT */}
        {form.payment === "Card" && (
          <div className="space-y-3 mb-4">

            <input
              name="cardNumber"
              placeholder="Card Number"
              className="border p-3 w-full"
              onChange={handleChange}
            />

            <div className="flex gap-3">

              <input
                name="expiry"
                placeholder="MM/YY"
                className="border p-3 w-full"
                onChange={handleChange}
              />

              <input
                name="cvv"
                placeholder="CVV"
                className="border p-3 w-full"
                onChange={handleChange}
              />

            </div>
          </div>
        )}

        <button
          onClick={placeOrder}
          className="w-full bg-black text-white py-3 mt-4"
        >
          Place Order
        </button>

      </div>

      {/* RIGHT SUMMARY */}
      <div className="bg-white p-6 rounded shadow">

        <h2 className="text-xl font-bold mb-6">
          Order Summary
        </h2>

        {items.map((item) => (
          <div
            key={item.id}
            className="flex gap-4 border-b pb-4 mb-4"
          >

            <img
              src={item.image}
              className="w-20 h-24 object-cover"
              alt=""
            />

            <div className="flex-1">
              <h3>{item.name}</h3>
              <p>Qty: {item.quantity}</p>
              <p>₹{item.price}</p>
            </div>

            <p className="font-bold">
              ₹{item.price * item.quantity}
            </p>

          </div>
        ))}

        <div className="text-right font-bold text-lg mt-4">
          Total: ₹{total}
        </div>

      </div>
    </div>
  );
};

export default Orders;
