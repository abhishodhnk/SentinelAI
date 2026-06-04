import React, { useState } from 'react'
import { Search, Shield, Database, Upload, BookOpen } from 'lucide-react'
import { postJson } from '../api.js'

const sc=s=>s>=70?'var(--red)':s>=50?'var(--orange)':s>=30?'var(--yellow)':'var(--green)'
const sl=s=>s>=70?'High Risk':s>=50?'Moderate':s>=30?'Low Risk':'Clean'

export default function ThreatIntelligence() {
  const [iT,setIT]=useState('ip'),[iV,setIV]=useState('8.8.8.8'),[res,setRes]=useState(null),[err,setErr]=useState(''),[ld,setLd]=useState(false)
  const [rD,setRD]=useState(''),[rQ,setRQ]=useState('brute force'),[rI,setRI]=useState(null),[rR,setRR]=useState(null),[rE,setRE]=useState('')

  const enrich=async()=>{try{setErr('');setRes(null);setLd(true);setRes(await postJson('/agents/threat-intel',{ioc_type:iT,ioc_value:iV}))}catch(e){setErr(String(e?.message||e))}finally{setLd(false)}}
  const ingest=async()=>{try{setRE('');setRI(null);const d=rD.split('\n').filter(t=>t.trim()).map((t,i)=>({id:`doc-${Date.now()}-${i}`,text:t.trim(),metadata:{source:'manual'}}));if(!d.length)return setRE('Enter docs');setRI(await postJson('/rag/ingest',{documents:d}))}catch(e){setRE(String(e?.message||e))}}
  const query=async()=>{try{setRE('');setRR(null);setRR(await postJson('/rag/query',{query:rQ,top_k:5}))}catch(e){setRE(String(e?.message||e))}}
  const ft=t=>{try{return new Date(t).toLocaleString()}catch{return t}}

  return (<>
    <div className="page-header">
      <div className="page-tag">Intelligence Hub</div>
      <h2>THREAT<br/><em>INTELLIGENCE</em></h2>
      <p>IOC enrichment with reputation scoring and RAG-powered knowledge base queries.</p>
    </div>

    <div className="grid-2">
      <div className="card fade-in">
        <div className="card-header"><span className="card-title"><Search size={14}/>IOC Enrichment</span></div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">IOC Type</label><select className="form-select" value={iT} onChange={e=>setIT(e.target.value)}><option value="ip">IP Address</option><option value="domain">Domain</option><option value="url">URL</option><option value="hash">File Hash</option></select></div>
          <div className="form-group"><label className="form-label">IOC Value</label><input className="form-input" value={iV} onChange={e=>setIV(e.target.value)}/></div>
        </div>
        <button className="btn btn-primary" onClick={enrich} disabled={ld}><Shield size={14}/>{ld?'Enriching...':'Enrich IOC'}</button>
        {err&&<div className="error-msg">{err}</div>}
        {res&&(
          <div className="result-card fade-in">
            <div className="result-label">Reputation Score</div>
            <div className="gauge-wrap" style={{marginBottom:14}}>
              <div className="gauge-track"><div className="gauge-fill" style={{width:`${res.reputation_score}%`,background:`linear-gradient(90deg,var(--green),${sc(res.reputation_score)})`}}/></div>
              <div className="gauge-num" style={{color:sc(res.reputation_score)}}>{res.reputation_score}</div>
            </div>
            <div style={{color:sc(res.reputation_score),fontWeight:700,fontSize:'.82rem',fontFamily:'var(--font-head)',marginBottom:14}}>{sl(res.reputation_score)}</div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
              <div><div className="result-label">Type</div><span className="badge badge-critical" style={{textTransform:'uppercase'}}>{res.ioc_type}</span></div>
              <div><div className="result-label">Value</div><div className="mono" style={{color:'var(--text)'}}>{res.ioc_value}</div></div>
              <div><div className="result-label">Source</div><div style={{fontSize:'.82rem',color:'var(--text-2)'}}>{res.source}</div></div>
              <div><div className="result-label">Checked</div><div style={{fontSize:'.82rem',color:'var(--text-2)'}}>{ft(res.last_checked_at)}</div></div>
            </div>
          </div>
        )}
        <div style={{marginTop:16,padding:'10px 14px',background:'var(--bg)',border:'1px solid var(--border)',borderRadius:'var(--radius-sm)',fontFamily:'var(--font-mono)',fontSize:'.65rem',color:'var(--text-3)',letterSpacing:'.04em'}}>
          INTEGRATIONS: VIRUSTOTAL · ABUSEIPDB · ALIENVAULT OTX (LOCAL HEURISTICS)
        </div>
      </div>

      <div className="card fade-in">
        <div className="card-header"><span className="card-title"><Database size={14}/>Knowledge Base (RAG)</span></div>
        {rE&&<div className="error-msg">{rE}</div>}
        <div style={{marginBottom:18}}>
          <div className="form-group"><label className="form-label">Ingest Documents (one/line)</label>
          <textarea className="form-textarea" rows={4} value={rD} onChange={e=>setRD(e.target.value)} placeholder={"MITRE ATT&CK T1110 Brute Force\nOWASP A01 Broken Access Control"}/></div>
          <button className="btn btn-outline" onClick={ingest}><Upload size={14}/>Ingest</button>
          {rI&&<div style={{marginTop:6,fontSize:'.78rem',color:'var(--green)',fontFamily:'var(--font-mono)'}}>✓ {rI.ingested} doc(s) ingested</div>}
        </div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Query</label><input className="form-input" value={rQ} onChange={e=>setRQ(e.target.value)}/></div>
          <div className="form-group" style={{display:'flex',alignItems:'flex-end'}}><button className="btn btn-primary" onClick={query}><BookOpen size={14}/>Query</button></div>
        </div>
        {rR&&(
          <div className="result-card fade-in">
            <div className="result-label">Results for "{rR.query}"</div>
            {rR.matches.length>0?<div style={{marginTop:8}}>{rR.matches.map(m=>(
              <div key={m.id} style={{padding:'10px 14px',background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius-sm)',marginBottom:6}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:3}}>
                  <span className="mono" style={{color:'var(--text-3)',fontSize:'.62rem'}}>{m.id}</span>
                  {m.distance!=null&&<span className="mono" style={{color:'var(--red)',fontSize:'.62rem'}}>dist: {m.distance.toFixed(4)}</span>}
                </div>
                <div style={{color:'var(--text)',fontSize:'.85rem'}}>{m.text}</div>
              </div>
            ))}</div>:<div style={{color:'var(--text-3)',marginTop:8,fontSize:'.82rem'}}>No matches. Ingest documents first.</div>}
          </div>
        )}
      </div>
    </div>
  </>)
}
