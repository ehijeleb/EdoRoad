import { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { Link } from 'react-router-dom'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { roads, STATUS } from '../data/roads'
import StatusBadge from '../components/StatusBadge'
import ProgressBar from '../components/ProgressBar'

// Fix leaflet default marker icon paths broken by bundlers
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const markerColor = {
  [STATUS.IN_PROGRESS]: '#EAB308',
  [STATUS.PLANNING]:    '#3B82F6',
  [STATUS.ON_HOLD]:     '#EF4444',
  [STATUS.COMPLETED]:   '#22C55E',
}

function coloredIcon(status) {
  const color = markerColor[status] ?? '#6B7280'
  const svg = encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36">
      <path fill="${color}" stroke="white" stroke-width="1.5"
        d="M12 0C5.373 0 0 5.373 0 12c0 8 12 24 12 24S24 20 24 12C24 5.373 18.627 0 12 0z"/>
      <circle cx="12" cy="12" r="5" fill="white"/>
    </svg>`)
  return L.divIcon({
    className: '',
    html: `<img src="data:image/svg+xml,${svg}" width="24" height="36" />`,
    iconSize: [24, 36],
    iconAnchor: [12, 36],
    popupAnchor: [0, -36],
  })
}

const legend = [
  { label: 'In Progress', color: '#EAB308' },
  { label: 'Planning',    color: '#3B82F6' },
  { label: 'On Hold',     color: '#EF4444' },
  { label: 'Completed',   color: '#22C55E' },
]

export default function MapView() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Map View</h1>
        <p className="text-gray-500 text-sm mt-1">All road projects plotted across Edo State.</p>
      </div>

      <div className="flex flex-wrap gap-3 text-xs font-medium">
        {legend.map(l => (
          <span key={l.label} className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full inline-block" style={{ background: l.color }} />
            {l.label}
          </span>
        ))}
      </div>

      <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100" style={{ height: '520px' }}>
        <MapContainer
          center={[6.5, 5.9]}
          zoom={8}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {roads.map(road => (
            <Marker
              key={road.id}
              position={road.coords}
              icon={coloredIcon(road.status)}
              eventHandlers={{ click: () => setSelected(road) }}
            >
              <Popup>
                <div className="text-sm space-y-1 min-w-[180px]">
                  <p className="font-semibold leading-snug">{road.name}</p>
                  <p className="text-gray-500 text-xs">{road.lga}</p>
                  <div className="pt-1">
                    <ProgressBar value={road.progress} />
                    <p className="text-xs text-gray-500 mt-1">{road.progress}% complete</p>
                  </div>
                  <Link
                    to={`/roads/${road.id}`}
                    className="block text-center text-xs mt-2 bg-edo-green text-white rounded px-2 py-1 hover:bg-edo-dark transition-colors"
                  >
                    View details
                  </Link>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Side card for selected */}
      {selected && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1 space-y-1">
            <p className="font-semibold text-gray-900">{selected.name}</p>
            <p className="text-xs text-gray-500">{selected.lga} · {selected.contractor}</p>
            <StatusBadge status={selected.status} />
          </div>
          <div className="sm:w-48 space-y-1">
            <div className="flex justify-between text-xs text-gray-500">
              <span>Progress</span><span>{selected.progress}%</span>
            </div>
            <ProgressBar value={selected.progress} />
          </div>
          <Link
            to={`/roads/${selected.id}`}
            className="text-sm bg-edo-green text-white px-4 py-2 rounded-xl hover:bg-edo-dark transition-colors text-center"
          >
            View details
          </Link>
        </div>
      )}
    </div>
  )
}
