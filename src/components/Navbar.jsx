import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, HardHat, LogOut, ShieldCheck, Map } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

  const links = [
    { to: '/', label: 'Dashboard' },
    { to: '/roads', label: 'All Roads' },
    { to: '/map', label: 'Map', icon: <Map className="w-3.5 h-3.5" /> },
    ...(isAdmin ? [{ to: '/admin', label: 'Admin', icon: <ShieldCheck className="w-3.5 h-3.5" /> }] : []),
  ]

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-edo-green text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg tracking-wide">
          <HardHat className="w-6 h-6 text-edo-gold" />
          <span>EdoRoads</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`flex items-center gap-1.5 hover:text-edo-gold transition-colors ${pathname === l.to ? 'text-edo-gold border-b-2 border-edo-gold pb-0.5' : ''}`}
            >
              {l.icon}{l.label}
            </Link>
          ))}
          {user && (
            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-white/20">
              <div className="text-right">
                <p className="text-xs font-semibold leading-tight">{user.name}</p>
                <p className="text-[10px] text-white/60 capitalize">{user.role}</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-xs text-white/70 hover:text-white transition-colors"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setOpen(o => !o)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-edo-dark px-4 pb-4 flex flex-col gap-3 text-sm font-medium">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={`py-2 border-b border-white/10 hover:text-edo-gold transition-colors flex items-center gap-2 ${pathname === l.to ? 'text-edo-gold' : ''}`}
            >
              {l.icon}{l.label}
            </Link>
          ))}
          {user && (
            <div className="pt-2 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold">{user.name}</p>
                <p className="text-[10px] text-white/50 capitalize">{user.role}</p>
              </div>
              <button onClick={handleLogout} className="flex items-center gap-1.5 text-xs text-white/70 hover:text-white">
                <LogOut className="w-4 h-4" /> Sign out
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}
