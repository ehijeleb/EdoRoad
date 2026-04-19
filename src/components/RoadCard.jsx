import { Link } from 'react-router-dom'
import { MapPin, Calendar, ChevronRight } from 'lucide-react'
import StatusBadge from './StatusBadge'
import ProgressBar from './ProgressBar'

function fmt(n) {
  return '₦' + (n / 1_000_000_000).toFixed(2) + 'B'
}

export default function RoadCard({ road }) {
  return (
    <Link
      to={`/roads/${road.id}`}
      className="block bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-edo-green/30 transition-all p-5 group"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-semibold text-gray-900 leading-snug group-hover:text-edo-green transition-colors">
          {road.name}
        </h3>
        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-edo-green flex-shrink-0 mt-1 transition-colors" />
      </div>

      <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4">
        <span className="flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5" /> {road.lga}
        </span>
        <span className="flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" /> Due {road.expectedEnd}
        </span>
      </div>

      <div className="flex items-center justify-between mb-2">
        <StatusBadge status={road.status} />
        <span className="text-sm font-semibold text-gray-700">{road.progress}%</span>
      </div>

      <ProgressBar value={road.progress} />

      <div className="flex justify-between text-xs text-gray-400 mt-3">
        <span>Budget: {fmt(road.budget)}</span>
        <span>Spent: {fmt(road.spent)}</span>
      </div>
    </Link>
  )
}
