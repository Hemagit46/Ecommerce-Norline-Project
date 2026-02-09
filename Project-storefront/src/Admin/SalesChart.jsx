import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
} from "recharts";

/* ---------- Chart Data ---------- */

const data = [
  { month: "Jan", revenue: 30000, order: 25000 },
  { month: "Feb", revenue: 12000, order: 10000 },
  { month: "Mar", revenue: 35000, order: 30000 },
  { month: "Apr", revenue: 32000, order: 27000 },
  { month: "May", revenue: 25000, order: 26000 },
  { month: "Jun", revenue: 45000, order: 38000 },
  { month: "Jul", revenue: 40000, order: 35000 },
  { month: "Aug", revenue: 28000, order: 24000 },
  { month: "Sep", revenue: 33000, order: 29000 },
  { month: "Oct", revenue: 41000, order: 31000 },
  { month: "Nov", revenue: 50000, order: 37000 },
  { month: "Dec", revenue: 43000, order: 40000 },
];


const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const revenue = payload.find(
      (p) => p.dataKey === "revenue"
    )?.value;

    let bgColor = "#fff";

    if (revenue < 15000) bgColor = "#ff4d4d"; 
    else if (revenue >= 50000) bgColor = "#28a745"; 

    return (
      <div
        style={{
          backgroundColor: bgColor,
          padding: "10px",
          border: "1px solid #ccc",
          color: "#000",
        }}
      >
        <p><b>{payload[0].payload.month}</b></p>
        <p>Orders : {payload[0].payload.order}</p>
        <p>Revenue : ₹{payload[0].payload.revenue}</p>
      </div>
    );
  }

  return null;
};

/* ---------- Main Component ---------- */

export default function SalesChart() {
  return (
    <div className="bg-white border border-gray-300 rounded-lg p-6 shadow-md">

      <h3 className="text-xl font-semibold mb-4 text-black">
        Revenue Report
      </h3>

      <ResponsiveContainer width="100%" height={300}>

        <BarChart data={data}>

          <CartesianGrid stroke="#ddd" strokeDasharray="3 3" />

          <XAxis
            dataKey="month"
            stroke="#000"
            tick={{ fill: "#000" }}
          />

          <YAxis
            stroke="#000"
            tick={{ fill: "#000" }}
          />

          <Tooltip content={<CustomTooltip />} />

          <Legend />

          {/* Revenue Bar */}
          <Bar dataKey="revenue" name="Revenue">

            {data.map((entry, index) => {
              let fillColor = "#000";

              if (entry.revenue < 15000)
                fillColor = "#ff4d4d";

              else if (entry.revenue >= 50000)
                fillColor = "#28a745";

              return (
                <Cell
                  key={`cell-${index}`}
                  fill={fillColor}
                />
              );
            })}

          </Bar>

          {/* Orders Line */}
          <Line
            type="monotone"
            dataKey="order"
            stroke="#555"
            strokeWidth={2}
            name="Orders"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}
