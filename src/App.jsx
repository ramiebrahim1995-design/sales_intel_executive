import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import LeadDatabase from './pages/LeadDatabase'
import EmailSequences from './pages/EmailSequences'
import TrainingDirectory from './pages/TrainingDirectory'
import Settings from './pages/Settings'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <Router>
      <div className="flex h-screen bg-dark-950">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

        {/* Main Content */}
        <main className={`flex-1 overflow-auto transition-all duration-300 ${sidebarOpen ? 'mr-64' : 'mr-20'}`}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/leads" element={<LeadDatabase />} />
            <Route path="/sequences" element={<EmailSequences />} />
            <Route path="/training" element={<TrainingDirectory />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
      <Analytics />
    </Router>
  )
}
