function StatCard({ title, value, icon, color }) {
    return (
        <div className="bg-white p-4 rounded-lg shadow">
            <p className="text-sm text-gray-500">{title}</p>
            <h2 className={`text-2xl font-bold mt-2 ${color}`}>{value}</h2>
        </div>
    )
}
export default StatCard;