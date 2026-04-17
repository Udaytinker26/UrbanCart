function Orders() {
  const data = [
    { id: "#1001", customer: "Uday", total: "₹55,000", status: "Delivered" },
    { id: "#1002", customer: "Aman", total: "₹18,000", status: "Pending" },
    { id: "#1003", customer: "Rahul", total: "₹2,500", status: "Shipped" },
    { id: "#1004", customer: "Priya", total: "₹1,800", status: "Cancelled" },
  ];
  const getStatusStyle = (status) => {
    if (status === "Delivered") return "bg-grey-200 text-grey-500";
    if (status === "Pending") return "bg-grey-200 text-grey-500";
    if (status === "Shipped") return "bg-grey-200 text-grey-500";
    return "bg-grey-100 text-grey-700";
  };
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Orders</h2>
        <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-cyan-600">
          Export
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.id}</td>
                <td className="p-3">{item.customer}</td>
                <td className="p-3">{item.total}</td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${getStatusStyle(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="p-3">
                  <button className="text-black hover:underline mr-3">
                    View
                  </button>
                  <button className="text-black hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default Orders;