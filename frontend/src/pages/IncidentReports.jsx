import React, { useState } from 'react'
import { postJson } from '../api.js'

export default function IncidentReports() {
  const [incidentTitle, setIncidentTitle] = useState('Possible Brute Force Attempt')
  const [eventsJson, setEventsJson] = useState(
    JSON.stringify(
      {
        events: [
          {
            timestamp: new Date().toISOString(),
            event_type: 'Failed Login',
            source_ip: '192.168.1.15',
            destination_ip: '192.168.1.10',
            description: 'Multiple failed logins observed'
          }
        ]
      },
      null,
      2
    )
  )

  const [triageResult, setTriageResult] = useState(null)
  const [investigationResult, setInvestigationResult] = useState(null)
  const [reportResult, setReportResult] = useState(null)
  const [error, setError] = useState('')

  const runInvestigation = async () => {
    try {
      setError('')
      setInvestigationResult(null)
      const body = JSON.parse(eventsJson)
      const data = await postJson('/agents/investigation', body)
      setInvestigationResult(data)
    } catch (e) {
      setError(String(e?.message || e))
    }
  }

  const runTriage = async () => {
    try {
      setError('')
      setTriageResult(null)
      const data = await postJson('/agents/triage', {
        event_id: 1001,
        source_ip: '192.168.1.15',
        event_type: 'Failed Login'
      })
      setTriageResult(data)
    } catch (e) {
      setError(String(e?.message || e))
    }
  }

  const generateReport = async () => {
    try {
      setError('')
      setReportResult(null)
      const data = await postJson('/agents/report', {
        incident_title: incidentTitle,
        triage: triageResult,
        threat_intel: [],
        investigation: investigationResult
      })
      setReportResult(data)
    } catch (e) {
      setError(String(e?.message || e))
    }
  }

  return (
    <>
      <h1>Incident Reports</h1>

      <div className="card">
        <h3>Incident Summary / Recommendations / Attack Chain / Timeline</h3>
        <div>(generated via Investigation + Report agents)</div>
      </div>

      <div className="card">
        <h3>Inputs</h3>
        <div className="row">
          <div>
            <label>incident_title</label>
            <input value={incidentTitle} onChange={(e) => setIncidentTitle(e.target.value)} />
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <label>investigation events JSON</label>
          <textarea rows={10} value={eventsJson} onChange={(e) => setEventsJson(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
          <button onClick={runTriage}>Run triage</button>
          <button onClick={runInvestigation}>Run investigation</button>
          <button onClick={generateReport} disabled={!triageResult && !investigationResult}>
            Generate report
          </button>
        </div>
        {error ? <div style={{ marginTop: 12 }}>{error}</div> : null}
      </div>

      <div className="card">
        <h3>Outputs</h3>
        <div><strong>Triage</strong></div>
        {triageResult ? <pre>{JSON.stringify(triageResult, null, 2)}</pre> : <div>(none)</div>}
        <div><strong>Investigation</strong></div>
        {investigationResult ? <pre>{JSON.stringify(investigationResult, null, 2)}</pre> : <div>(none)</div>}
        <div><strong>Report</strong></div>
        {reportResult ? <pre>{JSON.stringify(reportResult, null, 2)}</pre> : <div>(none)</div>}
      </div>
    </>
  )
}
