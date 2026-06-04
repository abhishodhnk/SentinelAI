import React, { useState } from 'react'
import { FileText, Zap, Search, ChevronRight, Shield, AlertTriangle, CheckCircle, BookOpen } from 'lucide-react'
import { postJson } from '../api.js'

export default function IncidentReports() {
  const [title,setTitle]=useState('Possible Brute Force Attempt')
  const [ev,setEv]=useState(JSON.stringify({events:[{timestamp:new Date().toISOString(),event_type:'Failed Login',source_ip:'192.168.1.15',destination_ip:'192.168.1.10',description:'Multiple failed logins observed'}]},null,2))
  const [tri,setTri]=useState(null),[inv,setInv]=useState(null),[rep,setRep]=useState(null),[err,setErr]=useState(''),[step,setStep]=useState(0)

  const doTri=async()=>{try{setErr('');setTri(null);setTri(await postJson('/agents/triage',{event_id:1001,source_ip:'192.168.1.15',event_type:'Failed Login'}));setStep(1)}catch(e){setErr(String(e?.message||e))}}
  const doInv=async()=>{try{setErr('');setInv(null);setInv(await postJson('/agents/investigation',JSON.parse(ev)));setStep(2)}catch(e){setErr(String(e?.message||e))}}
  const doRep=async()=>{try{setErr('');setRep(null);setRep(await postJson('/agents/report',{incident_title:title,triage:tri,threat_intel:[],investigation:inv}));setStep(3)}catch(e){setErr(String(e?.message||e))}}
  const sc=s=>{if(step>s)return'done';if(step>=s)return'active';return''}

  return (<>
    <div className="page-header">
      <div className="page-tag">Automated Pipeline</div>
      <h2>INCIDENT<br/><em>REPORTS</em></h2>
      <p>Triage → Investigation → Report — automated incident response pipeline powered by AI agents.</p>
    </div>

    <div className="steps">
      <div className={`step ${sc(1)}`} onClick={doTri}><span className="step-num">1</span><Zap size={12}/>Triage</div>
      <div className={`step ${sc(2)}`} onClick={doInv}><span className="step-num">2</span><Search size={12}/>Investigate</div>
      <div className={`step ${sc(3)}`} onClick={!tri&&!inv?undefined:doRep}><span className="step-num">3</span><FileText size={12}/>Report</div>
    </div>

    {err&&<div className="error-msg">{err}</div>}

    <div className="grid-2">
      <div className="card fade-in">
        <div className="card-header"><span className="card-title"><Shield size={14}/>Incident Inputs</span></div>
        <div className="form-group"><label className="form-label">Incident Title</label><input className="form-input" value={title} onChange={e=>setTitle(e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Events (JSON)</label><textarea className="form-textarea" rows={8} value={ev} onChange={e=>setEv(e.target.value)}/></div>
        <div className="btn-group">
          <button className="btn btn-primary" onClick={doTri}><Zap size={14}/>Triage</button>
          <button className="btn btn-outline" onClick={doInv}><Search size={14}/>Investigate</button>
          <button className="btn btn-ghost" onClick={doRep} disabled={!tri&&!inv}><FileText size={14}/>Generate Report</button>
        </div>
      </div>

      <div style={{display:'flex',flexDirection:'column',gap:18}}>
        {tri&&(
          <div className="card fade-in">
            <div className="card-header"><span className="card-title"><Zap size={14}/>Triage Result</span><CheckCircle size={14} style={{color:'var(--green)'}}/></div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}>
              <div><div className="result-label">Severity</div><span className={`badge badge-${tri.severity.toLowerCase()}`}>{tri.severity}</span></div>
              <div><div className="result-label">Confidence</div><div className="result-value">{tri.confidence}</div></div>
              <div><div className="result-label">Attack Type</div><div className="result-value">{tri.attack_type}</div></div>
              <div><div className="result-label">MITRE</div><div style={{display:'flex',gap:5,flexWrap:'wrap',marginTop:4}}>{tri.mitre_techniques.map(t=><span key={t} className="badge badge-critical">{t}</span>)}</div></div>
            </div>
          </div>
        )}
        {inv&&(
          <div className="card fade-in">
            <div className="card-header"><span className="card-title"><Search size={14}/>Attack Chain</span><CheckCircle size={14} style={{color:'var(--green)'}}/></div>
            <div className="chain">
              {inv.attack_chain.map((s,i)=>(
                <React.Fragment key={s.order}>
                  {i>0&&<span className="chain-arrow"><ChevronRight size={16}/></span>}
                  <div className="chain-node">
                    <span className="chain-num">{s.order}</span>
                    <div><div style={{fontWeight:700,fontSize:'.82rem'}}>{s.name}</div><div style={{fontSize:'.7rem',color:'var(--text-3)',marginTop:2}}>{s.rationale}</div></div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>

    {rep&&(
      <div className="card fade-in" style={{marginTop:20}}>
        <div className="card-header"><span className="card-title"><FileText size={14}/>Incident Report — {title}</span><CheckCircle size={14} style={{color:'var(--green)'}}/></div>
        <div className="report-section"><div className="report-heading"><AlertTriangle size={13}/>Executive Summary</div><div className="report-text">{rep.executive_summary}</div></div>
        <div className="report-section"><div className="report-heading"><Search size={13}/>Technical Findings</div><div className="report-text" style={{fontFamily:'var(--font-mono)',fontSize:'.8rem',whiteSpace:'pre-wrap'}}>{rep.technical_findings}</div></div>
        {rep.indicators_of_compromise.length>0&&(<div className="report-section"><div className="report-heading"><Shield size={13}/>IOCs</div><div className="report-text"><ul>{rep.indicators_of_compromise.map((c,i)=><li key={i} className="mono">{c}</li>)}</ul></div></div>)}
        <div className="report-section"><div className="report-heading"><CheckCircle size={13}/>Recommended Actions</div><div className="report-text"><ul>{rep.recommended_actions.map((a,i)=><li key={i}>{a}</li>)}</ul></div></div>
        {rep.mitre_attack_techniques.length>0&&(<div className="report-section"><div className="report-heading"><BookOpen size={13}/>MITRE ATT&CK</div><div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:4}}>{rep.mitre_attack_techniques.map(t=><span key={t} className="badge badge-critical" style={{fontSize:'.72rem'}}>{t}</span>)}</div></div>)}
      </div>
    )}
  </>)
}
