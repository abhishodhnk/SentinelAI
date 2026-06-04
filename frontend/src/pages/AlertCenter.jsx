import React, { useEffect, useState } from 'react'
import { ShieldAlert, Plus, Zap, RefreshCw, ChevronUp } from 'lucide-react'
import { getJson, postJson } from '../api.js'

export default function AlertCenter() {
  const [alerts, setAlerts] = useState([])
  const [err, setErr] = useState('')
  const [show, setShow] = useState(false)
  const [nS, setNS] = useState('Critical')
  const [nSt, setNSt] = useState('Open')
  const [nD, setND] = useState('Multiple failed login attempts')
  const [nI, setNI] = useState('192.168.1.15')
  const [eId, setEId] = useState('1001')
  const [sIp, setSIp] = useState('192.168.1.15')
  const [eT, setET] = useState('Failed Login')
  const [tri, setTri] = useState(null)
  const [tE, setTE] = useState('')
  const [tL, setTL] = useState(false)

  const load = async () => { try { setErr(''); setAlerts(await getJson('/alerts')) } catch(e) { setErr(String(e?.message||e)) } }
  useEffect(() => { load() }, [])
  const create = async () => { try { setErr(''); await postJson('/alerts',{severity:nS,status:nSt,description:nD,source_ip:nI}); setShow(false); await load() } catch(e) { setErr(String(e?.message||e)) } }
  const triage = async () => { try { setTE(''); setTri(null); setTL(true); setTri(await postJson('/agents/triage',{event_id:Number(eId),source_ip:sIp,event_type:eT})) } catch(e) { setTE(String(e?.message||e)) } finally { setTL(false) } }
  const fmt = t => { try { return new Date(t).toLocaleString() } catch { return t } }

  return (<>
    <div className="page-header">
      <div className="page-tag">Security Monitoring</div>
      <h2>ALERT<br/><em>CENTER</em></h2>
      <p>Monitor, create, and triage security alerts with AI-powered analysis.</p>
    </div>

    <div style={{display:'flex',gap:10,marginBottom:24}}>
      <button className="btn btn-primary" onClick={()=>setShow(!show)}>{show?<ChevronUp size={14}/>:<Plus size={14}/>}{show?'Close':'New Alert'}</button>
      <button className="btn btn-outline" onClick={load}><RefreshCw size={14}/>Refresh</button>
    </div>
    {err && <div className="error-msg">{err}</div>}

    {show && (
      <div className="card fade-in" style={{marginBottom:24}}>
        <div className="card-header"><span className="card-title"><Plus size={14}/>Create Alert</span></div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Severity</label><select className="form-select" value={nS} onChange={e=>setNS(e.target.value)}><option>Critical</option><option>High</option><option>Medium</option><option>Low</option></select></div>
          <div className="form-group"><label className="form-label">Status</label><input className="form-input" value={nSt} onChange={e=>setNSt(e.target.value)}/></div>
        </div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Source IP</label><input className="form-input" value={nI} onChange={e=>setNI(e.target.value)}/></div>
          <div className="form-group"><label className="form-label">Description</label><input className="form-input" value={nD} onChange={e=>setND(e.target.value)}/></div>
        </div>
        <button className="btn btn-primary" onClick={create} style={{marginTop:4}}><ShieldAlert size={14}/>Create</button>
      </div>
    )}

    <div className="card" style={{marginBottom:24}}>
      <div className="card-header"><span className="card-title"><ShieldAlert size={14}/>Active Alerts ({alerts.length})</span></div>
      {alerts.length > 0 ? (
        <div style={{overflowX:'auto'}}><table className="data-table"><thead><tr><th>ID</th><th>Time</th><th>Severity</th><th>Status</th><th>Source IP</th><th>Description</th></tr></thead>
        <tbody>{alerts.map(a=>(
          <tr key={a.id}><td className="mono">#{a.id}</td><td style={{fontSize:'.72rem',color:'var(--text-3)'}}>{fmt(a.timestamp)}</td>
          <td><span className={`badge badge-${a.severity.toLowerCase()}`}>{a.severity}</span></td>
          <td><span className="badge badge-open">{a.status}</span></td>
          <td className="mono">{a.source_ip||'—'}</td><td>{a.description||'—'}</td></tr>
        ))}</tbody></table></div>
      ) : <div className="empty-state"><p>No alerts found</p></div>}
    </div>

    <div className="card">
      <div className="card-header"><span className="card-title"><Zap size={14}/>Alert Triage Agent</span></div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Event ID</label><input className="form-input" value={eId} onChange={e=>setEId(e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Source IP</label><input className="form-input" value={sIp} onChange={e=>setSIp(e.target.value)}/></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Event Type</label><input className="form-input" value={eT} onChange={e=>setET(e.target.value)}/></div>
        <div className="form-group" style={{display:'flex',alignItems:'flex-end'}}><button className="btn btn-primary" onClick={triage} disabled={tL}><Zap size={14}/>{tL?'Analyzing...':'Run Triage'}</button></div>
      </div>
      {tE && <div className="error-msg">{tE}</div>}
      {tri && (
        <div className="result-card fade-in">
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr 1fr',gap:16}}>
            <div><div className="result-label">Severity</div><span className={`badge badge-${tri.severity.toLowerCase()}`}>{tri.severity}</span></div>
            <div><div className="result-label">Confidence</div><div className="result-value">{tri.confidence}</div></div>
            <div><div className="result-label">Attack Type</div><div className="result-value">{tri.attack_type}</div></div>
            <div><div className="result-label">MITRE</div><div style={{display:'flex',gap:5,flexWrap:'wrap',marginTop:4}}>{tri.mitre_techniques.map(t=><span key={t} className="badge badge-critical">{t}</span>)}</div></div>
          </div>
        </div>
      )}
    </div>
  </>)
}
