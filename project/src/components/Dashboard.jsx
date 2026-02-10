import React from "react";
import { useNavigate } from "react-router-dom";
import SalesChart from "../components/SalesChart"; // path according to where you save it


// import {
//   ShoppingBag,
//   Users,
//   DollarSign,
//   Package,
//   BarChart3,
//   LogOut,
// } from "lucide-react";

import Card from "../components/Card";
import Button from "../components/Button";

export default function Dashboard() {
  // ✅ hooks always here (TOP of component)
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-black flex">
      {/* Main */}
      <main className="flex-1 p-8 overflow-y-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-semibold s text-shadow-lg">
            Dashboard 
          </h2>

          {/* ✅ Navigate to Products page */}
          <Button onClick={() => navigate("/admin/products")}>
            + Add Product
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 ">
          <StatCard title="Total Sales" value="₹2,45,000" />
          <StatCard title="Orders" value="1,245" />
          <StatCard title="Customers" value="860" />
          <StatCard title="Products" value="120" />
        </div>

        {/* Chart + Orders */}
        <div className="grid lg:grid-cols-3 gap-6">

        <Card className="lg:col-span-2">
  <SalesChart />
</Card>




          <Card>
            <div className="p-6 bg-white border border-gray-300 rounded-lg shadow-md ">
              <h3 className="text-xl font-semibold text-black mb-4">
                Recent Orders
              </h3>

              <div className="space-y-4 text-sm">
                <OrderItem id="#1021" user="Hema" price="₹2,499" />
                <OrderItem id="#1022" user="Rahul" price="₹3,199" />
                <OrderItem id="#1023" user="Sneha" price="₹1,899" />
                <OrderItem id="#1024" user="Amit" price="₹4,599" />
              </div>
            </div>
          </Card>

        </div>
      </main>
    </div>
  );
}

/* ---------- Reusable Components ---------- */

function StatCard({ title, value }) {
  return (
    <Card>
      <div className="p-6  bg-white border border-gray-300 rounded-lg shadow-md">
        <p className="text-gray-700 text-sm mb-2">{title}</p>
        <h3 className="text-2xl font-bold">{value}</h3>
      </div>
    </Card>
  );
}

function OrderItem({ id, user, price }) {
  return (
    <div className="flex justify-between items-center shadow-md bg-white border border-gray-300 text-black px-4 py-2 rounded-lg">
      <div>
        <p className="font-medium">{id}</p>
        <p className="text-gray-400 text-xs">{user}</p>
      </div>
      <span className="font-semibold">{price}</span>
    </div>
  );
}
