import { useState } from "react";
import { Eye, Package, Truck, CheckCircle, Clock, MapPin, X } from "lucide-react";

export default function AdminOrders() {

 
  const demoOrders = [
    {
      id: "123783",
      date: "20 Nov 2023",
      status: "Delivered",
      total: 948.5,
      items: [
        {
          id: 1,
          name: "Kristin Watson",
          image:
            "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=200",
          quantity: 1,
          price: 50.47,
        },
        {
          id: 2,
          name: "V-neck linen T-shirt",
          image:
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200",
          quantity: 1,
          price: 50.47,
        },
      ],
      shippingAddress: "3517 W. Gray St. Utica, Pennsylvania",
      paymentMethod: "Cash On Delivery",
      expectedDelivery: "20 Nov 2023",
      subtotal: 100,
      shipping: 10,
      tax: 5,
      trackingSteps: [
        { status: "Receiving Order", completed: true },
        { status: "Processing", completed: true },
        { status: "Out for Delivery", completed: true },
        { status: "Delivered", completed: true },
      ],
      trackingHistory: [
        {
          date: "20 Nov",
          time: "10:00 AM",
          description: "Order Placed",
          location: "Store",
        },
        {
          date: "20 Nov",
          time: "01:00 PM",
          description: "Delivered",
          location: "Customer Home",
        },
      ],
    },

    {
      id: "192847",
      date: "18 Nov 2023",
      status: "In Transit",
      total: 520,
      items: [
        {
          id: 1,
          name: "Oversized Hoodie",
          image:
            "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=200",
          quantity: 1,
          price: 520,
        },
      ],
      shippingAddress: "California, USA",
      paymentMethod: "Online Payment",
      expectedDelivery: "22 Nov 2023",
      subtotal: 500,
      shipping: 15,
      tax: 5,
      trackingSteps: [
        { status: "Receiving Order", completed: true },
        { status: "Processing", completed: true },
        { status: "Out for Delivery", completed: false },
        { status: "Delivered", completed: false },
      ],
      trackingHistory: [
        {
          date: "18 Nov",
          time: "12:00 PM",
          description: "Order Placed",
          location: "Store",
        },
      ],
    },
  ];

  const [orders] = useState(demoOrders);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showTracking, setShowTracking] = useState(false);

  // ---------------- HANDLERS ----------------

  const openDetails = (order) => {
    setSelectedOrder(order);
    setShowDetails(true);
    setShowTracking(false);
  };

  const openTracking = (order) => {
    setSelectedOrder(order);
    setShowTracking(true);
    setShowDetails(false);
  };

  const closeModal = () => {
    setSelectedOrder(null);
    setShowDetails(false);
    setShowTracking(false);
  };

  // ---------------- UI ----------------

  return (
    <div className="bg-white p-6 rounded-xl shadow">

      <h2 className="text-xl font-semibold mb-4">Orders</h2>

      {/* ORDER LIST */}
      <div className="space-y-3">
        {orders.map((order) => (
          <div
            key={order.id}
            className="flex justify-between items-center border p-4 rounded-lg shadow-sm"
          >
            <div>
              <p className="font-medium">Order #{order.id}</p>
              <p className="text-sm text-gray-500">{order.date}</p>
              <p>Total: ${order.total}</p>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`px-3 py-1 text-sm rounded-full
                ${
                  order.status === "Delivered"
                    ? "bg-green-200 text-green-700"
                    : "bg-yellow-200 text-yellow-700"
                }`}
              >
                {order.status}
              </span>

              <button
                onClick={() => openDetails(order)}
                className="p-2 bg-black text-white rounded"
              >
                <Eye size={16} />
              </button>

              <button
                onClick={() => openTracking(order)}
                className="p-2 bg-black text-white rounded"
              >
                <Truck size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ---------------- DETAILS MODAL ---------------- */}
      {showDetails && selectedOrder && (
        <Modal title={`Order #${selectedOrder.id}`} close={closeModal}>
          {selectedOrder.items.map((item) => (
            <div key={item.id} className="flex gap-4 mb-3">
              <img src={item.image} className="w-16 h-16 rounded" />
              <div>
                <p className="font-medium">{item.name}</p>
                <p>Qty: {item.quantity}</p>
                <p>${item.price}</p>
              </div>
            </div>
          ))}

          <p className="mt-3">Address: {selectedOrder.shippingAddress}</p>
          <p>Payment: {selectedOrder.paymentMethod}</p>
        </Modal>
      )}

      {/* ---------------- TRACKING MODAL ---------------- */}
      {showTracking && selectedOrder && (
        <Modal title="Order Tracking" close={closeModal}>

          <div className="flex justify-between mb-6">
            {selectedOrder.trackingSteps.map((step, i) => (
              <div key={i} className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 flex items-center justify-center rounded-full
                    ${
                      step.completed
                        ? "bg-black text-white"
                        : "bg-gray-300 text-gray-600"
                    }`}
                >
                  {step.completed ? <CheckCircle /> : <Clock />}
                </div>
                <p className="text-sm mt-2">{step.status}</p>
              </div>
            ))}
          </div>

          {selectedOrder.trackingHistory.map((t, i) => (
            <div key={i} className="border-b py-2">
              <p className="font-medium">{t.description}</p>
              <p className="text-sm text-gray-500">
                {t.date} {t.time} - {t.location}
              </p>
            </div>
          ))}
        </Modal>
      )}
    </div>
  );
}

/* ---------------- MODAL COMPONENT ---------------- */

function Modal({ title, close, children }) {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg p-6 rounded-lg relative">
        <button
          onClick={close}
          className="absolute right-4 top-4 text-gray-500"
        >
          <X />
        </button>

        <h2 className="text-xl font-semibold mb-4">{title}</h2>

        {children}
      </div>
    </div>
  );
}
