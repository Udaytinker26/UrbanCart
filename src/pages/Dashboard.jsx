import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
function Dashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalValue: 0,
    avgPrice: 0,
    highestPrice: 0,
  });
  useEffect(() => {
    fetch("http://localhost:5000/api/stats")
      .then((res) => res.json())
      .then((data) => setStats(data));
  }, []);
  const chartData = [
    { month: "Jan", sales: 12000 },
    { month: "Feb", sales: 18000 },
    { month: "Mar", sales: 15000 },
    { month: "Apr", sales: 22000 },
    { month: "May", sales: 19000 },
    { month: "Jun", sales: 26000 },
  ];
  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard Overview</h1>
        <p className="text-gray-500 text-sm">
          Welcome back, here is your store summary.
        </p>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Total Products</p>
          <h2 className="text-2xl font-bold">{stats.totalProducts}</h2>
        </div>
        <div className="bg-white p-5 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Inventory Value</p>
          <h2 className="text-2xl font-bold">₹{stats.totalValue}</h2>
        </div>
        <div className="bg-white p-5 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Avg Price</p>
          <h2 className="text-2xl font-bold">
            ₹{Math.round(stats.avgPrice || 0)}
          </h2>
        </div>
        <div className="bg-white p-5 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Highest Price</p>
          <h2 className="text-2xl font-bold">₹{stats.highestPrice}</h2>
        </div>
      </div>
      {/* Chart + Activity */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow border p-5">
          <h2 className="text-lg font-semibold mb-4">
            Monthly Sales
          </h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sales" fill="#111827" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        {/* Quick Panel */}
        <div className="bg-white rounded-xl shadow border p-5">
          <h2 className="text-lg font-semibold mb-4">
            Quick Info
          </h2>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="border-b pb-2">
              12 New products added this month
            </div>
            <div className="border-b pb-2">
              8 Orders pending
            </div>
            <div className="border-b pb-2">
              3 Low stock alerts
            </div>
            <div>
              Revenue growing steadily 📈
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Dashboard;