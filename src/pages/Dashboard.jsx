import { Link } from 'react-router-dom'
import { STATUS } from '../data/roads'
import { useRoads } from '../context/RoadsContext'
import StatCard from '../components/StatCard'
import RoadCard from '../components/RoadCard'
import { ArrowRight } from 'lucide-react'

function fmtBillion(n) {
  return '₦' + (n / 1_000_000_000).toFixed(1) + 'B'
}

export default function Dashboard() {
  const { roads } = useRoads()

  const stats = {
    total: roads.length,
    inProgress: roads.filter(r => r.status === STATUS.IN_PROGRESS).length,
    completed: roads.filter(r => r.status === STATUS.COMPLETED).length,
    onHold: roads.filter(r => r.status === STATUS.ON_HOLD).length,
    planning: roads.filter(r => r.status === STATUS.PLANNING).length,
    totalBudget: roads.reduce((s, r) => s + r.budget, 0),
    totalSpent: roads.reduce((s, r) => s + r.spent, 0),
  }

  const recent = roads.filter(r => r.status === STATUS.IN_PROGRESS).slice(0, 3)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div>
        <p className="text-xs uppercase tracking-widest text-edo-green font-semibold mb-1">Edo State Ministry of Works</p>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Road Construction Tracker</h1>
        <p className="text-gray-500 mt-1 text-sm">Live overview of all active road projects across Edo State.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Projects" value={stats.total} accent />
        <StatCard label="In Progress" value={stats.inProgress} sub={`${stats.planning} planning`} />
        <StatCard label="Completed" value={stats.completed} sub="This cycle" />
        <StatCard label="On Hold" value={stats.onHold} sub="Awaiting funds" />
      </div>

      <div className="bg-edo-green text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-white/70 mb-1">Total Portfolio Budget</p>
          <p className="text-3xl font-bold">{fmtBillion(stats.totalBudget)}</p>
        </div>
        <div className="sm:text-right">
          <p className="text-xs uppercase tracking-widest text-white/70 mb-1">Total Expended</p>
          <p className="text-3xl font-bold text-edo-gold">{fmtBillion(stats.totalSpent)}</p>
          <p className="text-xs text-white/60 mt-1">
            {((stats.totalSpent / stats.totalBudget) * 100).toFixed(0)}% of budget utilised
          </p>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Active Projects</h2>
          <Link to="/roads" className="flex items-center gap-1 text-sm text-edo-green font-medium hover:underline">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recent.map(r => <RoadCard key={r.id} road={r} />)}
        </div>
      </div>
    </div>
  )
}
