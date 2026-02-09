import React, { useEffect, useState } from "react";

const reasons = [
  "Ordered by mistake",
  "Found cheaper elsewhere",
  "Product won't arrive on time",
  "Other",
];

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedReason, setSelectedReason] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(data);
  }, []);

  const openModal = (order) => {
    setSelectedOrder(order);
    setSelectedReason("");
    setShowModal(true);
  };

  const cancelOrder = () => {
    if (!selectedReason) {
      alert("Please select a reason for cancellation.");
      return;
    }

    const updatedOrders = orders.filter((order) => order.id !== selectedOrder.id);
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    setShowModal(false);
    alert(`Order cancelled successfully!\nReason: ${selectedReason}`);
  };

  if (orders.length === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center text-gray-500">
        No orders yet
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Order History</h1>

      {orders.map((order) => (
        <div
          key={order.id}
          className="border rounded-lg shadow p-6 mb-6 relative bg-white"
        >
          <div className="flex justify-between items-start mb-4">
            <span className="font-semibold">Order ID: {order.id}</span>
            <span className="text-gray-500">{order.date}</span>
            <button
              onClick={() => openModal(order)}
              className="ml-4 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Cancel
            </button>
          </div>

          {order.items.map((item) => (
            <div key={item.id} className="flex items-center gap-4 border-b pb-4 mb-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-28 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p>Qty: {item.quantity}</p>
                <p>₹{item.price}</p>
              </div>
              <div className="font-bold text-lg">₹{item.price * item.quantity}</div>
            </div>
          ))}

          <div className="text-right font-bold text-lg mt-2">Total: ₹{order.total}</div>
        </div>
      ))}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 shadow-lg relative">
            <h2 className="text-xl font-bold mb-4">
              Why do you want to cancel this order?
            </h2>

            <div className="flex flex-col gap-2 mb-4">
              {reasons.map((reason, idx) => (
                <label key={idx} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="reason"
                    value={reason}
                    checked={selectedReason === reason}
                    onChange={() => setSelectedReason(reason)}
                    className="cursor-pointer"
                  />
                  {reason}
                </label>
              ))}
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
              >
                Close
              </button>
              <button
                onClick={cancelOrder}
                className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
