function Customers() {
  const users = ["Uday", "Aman", "Rahul", "Priya"];
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h2 className="text-lg font-semibold mb-4">Customers</h2>
      {users.map((user, index) => (
        <p key={index} className="border-b py-2">{user}</p>
      ))}
    </div>
  );
}
export default Customers;