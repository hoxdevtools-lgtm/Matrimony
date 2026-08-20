import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toast from './components/Toast'
import Landing from './pages/Landing'
import Browse from './pages/Browse'
import ProfileDetail from './pages/ProfileDetail'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Messages from './pages/Messages'
import Plans from './pages/Plans'
import Compare from './pages/Compare'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/profile/:id" element={<ProfileDetail />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/compare" element={<Compare />} />
        </Routes>
      </main>
      <Footer />
      <Toast />
    </div>
  )
}
