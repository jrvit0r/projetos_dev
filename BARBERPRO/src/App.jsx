import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'

// Páginas
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Register from './pages/Register'
import ClientDashboard from './pages/ClientDashboard'
import BarberDashboard from './pages/BarberDashboard'
import AdminDashboard from './pages/AdminDashboard'
import ManageBarbers from './pages/ManageBarbers'
import BookingPage from './pages/BookingPage'
import PaymentPage from './pages/PaymentPage'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Verificar se há usuário logado no localStorage
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage user={user} />} />
        <Route 
          path="/login" 
          element={user ? <Navigate to={getDashboardPath(user.role)} /> : <Login onLogin={handleLogin} />} 
        />
        <Route 
          path="/register" 
          element={user ? <Navigate to={getDashboardPath(user.role)} /> : <Register onRegister={handleLogin} />} 
        />
        <Route 
          path="/client/dashboard" 
          element={user && user.role === 'client' ? <ClientDashboard user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/barber/dashboard" 
          element={user && user.role === 'barber' ? <BarberDashboard user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/admin/dashboard" 
          element={user && user.role === 'admin' ? <AdminDashboard user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/admin/manage-barbers" 
          element={user && user.role === 'admin' ? <ManageBarbers user={user} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/booking/:barberId" 
          element={user && user.role === 'client' ? <BookingPage user={user} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/payment/:bookingId" 
          element={user ? <PaymentPage user={user} /> : <Navigate to="/login" />} 
        />
      </Routes>
    </Router>
  )
}

function getDashboardPath(role) {
  switch (role) {
    case 'client':
      return '/client/dashboard'
    case 'barber':
      return '/barber/dashboard'
    case 'admin':
      return '/admin/dashboard'
    default:
      return '/'
  }
}

export default App

