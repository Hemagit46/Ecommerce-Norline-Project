import { useNavigate } from "react-router-dom";
import SalesChart from "../Admin/SalesChart"; // adjust path if needed

function Card({ children }) {
  return (
    <div className="bg-white border rounded-lg shadow p-6">
      {children}
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-semibold">Dashboard</h2>

        <button
          onClick={() => navigate("/admin/products")}
          className="bg-black text-white px-5 py-2 rounded-lg"
        >
          + Add Product
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

        <StatCard title="Total Sales" value="₹2,45,000" />
        <StatCard title="Orders" value="1,245" />
        <StatCard title="Customers" value="860" />
        <StatCard title="Products" value="120" />

      </div>

      {/* CHART + ORDERS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">

        {/* SALES CHART */}
        <SalesChart />

        {/* RECENT ORDERS */}
        <Card>
          <h3 className="text-xl font-semibold mb-4">Recent Orders</h3>

          <OrderItem id="#1021" user="Hema" price="₹2,499" />
          <OrderItem id="#1022" user="Rahul" price="₹3,199" />
          <OrderItem id="#1023" user="Sneha" price="₹1,899" />
          <OrderItem id="#1024" user="Amit" price="₹4,599" />

        </Card>

      </div>

    </div>
  );
}

/* ---------- Small Components ---------- */

function StatCard({ title, value }) {
  return (
    <div className="bg-white border rounded-lg shadow p-6">
      <p className="text-gray-600 text-sm">{title}</p>
      <h3 className="text-2xl font-bold">{value}</h3>
    </div>
  );
}

function OrderItem({ id, user, price }) {
  return (
    <div className="flex justify-between items-center border-b py-2 last:border-none">
      <div>
        <p className="font-medium">{id}</p>
        <p className="text-sm text-gray-500">{user}</p>
      </div>
      <span className="font-semibold">{price}</span>
    </div>
  );
}
