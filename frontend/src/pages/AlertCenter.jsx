import React, { useEffect, useState } from 'react'
import { getApiUrl, postJson } from '../api.js'

function groupBySeverity(alerts) {
  const groups = { Critical: [], High: [], Medium: [], Low: [] }
  for (const alert of alerts) {
    const key = groups[alert.severity] ? alert.severity : 'Medium'
    groups[key].push(alert)
  }
  return groups
}

export default function AlertCenter() {
  const [alerts, setAlerts] = useState([])
  const [alertsError, setAlertsError] = useState('')

  const [newSeverity, setNewSeverity] = useState('Critical')
  const [newStatus, setNewStatus] = useState('Open')
  const [newDescription, setNewDescription] = useState('Multiple failed login attempts')
  const [newSourceIp, setNewSourceIp] = useState('192.168.1.15')

  const [eventId, setEventId] = useState('1001')
  const [sourceIp, setSourceIp] = useState('192.168.1.15')
  const [eventType, setEventType] = useState('Failed Login')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const loadAlerts = async () => {
    try {
      setAlertsError('')
      const resp = await fetch(`${getApiUrl()}/alerts`)
      const data = await resp.json()
      setAlerts(data)
    } catch (e) {
      setAlertsError(String(e?.message || e))
    }
  }

  useEffect(() => {
    loadAlerts()
  }, [])

  const createAlert = async () => {
    try {
      setAlertsError('')
      await postJson('/alerts', {
        severity: newSeverity,
        status: newStatus,
        description: newDescription,
        source_ip: newSourceIp
      })
      await loadAlerts()
    } catch (e) {
      setAlertsError(String(e?.message || e))
    }
  }

  const runTriage = async () => {
    try {
      setError('')
      setResult(null)
      const data = await postJson('/agents/triage', {
        event_id: Number(eventId),
        source_ip: sourceIp,
        event_type: eventType
      })
      setResult(data)
    } catch (e) {
      setError(String(e?.message || e))
    }
  }

  return (
    <>
      <h1>Alert Center</h1>

      <div className="card">
        <h3>Critical / Medium / Low Alerts</h3>
        <div className="row">
          <div>
            <label>severity</label>
            <select value={newSeverity} onChange={(e) => setNewSeverity(e.target.value)}>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div>
            <label>status</label>
            <input value={newStatus} onChange={(e) => setNewStatus(e.target.value)} />
          </div>
          <div>
            <label>source_ip</label>
            <input value={newSourceIp} onChange={(e) => setNewSourceIp(e.target.value)} />
          </div>
          <div>
            <label>description</label>
            <input value={newDescription} onChange={(e) => setNewDescription(e.target.value)} />
          </div>
          <div style={{ display: 'flex', alignItems: 'end' }}>
            <button onClick={createAlert}>Create alert</button>
            <button onClick={loadAlerts} style={{ marginLeft: 8 }}>Refresh</button>
          </div>
        </div>

        {alertsError ? <div style={{ marginTop: 12 }}>{alertsError}</div> : null}

        {(() => {
          const groups = groupBySeverity(alerts)
          return (
            <>
              <div style={{ marginTop: 12 }}>
                <strong>Critical</strong>
                {groups.Critical.length ? <pre>{JSON.stringify(groups.Critical, null, 2)}</pre> : <div>(none)</div>}
              </div>
              <div>
                <strong>Medium</strong>
                {groups.Medium.length ? <pre>{JSON.stringify(groups.Medium, null, 2)}</pre> : <div>(none)</div>}
              </div>
              <div>
                <strong>Low</strong>
                {groups.Low.length ? <pre>{JSON.stringify(groups.Low, null, 2)}</pre> : <div>(none)</div>}
              </div>
            </>
          )
        })()}
      </div>

      <div className="card">
        <h3>Alert Triage Agent</h3>
        <div className="row">
          <div>
            <label>event_id</label>
            <input value={eventId} onChange={(e) => setEventId(e.target.value)} />
          </div>
          <div>
            <label>source_ip</label>
            <input value={sourceIp} onChange={(e) => setSourceIp(e.target.value)} />
          </div>
          <div>
            <label>event_type</label>
            <input value={eventType} onChange={(e) => setEventType(e.target.value)} />
          </div>
          <div style={{ display: 'flex', alignItems: 'end' }}>
            <button onClick={runTriage}>Run triage</button>
          </div>
        </div>

        {error ? <div>{error}</div> : null}
        {result ? <pre>{JSON.stringify(result, null, 2)}</pre> : null}
      </div>
    </>
  )
}
