import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'

import Dashboard from './pages/Dashboard.jsx'
import AlertCenter from './pages/AlertCenter.jsx'
import ThreatIntelligence from './pages/ThreatIntelligence.jsx'
import IncidentReports from './pages/IncidentReports.jsx'

export default function App() {
  return (
    <>
      <header>
        <nav>
          <strong>SentinelAI</strong>
          <Link to="/">Dashboard</Link>
          <Link to="/alerts">Alert Center</Link>
          <Link to="/threat-intel">Threat Intelligence</Link>
          <Link to="/incident-reports">Incident Reports</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/alerts" element={<AlertCenter />} />
          <Route path="/threat-intel" element={<ThreatIntelligence />} />
          <Route path="/incident-reports" element={<IncidentReports />} />
        </Routes>
      </main>
    </>
  )
}
