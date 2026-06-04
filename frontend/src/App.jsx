import React, { useState, useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { LayoutDashboard, ShieldAlert, Radar, FileText, Shield, Menu, X } from 'lucide-react'
import { getApiUrl } from './api.js'
import Dashboard from './pages/Dashboard.jsx'
import AlertCenter from './pages/AlertCenter.jsx'
import ThreatIntelligence from './pages/ThreatIntelligence.jsx'
import IncidentReports from './pages/IncidentReports.jsx'

const NAV = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/alerts', label: 'Alerts', icon: ShieldAlert },
  { path: '/threat-intel', label: 'Threat Intel', icon: Radar },
  { path: '/incident-reports', label: 'Incidents', icon: FileText },
]

export default function App() {
  const loc = useLocation()
  const [online, setOnline] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const chk = async () => {
      try { const r = await fetch(`${getApiUrl()}/health`); setOnline(r.ok) }
      catch { setOnline(false) }
    }
    chk(); const id = setInterval(chk, 30000); return () => clearInterval(id)
  }, [])
  useEffect(() => { setMobileOpen(false) }, [loc.pathname])

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          {/* Brand */}
          <Link to="/" className="topbar-brand">
            <span className="brand-icon"><Shield size={15} /></span>
            <span className="brand-name">SENTINELAI</span>
            <span className="brand-badge">PRO</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="topbar-nav">
            {NAV.map(({ path, label }) => (
              <Link key={path} to={path} className={`topbar-link${loc.pathname === path ? ' active' : ''}`}>
                {label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="topbar-right">
            <div className="topbar-status">
              <span className={`status-dot${online === false ? ' offline' : ''}`} />
              <span>{online === null ? '...' : online ? 'Online' : 'Offline'}</span>
            </div>
            <button className="topbar-cta" onClick={() => window.open(`${getApiUrl()}/docs`, '_blank')}>
              Open API docs →
            </button>
          </div>

          {/* Mobile toggle */}
          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="mobile-nav">
            {NAV.map(({ path, label, icon: I }) => (
              <Link key={path} to={path} className={`mobile-link${loc.pathname === path ? ' active' : ''}`}>
                <I size={16} />{label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <main className="page-container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/alerts" element={<AlertCenter />} />
          <Route path="/threat-intel" element={<ThreatIntelligence />} />
          <Route path="/incident-reports" element={<IncidentReports />} />
        </Routes>
      </main>
    </div>
  )
}
