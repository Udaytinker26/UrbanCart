import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
function Payment() {
  const [items, setItems] = useState([]);
  const [method, setMethod] = useState("COD");
  const navigate = useNavigate();
  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("buyNow")) || [];
    setItems(data);
  }, []);
  const total = items.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );
  const payNow = () => {
    alert(`Payment Successful via ${method} 😎🔥`);
    localStorage.removeItem("buyNow");
    navigate("/shop");
  };
  return (
    <div className="p-5 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Payment
      </h1>
      <div className="bg-white shadow rounded-xl p-5 space-y-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex justify-between border-b pb-2"
          >
            <span>{item.name}</span>
            <span>₹{item.price}</span>
          </div>
        ))}
        <h2 className="text-xl font-bold">
          Total: ₹{total}
        </h2>
        <select
          className="w-full border p-2 rounded"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        >
          <option>COD</option>
          <option>UPI</option>
          <option>Card</option>
        </select>
        <button
          onClick={payNow}
          className="w-full bg-black text-white py-3 rounded"
        >
          Pay Now
        </button>
      </div>
    </div>
  );
}
export default Payment;
