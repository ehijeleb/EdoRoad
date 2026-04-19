export default function StatCard({ label, value, sub, accent }) {
  return (
    <div className={`bg-white rounded-2xl shadow-sm border p-5 ${accent ? 'border-l-4 border-l-edo-green' : 'border-gray-100'}`}>
      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  )
}
