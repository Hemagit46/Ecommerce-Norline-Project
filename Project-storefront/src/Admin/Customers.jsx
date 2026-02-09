export default function Customers() {
  const customers = [
    { id: 1, name: "Rahul", email: "rahul@gmail.com", orders: 5 },
    { id: 2, name: "Ajay", email: "ajay@gmail.com", orders: 3 },
    { id: 3, name: "Kiran", email: "kiran@gmail.com", orders: 7 },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
      <h2 className="text-xl font-semibold mb-4 text-black">Customers</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="py-3 px-4 text-left text-gray-700 font-medium">
                Name
              </th>
              <th className="py-3 px-4 text-left text-gray-700 font-medium">
                Email
              </th>
              <th className="py-3 px-4 text-left text-gray-700 font-medium">
                Total Orders
              </th>
            </tr>
          </thead>

          <tbody>
            {customers.map((c) => (
              <tr
                key={c.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="py-3 px-4 text-black">{c.name}</td>
                <td className="py-3 px-4 text-gray-700">{c.email}</td>
                <td className="py-3 px-4 font-medium text-black">
                  {c.orders}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
