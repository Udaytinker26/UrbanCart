import { useEffect, useState } from "react";

function Cart() {
  const [cart, setCart] = useState([]);
  useEffect(() => {
    const items =
      JSON.parse(localStorage.getItem("cart")) || [];
    setCart(items);
  }, []);
  const removeItem = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );
  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item, index) => (
              <div
                key={index}
                className="bg-white shadow rounded-xl p-4 flex gap-4 items-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded"
                />

                <div className="flex-1">
                  <h2 className="font-semibold">
                    {item.name}
                  </h2>
                  <p className="text-green-600 font-bold">
                    ₹{item.price}
                  </p>
                </div>

                <button
                  onClick={() => removeItem(index)}
                  className="bg-red-500 text-white px-3 py-2 rounded"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-white p-5 rounded-xl shadow">
            <h2 className="text-xl font-bold">
              Total: ₹{total}
            </h2>
            <button className="mt-4 bg-black text-white px-5 py-2 rounded">
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
export default Cart;