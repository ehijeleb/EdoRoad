import { useState } from 'react'
import { STATUS } from '../data/roads'
import { useRoads } from '../context/RoadsContext'
import RoadCard from '../components/RoadCard'
import { Search } from 'lucide-react'

const ALL = 'All'
const filters = [ALL, STATUS.IN_PROGRESS, STATUS.PLANNING, STATUS.ON_HOLD, STATUS.COMPLETED]

export default function RoadsList() {
  const { roads } = useRoads()
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState(ALL)

  const filtered = roads.filter(r => {
    const matchesStatus = activeFilter === ALL || r.status === activeFilter
    const q = search.toLowerCase()
    const matchesSearch = !q || r.name.toLowerCase().includes(q) || r.lga.toLowerCase().includes(q)
    return matchesStatus && matchesSearch
  })

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">All Road Projects</h1>
        <p className="text-gray-500 text-sm mt-1">Edo State — {roads.length} projects total</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search by name or LGA…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-edo-green/40"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              activeFilter === f
                ? 'bg-edo-green text-white border-edo-green'
                : 'bg-white text-gray-600 border-gray-200 hover:border-edo-green'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-400 py-16">No projects match your search.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(r => <RoadCard key={r.id} road={r} />)}
        </div>
      )}
    </div>
  )
}
