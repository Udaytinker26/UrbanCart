import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
 
function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
 
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        // Pehla product ka structure dekho console mein
        console.log("First product structure:", data[0]);
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);
 
  const getProductId = (item) => {
    return item._id || item.id || item.productId || item.product_id;
  };
 
  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
 
    const productId = getProductId(product);
    const alreadyInCart = cart.some(
      (item) => String(getProductId(item)) === String(productId)
    );
 
    if (alreadyInCart) {
      alert("Already in cart! 🛒");
      return;
    }
 
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to Cart 😎");
  };
 
  if (loading) return <p className="p-5">Loading...</p>;
 
  if (products.length === 0)
    return <p className="p-5 text-red-500 font-semibold">No products found.</p>;
 
  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-6">Our Store</h1>
 
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {products.map((item, index) => (
          <div
            key={getProductId(item) || index}
            onClick={() => navigate(`/product/${getProductId(item)}`)}
            className="bg-white rounded-xl shadow p-4 cursor-pointer hover:shadow-md transition"
          >
            <img
              src={item.image || "https://via.placeholder.com/300x200?text=No+Image"}
              alt={item.name}
              className="w-full h-40 object-cover rounded mb-3"
            />
 
            <h2 className="font-semibold line-clamp-2">{item.name}</h2>
 
            <p className="text-green-600 font-bold my-2">₹{item.price}</p>
 
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(item);
              }}
              className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition"
            >
              Add to Cart
            </button>
 
            <button
              onClick={(e) => {
                e.stopPropagation();
                localStorage.setItem("buyNow", JSON.stringify([item]));
                navigate("/payment");
              }}
              className="w-full mt-2 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
 
export default Shop;