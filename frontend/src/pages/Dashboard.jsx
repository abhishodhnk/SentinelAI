import React, { useEffect, useState } from 'react'
import { getApiUrl } from '../api.js'

export default function Dashboard() {
  const [health, setHealth] = useState(null)
  const [summary, setSummary] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const run = async () => {
      try {
        setError('')
        const [healthResp, summaryResp] = await Promise.all([
          fetch(`${getApiUrl()}/health`),
          fetch(`${getApiUrl()}/summary`)
        ])
        setHealth(await healthResp.json())
        setSummary(await summaryResp.json())
      } catch (e) {
        setError(String(e?.message || e))
      }
    }

    run()
  }, [])

  return (
    <>
      <h1>Dashboard</h1>
      <div className="card">
        <div><strong>API Health</strong></div>
        {error ? <div>{error}</div> : <pre>{JSON.stringify(health, null, 2)}</pre>}
      </div>

      <div className="card">
        <div><strong>Active Alerts</strong></div>
        <div>{summary ? summary.active_alerts : '(loading)'}</div>
      </div>

      <div className="card">
        <div><strong>Active Incidents</strong></div>
        <div>{summary ? summary.active_incidents : '(loading)'}</div>
      </div>

      <div className="card">
        <div><strong>Threat Map</strong></div>
        <div>(placeholder)</div>
      </div>

      <div className="card">
        <div><strong>Severity Chart</strong></div>
        {summary ? <pre>{JSON.stringify(summary.alerts_by_severity, null, 2)}</pre> : <div>(loading)</div>}
      </div>
    </>
  )
}
