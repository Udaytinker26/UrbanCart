import { Link, useLocation } from "react-router-dom";
function Sidebar(){
    const location = useLocation();
    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        window.location.href = "/login";
    };
    const menu = [
        { name: "Dashboard", path: "/" },
        { name: "Products", path: "/products" },
        { name: "Orders", path: "/orders" },
        { name: "Customers", path: "/customers" },
        { name: "Shop", path: "/shop" },
        { name: "Cart", path: "/cart" },
        { name: "Checkout", path: "/checkout" },
        { name: "Payment", path: "/payment" }
    ]
  return (
  <div className="fixed top-0 left-0 w-60 bg-slate-900 text-black h-screen p-5 flex flex-col z-50">
    <h1 className="text-2xl font-bold mb-6 text-white">My Admin</h1>
    <div className="space-y-2 flex-1">
      {menu.map((item, index) => (
        <Link
          key={index}
          to={item.path}
          className={`block px-4 py-2 rounded transition ${
            location.pathname === item.path
              ? "bg-white text-black"
              : "hover:bg-slate-800 text-gray-300"
          }`}>
          {item.name}
        </Link>
      ))}
    </div>
    <div className="flex items-center gap-3 mt-auto pt-4 border-t border-slate-700">
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded-lg">
        Logout
      </button>
      <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
        U
      </div>
    </div>
  </div>
 );
}
export default Sidebar;