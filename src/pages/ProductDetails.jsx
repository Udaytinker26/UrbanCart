import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find(
          (item) => item.id == id
        );
        setProduct(found);
      });
  }, [id]);

  if (!product) return <p className="p-5">Loading...</p>;

  const addToCart = () => {
    let cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    alert("Added to Cart 😎");
  };

  return (
    <div className="p-5 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8 bg-white rounded-xl shadow p-5">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-96 object-cover rounded"
        />

        <div>
          <h1 className="text-3xl font-bold mb-4">
            {product.name}
          </h1>

          <p className="text-2xl text-green-600 font-bold mb-4">
            ₹{product.price}
          </p>

          <p className="text-gray-600 mb-6">
            High quality product with premium design and best performance.
          </p>

          <div className="flex gap-3">
            <button
              onClick={addToCart}
              className="bg-black text-white px-5 py-3 rounded"
            >
              Add to Cart
            </button>

            <button
              onClick={() => {
                localStorage.setItem(
                  "buyNow",
                  JSON.stringify([product])
                );
                window.location.href = "/payment";
              }}
              className="bg-green-600 text-white px-5 py-3 rounded"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;