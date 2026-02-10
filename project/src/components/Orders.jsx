import { useEffect, useState } from "react";
import { Eye, Package, Truck, CheckCircle, Clock, MapPin, X } from "lucide-react";
import { getAllOrdersApi, getOrdersByUserApi } from "../services/api";

export default function Orders({ admin }) {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showTracking, setShowTracking] = useState(false);

  // ✅ INR formatter (Indian format)
  const formatINR = (value) => {
    const num = Number(value || 0);
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(num);
  };

  const normalizeTrackingSteps = (order) => {
    const status = (order.status || "").toLowerCase();
    const steps = Array.isArray(order.trackingSteps) ? [...order.trackingSteps] : [];

    if (steps.length === 0) {
      const isDelivered = status === "delivered";
      const isTransit = status === "in transit" || status === "shipped";

      return [
        { status: "Receiving orders", time: "05:43 AM", completed: true },
        { status: "Order processing", time: "01:21 PM", completed: true },
        {
          status: "Being delivered",
          time: isTransit || isDelivered ? "Processing" : "Pending",
          completed: isTransit || isDelivered,
        },
        { status: "Delivered", time: isDelivered ? "Completed" : "Pending", completed: isDelivered },
      ];
    }

    const lastIdx = steps.length - 1;
    const isDelivered = status === "delivered";
    const lastTitle = String(steps[lastIdx]?.status || "").toLowerCase();

    if (lastTitle.includes("deliver")) {
      steps[lastIdx] = {
        ...steps[lastIdx],
        completed: isDelivered,
        time: isDelivered ? "Completed" : "Pending",
      };
    }

    if (isDelivered) {
      return steps.map((s, idx) => ({
        ...s,
        completed: true,
        time: idx === lastIdx ? "Completed" : s.time || "Completed",
      }));
    }

    return steps;
  };

  const normalizeOrder = (o) => {
    const fixed = { ...o };
    fixed.id = String(fixed.id);

    fixed.items = Array.isArray(fixed.items) ? fixed.items : [];
    fixed.trackingHistory = Array.isArray(fixed.trackingHistory) ? fixed.trackingHistory : [];
    fixed.trackingSteps = normalizeTrackingSteps(fixed);

    fixed.total = Number(fixed.total || 0);
    fixed.subtotal = Number(fixed.subtotal ?? fixed.total ?? 0);
    fixed.shipping = Number(fixed.shipping ?? 0);
    fixed.tax = Number(fixed.tax ?? 0);

    fixed.date = fixed.date || "";
    fixed.expectedDelivery = fixed.expectedDelivery || "";
    fixed.shippingAddress = fixed.shippingAddress || "";
    fixed.paymentMethod = fixed.paymentMethod || "";

    return fixed;
  };

  const loadOrders = async () => {
    try {
      let data = [];

      const user = JSON.parse(localStorage.getItem("user") || "null");
      const role = String(user?.role || "").toLowerCase().replace("role_", "");
      const isAdmin = admin || role === "admin";

      if (isAdmin) {
        data = await getAllOrdersApi(); // 👈 ALL orders
      } else {
        const username = user?.username;
        data = await getOrdersByUserApi(username);
      }

      const fixed = Array.isArray(data) ? data.map(normalizeOrder) : [];
      setOrders(fixed);
    } catch (e) {
      console.log("loadOrders error:", e);
      setOrders([]);
    }
  };

  useEffect(() => {
    loadOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [admin]);

  const openOrderDetails = (order) => {
    setSelectedOrder(normalizeOrder(order));
    setShowDetails(true);
    setShowTracking(false);
  };

  const openOrderTracking = (order) => {
    setSelectedOrder(normalizeOrder(order));
    setShowTracking(true);
    setShowDetails(false);
  };

  const closeModal = () => {
    setShowDetails(false);
    setShowTracking(false);
    setSelectedOrder(null);
  };

  return (
    <div className="bg-white text-black p-6 rounded-2xl shadow-lg border border-gray-800">
      <h2 className="font-semibold text-lg mb-4">Orders</h2>

      {/* ✅ Empty state */}
      {orders.length === 0 ? (
        <div className="text-gray-600 text-sm">No orders found.</div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex justify-between items-center shadow-md border border-gray-300 bg-gray-150/50 px-4 py-3 rounded-lg"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">Order #{order.id}</span>
                  <span className="text-xs text-gray-700">{order.date}</span>
                </div>
                <div className="text-sm text-gray-700 mt-1">
                  Total: {formatINR(order.total)}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full ${
                    String(order.status || "").toLowerCase() === "delivered"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {order.status}
                </span>

                <button
                  onClick={() => openOrderDetails(order)}
                  className="p-2 bg-black text-white hover:bg-white hover:text-black border rounded-lg transition"
                  title="View Details"
                >
                  <Eye size={16} />
                </button>

                <button
                  onClick={() => openOrderTracking(order)}
                  className="p-2 bg-black text-white hover:bg-white hover:text-black border rounded-lg transition"
                  title="Track Order"
                >
                  <Truck size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ORDER DETAILS MODAL */}
      {showDetails && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="bg-white text-black rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold">Order #{selectedOrder.id}</h2>
              <button onClick={closeModal} className="text-gray-500 hover:text-black">
                <X size={24} />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold">All Items</h3>
                    <button className="text-sm text-gray-500">Sort ▼</button>
                  </div>

                  <div className="space-y-3">
                    {selectedOrder.items.map((item, idx) => (
                      <div
                        key={item.id ?? idx}
                        className="flex items-center gap-4 bg-white p-3 rounded-lg"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div className="flex-1">
                          <p className="text-xs text-gray-500">Product name</p>
                          <p className="font-medium">{item.name}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-gray-500">Quantity</p>
                          <p className="font-medium">{item.quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">PRICE</p>
                          <p className="font-medium">{formatINR(item.price)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-semibold mb-4">Cart Totals</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal:</span>
                      <span>{formatINR(selectedOrder.subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping:</span>
                      <span>{formatINR(selectedOrder.shipping)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax (GST):</span>
                      <span>{formatINR(selectedOrder.tax)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t pt-2">
                      <span>Total price:</span>
                      <span className="text-black text-shadow-sm font-bold">
                        {formatINR(selectedOrder.total)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-semibold mb-3">Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="text-gray-500">Order ID</p>
                      <p className="font-medium">#{selectedOrder.id}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Date</p>
                      <p className="font-medium">{selectedOrder.date}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Total</p>
                      <p className="text-black text-shadow-sm font-bold">
                        {formatINR(selectedOrder.total)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-semibold mb-3">Shipping Address</h3>
                  <p className="text-sm">{selectedOrder.shippingAddress}</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-semibold mb-3">Payment Method</h3>
                  <p className="text-sm">{selectedOrder.paymentMethod}</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-semibold mb-3">Expected Date Of Delivery</h3>
                  <p className="text-sm text-black text-shadow-sm font-bold mb-3">
                    {selectedOrder.expectedDelivery}
                  </p>
                  <button
                    onClick={() => openOrderTracking(selectedOrder)}
                    className="w-full border-2 border-black text-black py-2 rounded-lg hover:border hover:bg-black transition hover:text-white flex items-center justify-center gap-2"
                  >
                    <Package size={18} />
                    Track order
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ORDER TRACKING MODAL */}
      {showTracking && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="bg-white text-black rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold">Order Tracking</h2>
              <button onClick={closeModal} className="text-gray-500 hover:text-black">
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex gap-6 mb-8 bg-gray-50 p-4 rounded-xl">
                <img
                  src={selectedOrder.items?.[0]?.image}
                  alt={selectedOrder.items?.[0]?.name}
                  className="w-48 h-48 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-3">
                    {selectedOrder.items?.[0]?.name}
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-gray-500">Order ID:</span>
                      <span className="ml-2 font-medium">#{selectedOrder.id}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Brand:</span>
                      <span className="ml-2 font-medium">{selectedOrder.date}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Order Placed:</span>
                      <span className="ml-2 font-medium">{selectedOrder.date}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Quantity:</span>
                      <span className="ml-2 font-medium">
                        {selectedOrder.items?.[0]?.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <h3 className="font-semibold mb-2">Detail</h3>
                <p className="text-sm text-gray-600 mb-6">
                  Your items is on the way. Tracking information will be available within 24 hours.
                </p>

                <div className="relative mb-8">
                  <div className="flex justify-between items-center">
                    {selectedOrder.trackingSteps.map((step, index) => (
                      <div key={index} className="flex flex-col items-center relative z-10">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            step.completed ? "bg-black text-white" : "bg-gray-300 text-gray-500"
                          }`}
                        >
                          {step.completed ? <CheckCircle size={24} /> : <Clock size={24} />}
                        </div>
                        <p className="text-sm font-medium mt-2 text-center">{step.status}</p>
                        <p className="text-xs text-gray-500">{step.time}</p>
                      </div>
                    ))}
                  </div>

                  <div className="absolute top-6 left-0 right-0 h-1 bg-gray-300 z-0">
                    <div
                      className="h-full bg-black transition-all"
                      style={{
                        width: `${
                          (selectedOrder.trackingSteps.filter((s) => s.completed).length /
                            selectedOrder.trackingSteps.length) *
                          100
                        }%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-200">
                    <tr>
                      <th className="text-left p-4 font-semibold">Date</th>
                      <th className="text-left p-4 font-semibold">Time</th>
                      <th className="text-left p-4 font-semibold">Description</th>
                      <th className="text-left p-4 font-semibold">Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.trackingHistory.map((track, index) => (
                      <tr key={index} className="border-t border-gray-200">
                        <td className="p-4 text-sm">{track.date}</td>
                        <td className="p-4 text-sm">{track.time}</td>
                        <td className="p-4 text-sm">{track.description}</td>
                        <td className="p-4 text-sm flex items-center gap-2">
                          <MapPin size={14} className="text-gray-500" />
                          {track.location}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
