import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { RoadsProvider } from './context/RoadsContext'
import { RequireAuth, RequireAdmin } from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import RoadsList from './pages/RoadsList'
import RoadDetail from './pages/RoadDetail'
import MapView from './pages/MapView'
import Login from './pages/Login'
import AdminPanel from './pages/AdminPanel'

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pb-12">{children}</main>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <RoadsProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/" element={<RequireAuth><Layout><Dashboard /></Layout></RequireAuth>} />
          <Route path="/roads" element={<RequireAuth><Layout><RoadsList /></Layout></RequireAuth>} />
          <Route path="/roads/:id" element={<RequireAuth><Layout><RoadDetail /></Layout></RequireAuth>} />
          <Route path="/map" element={<RequireAuth><Layout><MapView /></Layout></RequireAuth>} />
          <Route path="/admin" element={<RequireAdmin><Layout><AdminPanel /></Layout></RequireAdmin>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </RoadsProvider>
    </AuthProvider>
  )
}
