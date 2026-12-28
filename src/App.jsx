import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion, MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import ErrorBoundary from './components/ErrorBoundary'
import Dashboard from './pages/Dashboard'
import SystemAnalysis from './pages/SystemAnalysis'
import ServiceDecomposition from './pages/ServiceDecomposition'
import MigrationPlanning from './pages/MigrationPlanning'
import CloudArchitecture from './pages/CloudArchitecture'
import RiskAssessment from './pages/RiskAssessment'
import NotFound from './pages/NotFound'
import { AppProvider } from './context/AppContext'
import { useApp } from './hooks/useApp'

function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { hydrated } = useApp()

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-600">
        Loading saved plan...
      </div>
    )
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <div className="flex">
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <main className="flex-1 p-4 sm:p-6 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/system-analysis" element={<SystemAnalysis />} />
                <Route path="/service-decomposition" element={<ServiceDecomposition />} />
                <Route path="/migration-planning" element={<MigrationPlanning />} />
                <Route path="/cloud-architecture" element={<CloudArchitecture />} />
                <Route path="/risk-assessment" element={<RiskAssessment />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </motion.div>
          </main>
        </div>
      </div>
    </Router>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <MotionConfig reducedMotion="user">
          <AppShell />
        </MotionConfig>
      </AppProvider>
    </ErrorBoundary>
  )
}

export default App
