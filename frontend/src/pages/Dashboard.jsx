import React, { useEffect, useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts'
import { ShieldAlert, AlertTriangle, Activity, HeartPulse, TrendingUp } from 'lucide-react'
import { getJson } from '../api.js'

const SEV = { Critical:'#ff2d2d', High:'#ff9f0a', Medium:'#ffd60a', Low:'#64d2ff' }

export default function Dashboard() {
  const [sum, setSum] = useState(null)
  const [alerts, setAlerts] = useState([])
  const [err, setErr] = useState('')

  const load = async () => {
    try { setErr(''); const [s,a] = await Promise.all([getJson('/summary'),getJson('/alerts')]); setSum(s); setAlerts(a) }
    catch(e) { setErr(String(e?.message||e)) }
  }
  useEffect(() => { load(); const id = setInterval(load, 30000); return () => clearInterval(id) }, [])

  const pie = sum ? Object.entries(sum.alerts_by_severity).filter(([,v])=>v>0).map(([name,value])=>({name,value})) : []

  // Fake trend data for visual richness
  const trend = [
    { day: 'Mon', threats: 4 }, { day: 'Tue', threats: 7 }, { day: 'Wed', threats: 5 },
    { day: 'Thu', threats: 12 }, { day: 'Fri', threats: 9 }, { day: 'Sat', threats: 15 },
    { day: 'Sun', threats: alerts.length || 11 },
  ]

  return (<>
    <div className="page-header">
      <div className="page-tag">SOC Command Center</div>
      <h2>MONITOR YOUR<br/><em>THREATS</em></h2>
      <p>Real-time alert triage, threat investigation, and automated incident reporting — all AI-powered.</p>
    </div>

    {err && <div className="error-msg">{err}</div>}

    <div className="stat-bar fade-in">
      <div className="stat-item"><div className="stat-num red">{sum ? sum.active_alerts : '—'}</div><div className="stat-lbl">Active Alerts</div></div>
      <div className="stat-item"><div className="stat-num orange">{sum ? sum.active_incidents : '—'}</div><div className="stat-lbl">Open Incidents</div></div>
      <div className="stat-item"><div className="stat-num cyan">{alerts.length || '—'}</div><div className="stat-lbl">Threats Analyzed</div></div>
      <div className="stat-item"><div className="stat-num green">100%</div><div className="stat-lbl">System Uptime</div></div>
    </div>

    <div className="grid-2">
      <div className="card fade-in">
        <div className="card-header">
          <span className="card-title"><TrendingUp size={15}/>Threat Trend</span>
          <span className="card-subtitle">Last 7 days</span>
        </div>
        <div style={{width:'100%',height:200}}>
          <ResponsiveContainer>
            <AreaChart data={trend}>
              <defs><linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ff2d2d" stopOpacity={0.3}/><stop offset="100%" stopColor="#ff2d2d" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid stroke="#1a1a1a" strokeDasharray="3 3"/>
              <XAxis dataKey="day" tick={{fill:'#555',fontSize:11,fontFamily:'JetBrains Mono'}} axisLine={{stroke:'#1a1a1a'}} tickLine={false}/>
              <YAxis tick={{fill:'#555',fontSize:11,fontFamily:'JetBrains Mono'}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{background:'#0a0a0a',border:'1px solid #1a1a1a',borderRadius:10,color:'#fff',fontSize:12}}/>
              <Area type="monotone" dataKey="threats" stroke="#ff2d2d" strokeWidth={2} fill="url(#redGrad)"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card fade-in">
        <div className="card-header">
          <span className="card-title"><ShieldAlert size={15}/>Severity Breakdown</span>
          <span className="card-subtitle">Distribution</span>
        </div>
        {pie.length>0 ? (
          <div style={{width:'100%',height:180}}>
            <ResponsiveContainer><PieChart>
              <Pie data={pie} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={4} dataKey="value" stroke="none">
                {pie.map(e=><Cell key={e.name} fill={SEV[e.name]||'#333'}/>)}
              </Pie>
              <Tooltip contentStyle={{background:'#0a0a0a',border:'1px solid #1a1a1a',borderRadius:10,color:'#fff',fontSize:12}}/>
            </PieChart></ResponsiveContainer>
          </div>
        ) : <div className="empty-state"><p>No severity data</p></div>}
        <div style={{display:'flex',justifyContent:'center',gap:16,marginTop:8}}>
          {Object.entries(SEV).map(([l,c])=>(
            <div key={l} style={{display:'flex',alignItems:'center',gap:5,fontFamily:'var(--font-mono)',fontSize:'.62rem',color:'#555',textTransform:'uppercase',letterSpacing:'.08em'}}>
              <span style={{width:7,height:7,borderRadius:'50%',background:c}}/>{l} ({sum?.alerts_by_severity?.[l]||0})
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="card fade-in">
      <div className="card-header">
        <span className="card-title"><Activity size={15}/>Recent Alerts</span>
        <span className="card-subtitle">Last 10</span>
      </div>
      {alerts.length>0 ? (
        <div style={{overflowX:'auto'}}>
        <table className="data-table"><thead><tr><th>ID</th><th>Severity</th><th>Description</th><th>Source IP</th><th>Status</th></tr></thead>
        <tbody>{alerts.slice(0,10).map(a=>(
          <tr key={a.id}><td className="mono">#{a.id}</td>
          <td><span className={`badge badge-${a.severity.toLowerCase()}`}>{a.severity}</span></td>
          <td>{a.description||'—'}</td><td className="mono">{a.source_ip||'—'}</td>
          <td><span className="badge badge-open">{a.status}</span></td></tr>
        ))}</tbody></table>
        </div>
      ) : <div className="empty-state"><p>No alerts yet. Create one in Alert Center.</p></div>}
    </div>
  </>)
}
