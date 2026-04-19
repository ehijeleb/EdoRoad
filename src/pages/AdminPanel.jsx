import { useState } from 'react'
import { useRoads } from '../context/RoadsContext'
import { STATUS } from '../data/roads'
import StatusBadge from '../components/StatusBadge'
import ProgressBar from '../components/ProgressBar'
import { Pencil, X, Check, PlusCircle, ShieldCheck } from 'lucide-react'

const STATUS_OPTIONS = Object.values(STATUS)

function EditRoadModal({ road, onSave, onClose }) {
  const [form, setForm] = useState({
    name: road.name,
    contractor: road.contractor,
    lga: road.lga,
    status: road.status,
    progress: road.progress,
    budget: road.budget,
    spent: road.spent,
    startDate: road.startDate,
    expectedEnd: road.expectedEnd,
    description: road.description,
  })
  const [newUpdate, setNewUpdate] = useState('')

  function field(key) {
    return {
      value: form[key],
      onChange: e => setForm(f => ({ ...f, [key]: e.target.value })),
    }
  }

  function save() {
    onSave({
      ...form,
      progress: Number(form.progress),
      budget: Number(form.budget),
      spent: Number(form.spent),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <h2 className="font-bold text-gray-900">Edit Project</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Name */}
          <div>
            <label className="label">Project Name</label>
            <input className="input" {...field('name')} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Contractor</label>
              <input className="input" {...field('contractor')} />
            </div>
            <div>
              <label className="label">LGA</label>
              <input className="input" {...field('lga')} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Start Date</label>
              <input type="date" className="input" {...field('startDate')} />
            </div>
            <div>
              <label className="label">Expected Completion</label>
              <input type="date" className="input" {...field('expectedEnd')} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Status</label>
              <select className="input" {...field('status')}>
                {STATUS_OPTIONS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Progress (%)</label>
              <input type="number" min="0" max="100" className="input" {...field('progress')} />
              <div className="mt-2">
                <ProgressBar value={Number(form.progress)} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Total Budget (₦)</label>
              <input type="number" className="input" {...field('budget')} />
            </div>
            <div>
              <label className="label">Amount Spent (₦)</label>
              <input type="number" className="input" {...field('spent')} />
            </div>
          </div>

          <div>
            <label className="label">Description</label>
            <textarea rows={3} className="input resize-none" {...field('description')} />
          </div>

          {/* Add update note */}
          <div>
            <label className="label">Add Update Note</label>
            <div className="flex gap-2">
              <input
                className="input flex-1"
                placeholder="Describe latest site activity…"
                value={newUpdate}
                onChange={e => setNewUpdate(e.target.value)}
              />
              <button
                type="button"
                onClick={() => { if (newUpdate.trim()) { onSave({ __addUpdate: newUpdate.trim() }); setNewUpdate('') } }}
                className="flex-shrink-0 bg-edo-green text-white rounded-xl px-3 py-2 text-sm hover:bg-edo-dark transition-colors flex items-center gap-1"
              >
                <PlusCircle className="w-4 h-4" /> Add
              </button>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3 sticky bottom-0 bg-white">
          <button onClick={onClose} className="px-4 py-2 text-sm rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50">
            Cancel
          </button>
          <button
            onClick={save}
            className="px-5 py-2 text-sm rounded-xl bg-edo-green text-white font-semibold hover:bg-edo-dark transition-colors flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" /> Save changes
          </button>
        </div>
      </div>
    </div>
  )
}

export default function AdminPanel() {
  const { roads, updateRoad, addUpdate } = useRoads()
  const [editing, setEditing] = useState(null)
  const [saved, setSaved] = useState(null)

  function handleSave(patch) {
    if (patch.__addUpdate) {
      addUpdate(editing.id, patch.__addUpdate)
    } else {
      updateRoad(editing.id, patch)
      setEditing(null)
      setSaved(editing.id)
      setTimeout(() => setSaved(null), 2500)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center gap-3">
        <ShieldCheck className="w-6 h-6 text-edo-green" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-gray-500 text-sm mt-0.5">Edit project data, update progress and add field notes.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-5 py-3 font-semibold text-gray-600">Project</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Status</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Progress</th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Contractor</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {roads.map(r => (
              <tr key={r.id} className={`hover:bg-gray-50 transition-colors ${saved === r.id ? 'bg-green-50' : ''}`}>
                <td className="px-5 py-4">
                  <p className="font-medium text-gray-900 leading-snug">{r.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{r.lga}</p>
                  <div className="md:hidden mt-1"><StatusBadge status={r.status} /></div>
                </td>
                <td className="px-4 py-4 hidden md:table-cell">
                  <StatusBadge status={r.status} />
                </td>
                <td className="px-4 py-4 hidden lg:table-cell">
                  <div className="flex items-center gap-2 w-32">
                    <ProgressBar value={r.progress} />
                    <span className="text-xs text-gray-500 w-8 flex-shrink-0">{r.progress}%</span>
                  </div>
                </td>
                <td className="px-4 py-4 hidden lg:table-cell text-gray-600">{r.contractor}</td>
                <td className="px-4 py-4 text-right">
                  {saved === r.id
                    ? <span className="text-xs text-green-600 font-medium flex items-center justify-end gap-1"><Check className="w-3.5 h-3.5" /> Saved</span>
                    : <button
                        onClick={() => setEditing(r)}
                        className="flex items-center gap-1.5 text-xs font-medium text-edo-green hover:text-edo-dark transition-colors ml-auto"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <EditRoadModal
          road={editing}
          onSave={handleSave}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  )
}
