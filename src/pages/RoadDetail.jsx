import { useParams, Link } from 'react-router-dom'
import { useRoads } from '../context/RoadsContext'
import StatusBadge from '../components/StatusBadge'
import ProgressBar from '../components/ProgressBar'
import { ArrowLeft, MapPin, Calendar, User, Banknote, ClipboardList } from 'lucide-react'

function fmt(n) {
  return '₦' + n.toLocaleString('en-NG')
}

export default function RoadDetail() {
  const { id } = useParams()
  const { roads } = useRoads()
  const road = roads.find(r => r.id === Number(id))

  if (!road) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-400 text-lg">Project not found.</p>
        <Link to="/roads" className="mt-4 inline-block text-edo-green hover:underline text-sm">← Back to all roads</Link>
      </div>
    )
  }

  const budgetUsed = road.budget > 0 ? ((road.spent / road.budget) * 100).toFixed(0) : 0

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <Link to="/roads" className="inline-flex items-center gap-1.5 text-sm text-edo-green hover:underline font-medium">
        <ArrowLeft className="w-4 h-4" /> Back to all projects
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-xl font-bold text-gray-900 leading-snug">{road.name}</h1>
          <StatusBadge status={road.status} />
        </div>

        <p className="text-gray-600 text-sm">{road.description}</p>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-start gap-2 text-gray-600">
            <MapPin className="w-4 h-4 mt-0.5 text-edo-green flex-shrink-0" />
            <div><p className="text-xs text-gray-400">LGA</p><p>{road.lga}</p></div>
          </div>
          <div className="flex items-start gap-2 text-gray-600">
            <User className="w-4 h-4 mt-0.5 text-edo-green flex-shrink-0" />
            <div><p className="text-xs text-gray-400">Contractor</p><p>{road.contractor}</p></div>
          </div>
          <div className="flex items-start gap-2 text-gray-600">
            <Calendar className="w-4 h-4 mt-0.5 text-edo-green flex-shrink-0" />
            <div><p className="text-xs text-gray-400">Start Date</p><p>{road.startDate}</p></div>
          </div>
          <div className="flex items-start gap-2 text-gray-600">
            <Calendar className="w-4 h-4 mt-0.5 text-edo-green flex-shrink-0" />
            <div><p className="text-xs text-gray-400">Expected Completion</p><p>{road.expectedEnd}</p></div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-3">
        <h2 className="font-semibold text-gray-800 flex items-center gap-2">
          <ClipboardList className="w-4 h-4 text-edo-green" /> Construction Progress
        </h2>
        <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
          <span>Overall Completion</span>
          <span>{road.progress}%</span>
        </div>
        <ProgressBar value={road.progress} />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
        <h2 className="font-semibold text-gray-800 flex items-center gap-2">
          <Banknote className="w-4 h-4 text-edo-green" /> Budget Utilisation
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs text-gray-400 mb-1">Total Budget</p>
            <p className="text-lg font-bold text-gray-900">{fmt(road.budget)}</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs text-gray-400 mb-1">Amount Spent</p>
            <p className="text-lg font-bold text-edo-green">{fmt(road.spent)}</p>
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Budget used</span><span>{budgetUsed}%</span>
          </div>
          <ProgressBar value={Number(budgetUsed)} />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-semibold text-gray-800 mb-4">Project Updates</h2>
        <ol className="relative border-l-2 border-edo-green/20 space-y-6 ml-2">
          {road.updates.map((u, i) => (
            <li key={i} className="pl-5 relative">
              <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-edo-green border-2 border-white shadow-sm" />
              <p className="text-xs text-gray-400 mb-0.5">{u.date}</p>
              <p className="text-sm text-gray-700">{u.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
