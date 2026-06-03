import React, { useState } from 'react'
import { postJson } from '../api.js'

export default function ThreatIntelligence() {
  const [iocType, setIocType] = useState('ip')
  const [iocValue, setIocValue] = useState('8.8.8.8')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const runLookup = async () => {
    try {
      setError('')
      setResult(null)
      const data = await postJson('/agents/threat-intel', {
        ioc_type: iocType,
        ioc_value: iocValue
      })
      setResult(data)
    } catch (e) {
      setError(String(e?.message || e))
    }
  }

  return (
    <>
      <h1>Threat Intelligence</h1>

      <div className="card">
        <h3>Search IOC</h3>
        <div className="row">
          <div>
            <label>ioc_type</label>
            <select value={iocType} onChange={(e) => setIocType(e.target.value)}>
              <option value="ip">ip</option>
              <option value="domain">domain</option>
              <option value="url">url</option>
              <option value="hash">hash</option>
            </select>
          </div>
          <div>
            <label>ioc_value</label>
            <input value={iocValue} onChange={(e) => setIocValue(e.target.value)} />
          </div>
          <div style={{ display: 'flex', alignItems: 'end' }}>
            <button onClick={runLookup}>Enrich</button>
          </div>
        </div>

        {error ? <div>{error}</div> : null}
        {result ? <pre>{JSON.stringify(result, null, 2)}</pre> : null}
      </div>

      <div className="card">
        <h3>Integrations</h3>
        <div>VirusTotal, AbuseIPDB, AlienVault OTX (not wired in Phase 2 scaffold)</div>
      </div>
    </>
  )
}
