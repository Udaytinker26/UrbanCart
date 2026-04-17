import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
function Checkout() {
  const [cart, setCart] = useState([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    const items =
      JSON.parse(localStorage.getItem("cart")) || [];
    setCart(items);
  }, []);
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );
  const placeOrder = () => {
    if (!name || !address || !phone) {
      alert("Fill all fields");
      return;
    }
    localStorage.removeItem("cart");
    alert("Order Placed Successfully 😎🔥");
    navigate("/shop");
  };
  return (
    <div className="p-5 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <div className="bg-white rounded-xl shadow p-5 space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          className="w-full border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="  Address"
          className="w-full border py-6 rounded"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <input
          type="text"
          placeholder="Phone Number"
          className="w-full border p-2 rounded"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <div className="text-xl font-bold">
          Total: ₹{total}
        </div>
        <button
          onClick={placeOrder}
          className="w-full bg-black text-white py-3 rounded"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
export default Checkout;