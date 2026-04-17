import { useNavigate } from "react-router-dom";
function Header() {
  const navigate = useNavigate();
  return (
    <div className="bg-white border rounded-xl px-5 py-4 mb-5 flex justify-between items-center mt-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          UrbanCart Admin
        </h2>
        <p className="text-sm text-gray-500">
          Store Management Panel
        </p>
      </div>
    </div>
  );
}
export default Header;