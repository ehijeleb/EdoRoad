import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { HardHat, Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname ?? '/'

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  function handle(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setError('')
  }

  function submit(e) {
    e.preventDefault()
    setLoading(true)
    const result = login(form.email.trim(), form.password)
    setLoading(false)
    if (result.error) { setError(result.error); return }
    navigate(from, { replace: true })
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-md border border-gray-100 p-8 space-y-6">
        {/* Logo */}
        <div className="text-center space-y-1">
          <div className="flex justify-center">
            <div className="bg-edo-green p-3 rounded-2xl">
              <HardHat className="w-7 h-7 text-edo-gold" />
            </div>
          </div>
          <h1 className="text-xl font-bold text-gray-900 mt-3">EdoRoads</h1>
          <p className="text-xs text-gray-500">Edo State Ministry of Works — Construction Tracker</p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Email address</label>
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handle}
              placeholder="you@edoworks.gov.ng"
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-edo-green/40"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Password</label>
            <div className="relative">
              <input
                name="password"
                type={showPw ? 'text' : 'password'}
                required
                value={form.password}
                onChange={handle}
                placeholder="••••••••"
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm pr-10 focus:outline-none focus:ring-2 focus:ring-edo-green/40"
              />
              <button
                type="button"
                onClick={() => setShowPw(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-edo-green text-white rounded-xl py-2.5 text-sm font-semibold hover:bg-edo-dark transition-colors disabled:opacity-60"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        {/* Demo hint */}
        <div className="text-xs text-gray-400 bg-gray-50 rounded-xl p-3 space-y-1">
          <p className="font-medium text-gray-500">Demo credentials</p>
          <p>Admin: <span className="font-mono">admin@edoworks.gov.ng</span> / <span className="font-mono">admin123</span></p>
          <p>Viewer: <span className="font-mono">officer@edoworks.gov.ng</span> / <span className="font-mono">officer123</span></p>
        </div>
      </div>
    </div>
  )
}
