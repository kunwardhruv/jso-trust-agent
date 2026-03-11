'use client'
import { useState, useEffect, useRef } from 'react'
import { AGENCIES, TRIGGER_PRESETS } from '../lib/data'

// ─── helpers ─────────────────────────────────────────────────────────────────
const scoreColor = s => s >= 80 ? '#00e5aa' : s >= 60 ? '#fbbf24' : '#f87171'

const LAYER_META = {
  EVENT_BUS:        { icon: '⚡', color: '#fbbf24', label: 'Event Bus' },
  SUPABASE:         { icon: '🗄', color: '#4f8ef7', label: 'Supabase' },
  VERTEX_AI:        { icon: '🤖', color: '#a78bfa', label: 'Vertex AI' },
  CLAUDE_REASONING: { icon: '🧠', color: '#00e5aa', label: 'Claude AI' },
  S3:               { icon: '📦', color: '#fb923c', label: 'AWS S3' },
  DASHBOARD:        { icon: '📊', color: '#38bdf8', label: 'Dashboard' },
  SECURITY:         { icon: '🔐', color: '#f472b6', label: 'Security' },
  ALERT:            { icon: '🔔', color: '#facc15', label: 'Alert' },
}

function Tag({ text, color = '#00e5aa' }) {
  return (
    <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, padding: '2px 8px', borderRadius: 4,
      background: color + '18', color, border: `1px solid ${color}30` }}>
      {text}
    </span>
  )
}

function ScoreRing({ score, size = 56 }) {
  const sw = 5, r = (size - sw * 2) / 2, circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  const c = scoreColor(score)
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1a2640" strokeWidth={sw}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={c} strokeWidth={sw}
          strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease' }}/>
      </svg>
      <div style={{ position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center' }}>
        <span style={{ fontFamily:'Syne',fontWeight:800,fontSize:size*0.26,color:c,lineHeight:1 }}>{score}</span>
      </div>
    </div>
  )
}

// ─── Architecture Diagram ─────────────────────────────────────────────────────
function ArchitectureDiagram() {
  const nodes = [
    { id:'jso', label:'JSO Platform', sub:'NextJS · React · Vercel', color:'#4f8ef7', x:50, y:10 },
    { id:'node', label:'trust-agent-service', sub:'NodeJS Microservice', color:'#00e5aa', x:50, y:34 },
    { id:'claude', label:'Claude Opus 4.6', sub:'Anthropic · NLP + Reasoning', color:'#00e5aa', x:15, y:58 },
    { id:'vertex', label:'Vertex AI', sub:'Google Cloud · Trust Score ML', color:'#a78bfa', x:50, y:58 },
    { id:'supabase', label:'Supabase', sub:'PostgreSQL · Realtime', color:'#4f8ef7', x:82, y:58 },
    { id:'s3', label:'AWS S3', sub:'Archive · Reports', color:'#fb923c', x:15, y:82 },
    { id:'dashboards', label:'4 Dashboards', sub:'User · HR · Admin · Licensing', color:'#38bdf8', x:82, y:82 },
  ]
  const edges = [
    ['jso','node','Event Trigger'], ['node','claude','NLP Analysis'],
    ['node','vertex','Score Model'], ['node','supabase','Read / Write'],
    ['node','s3','Archive'], ['node','dashboards','Realtime Push'],
    ['vertex','supabase','Score Update'],
  ]

  return (
    <div style={{ position:'relative', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:14, padding:24 }}>
      <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:15, marginBottom:20, color:'var(--text)' }}>
        Agent Technical Architecture
      </div>
      {/* Simple vertical flow display */}
      <div style={{ display:'grid', gap:12 }}>
        {/* Row 1: Platform */}
        <div style={{ display:'flex', justifyContent:'center' }}>
          <ArchNode n={nodes[0]} />
        </div>
        <div style={{ display:'flex',justifyContent:'center',alignItems:'center',gap:8 }}>
          <FlowArrow label="TRIGGER EVENT" />
        </div>
        {/* Row 2: Agent service */}
        <div style={{ display:'flex', justifyContent:'center' }}>
          <ArchNode n={nodes[1]} />
        </div>
        <div style={{ display:'flex',justifyContent:'center',gap:40,alignItems:'flex-start' }}>
          <div style={{textAlign:'center'}}><FlowArrow label="NLP" vertical/></div>
          <div style={{textAlign:'center'}}><FlowArrow label="ML Score" vertical/></div>
          <div style={{textAlign:'center'}}><FlowArrow label="R/W" vertical/></div>
        </div>
        {/* Row 3: Services */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:12 }}>
          <ArchNode n={nodes[2]} />
          <ArchNode n={nodes[3]} />
          <ArchNode n={nodes[4]} />
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:12 }}>
          <div style={{display:'flex',justifyContent:'center'}}><FlowArrow label="Archive" vertical/></div>
          <div/>
          <div style={{display:'flex',justifyContent:'center'}}><FlowArrow label="Push" vertical/></div>
        </div>
        {/* Row 4: Outputs */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
          <ArchNode n={nodes[5]} />
          <ArchNode n={nodes[6]} />
        </div>
      </div>

      {/* MCP/APA badge */}
      <div style={{ marginTop:20, padding:'12px 16px', background:'rgba(244,114,182,.06)', border:'1px solid rgba(244,114,182,.2)', borderRadius:10 }}>
        <div style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'#f472b6', marginBottom:6 }}>🔐 SECURITY LAYER · MCP + APA</div>
        <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
          {['MCP: Read-only data boundaries for Claude','APA: JWT role-based API tokens','Supabase RLS: Row-level security per dashboard role','S3 IAM: Scoped trust-data bucket access','Audit log: Every agent action timestamped'].map(s => (
            <Tag key={s} text={s} color="#f472b6" />
          ))}
        </div>
      </div>
    </div>
  )
}

function ArchNode({ n }) {
  return (
    <div className="arch-node" style={{ background:'var(--surface2)', border:`1px solid ${n.color}40`,
      borderRadius:10, padding:'10px 16px', textAlign:'center', minWidth:160 }}>
      <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:13, color:n.color }}>{n.label}</div>
      <div style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)', marginTop:3 }}>{n.sub}</div>
    </div>
  )
}

function FlowArrow({ label, vertical }) {
  return (
    <div style={{ display:'flex', flexDirection: vertical ? 'column':'row', alignItems:'center', gap:4 }}>
      {!vertical && <div style={{ flex:1, height:1, background:'var(--border)' }} />}
      <span style={{ fontFamily:'JetBrains Mono', fontSize:9, color:'var(--muted)', whiteSpace:'nowrap' }}>{label}</span>
      {vertical && <div style={{ width:1, height:20, background:'var(--border)' }} />}
      <span style={{ color:'var(--muted)', fontSize:12 }}>{vertical ? '↓' : '→'}</span>
    </div>
  )
}

// ─── Agent Pipeline Step ──────────────────────────────────────────────────────
function AgentStep({ step, index, visible }) {
  if (!visible) return null
  const meta = LAYER_META[step.layer] || { icon:'⚙', color:'#64748b', label:step.layer }
  return (
    <div className="fade-in" style={{ display:'flex', gap:14, marginBottom:14,
      animationDelay:`${index * 0.08}s`, animationFillMode:'both' }}>
      {/* Step number + line */}
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', flexShrink:0 }}>
        <div style={{ width:28, height:28, borderRadius:'50%', background:`${meta.color}18`,
          border:`1.5px solid ${meta.color}`, display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:13, flexShrink:0 }}>
          {meta.icon}
        </div>
        <div style={{ width:1, flex:1, background:'var(--border)', marginTop:4 }} />
      </div>
      {/* Content */}
      <div style={{ flex:1, background:'var(--surface)', border:`1px solid ${meta.color}28`,
        borderRadius:10, padding:'12px 14px', marginBottom:0 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8, flexWrap:'wrap', gap:6 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <Tag text={meta.label} color={meta.color} />
            <span style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'var(--text)', fontWeight:500 }}>
              {step.action}
            </span>
          </div>
          <div style={{ display:'flex', gap:8, alignItems:'center' }}>
            {step.tool && <Tag text={step.tool} color="#64748b" />}
            <span style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)' }}>{step.latencyMs}ms</span>
            <span style={{ color:'#00e5aa', fontSize:12 }}>✓</span>
          </div>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
          <div style={{ background:'var(--surface2)', borderRadius:6, padding:'8px 10px' }}>
            <div style={{ fontFamily:'JetBrains Mono', fontSize:9, color:'var(--muted)', marginBottom:3 }}>INPUT</div>
            <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'#94a3b8', lineHeight:1.5 }}>{step.input}</div>
          </div>
          <div style={{ background:'var(--surface2)', borderRadius:6, padding:'8px 10px' }}>
            <div style={{ fontFamily:'JetBrains Mono', fontSize:9, color:'var(--muted)', marginBottom:3 }}>OUTPUT</div>
            <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'#94a3b8', lineHeight:1.5 }}>{step.output}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Dashboard Update Card ────────────────────────────────────────────────────
function DashCard({ title, icon, color, update, agencyName }) {
  if (!update) return (
    <div className="dash-card" style={{ opacity:.4 }}>
      <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:14, color:'var(--muted)', marginBottom:6 }}>{icon} {title}</div>
      <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'var(--muted)' }}>Awaiting agent update...</div>
    </div>
  )
  return (
    <div className="dash-card updated">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
        <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:14, color }}>{icon} {title}</div>
        <Tag text="UPDATED" color={color} />
      </div>
      <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'#94a3b8', marginBottom:10, lineHeight:1.6 }}>
        {update.action}
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
        {Object.entries(update.payload).map(([k, v]) => v && (
          <div key={k} style={{ display:'flex', justifyContent:'space-between', gap:8,
            background:'var(--surface2)', borderRadius:6, padding:'6px 10px' }}>
            <span style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)', textTransform:'uppercase' }}>{k}</span>
            <span style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--text)', textAlign:'right', maxWidth:'55%' }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── API / Security Panel ─────────────────────────────────────────────────────
function ApiPanel({ apiCalls, securityEvents, s3Archive, realtimePush }) {
  return (
    <div style={{ display:'grid', gap:16 }}>
      {/* API calls */}
      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, padding:20 }}>
        <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:14, marginBottom:14, color:'#4f8ef7' }}>
          📡 API Calls Executed
        </div>
        {apiCalls?.length ? apiCalls.map((c, i) => (
          <div key={i} style={{ display:'flex', gap:10, alignItems:'flex-start', marginBottom:10,
            padding:'10px 12px', background:'var(--surface2)', borderRadius:8 }}>
            <Tag text={c.method} color={c.method==='GET'?'#4f8ef7':c.method==='POST'?'#00e5aa':'#fbbf24'} />
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'var(--text)' }}>{c.endpoint}</div>
              <div style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)', marginTop:2 }}>{c.purpose}</div>
            </div>
            <Tag text={`Auth: ${c.auth}`} color="#f472b6" />
          </div>
        )) : <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'var(--muted)' }}>Run agent to see API calls</div>}
      </div>

      {/* Security events */}
      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, padding:20 }}>
        <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:14, marginBottom:14, color:'#f472b6' }}>
          🔐 MCP · APA · Security Events
        </div>
        {securityEvents?.length ? securityEvents.map((e, i) => (
          <div key={i} style={{ display:'flex', gap:10, alignItems:'center', marginBottom:8,
            padding:'8px 12px', background:'rgba(244,114,182,.05)', border:'1px solid rgba(244,114,182,.15)', borderRadius:8 }}>
            <Tag text={e.type} color="#f472b6" />
            <span style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'#94a3b8', flex:1 }}>{e.event}</span>
            <Tag text={e.status} color={e.status==='allowed'?'#00e5aa':e.status==='blocked'?'#f87171':'#fbbf24'} />
          </div>
        )) : <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'var(--muted)' }}>Run agent to see security events</div>}
      </div>

      {/* Infra */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
        <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, padding:20 }}>
          <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:13, marginBottom:12, color:'#fb923c' }}>📦 AWS S3 Archive</div>
          {s3Archive ? (
            ['bucket','key','size'].map(k => (
              <div key={k} style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                <span style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)' }}>{k}</span>
                <span style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'#94a3b8' }}>{s3Archive[k]}</span>
              </div>
            ))
          ) : <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'var(--muted)' }}>Awaiting agent run</div>}
        </div>
        <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, padding:20 }}>
          <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:13, marginBottom:12, color:'#4f8ef7' }}>⚡ Supabase Realtime</div>
          {realtimePush ? (
            ['channel','subscribers','latencyMs'].map(k => (
              <div key={k} style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                <span style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)' }}>{k}</span>
                <span style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'#94a3b8' }}>{realtimePush[k]}{k==='latencyMs'?'ms':''}</span>
              </div>
            ))
          ) : <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'var(--muted)' }}>Awaiting agent run</div>}
        </div>
      </div>
    </div>
  )
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function Home() {
  const [tab, setTab]               = useState('architecture')
  const [agencies, setAgencies]     = useState(AGENCIES)
  const [selectedAgency, setSelectedAgency] = useState(AGENCIES[0])
  const [preset, setPreset]         = useState(TRIGGER_PRESETS[0])
  const [reviewText, setReviewText] = useState(TRIGGER_PRESETS[0].reviewText)
  const [rating, setRating]         = useState(TRIGGER_PRESETS[0].rating)
  const [running, setRunning]       = useState(false)
  const [result, setResult]         = useState(null)
  const [visibleSteps, setVisibleSteps] = useState(0)
  const [error, setError]           = useState(null)
  const bottomRef = useRef(null)

  function applyPreset(p) {
    setPreset(p); setReviewText(p.reviewText); setRating(p.rating)
    setResult(null); setVisibleSteps(0)
  }

  async function runAgent() {
    setRunning(true); setError(null); setResult(null); setVisibleSteps(0)
    setTab('agent')
    try {
      const res = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          trigger: {
            type: preset.type,
            agencyId: selectedAgency.id,
            agencyName: selectedAgency.name,
            currentScore: selectedAgency.score,
            reviewText,
            rating,
          }
        })
      })
      const data = await res.json()
      if (!res.ok || !data.success) throw new Error(data.error || 'Agent failed')
      setResult(data.result)
      // Animate steps one by one
      for (let i = 1; i <= (data.result.agentSteps?.length || 0); i++) {
        await new Promise(r => setTimeout(r, 280))
        setVisibleSteps(i)
      }
      // Update agency score in list
      setAgencies(prev => prev.map(a => a.id === selectedAgency.id
        ? { ...a, score: data.result.trustScoreAfter }
        : a
      ))
      setSelectedAgency(prev => ({ ...prev, score: data.result.trustScoreAfter }))
    } catch(e) {
      setError(e.message)
    } finally {
      setRunning(false)
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior:'smooth' }), 300)
    }
  }

  const TABS = [
    { id:'architecture', label:'① Architecture' },
    { id:'agent',        label:'② Live Agent' },
    { id:'dashboards',   label:'③ Dashboards' },
    { id:'api',          label:'④ API & Security' },
  ]

  return (
    <div style={{ minHeight:'100vh', position:'relative', zIndex:1 }}>

      {/* Header */}
      <header style={{ borderBottom:'1px solid var(--border)', background:'rgba(5,8,16,.9)',
        backdropFilter:'blur(12px)', position:'sticky', top:0, zIndex:50 }}>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 24px', display:'flex',
          alignItems:'center', justifyContent:'space-between', height:60 }}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <div style={{ width:30, height:30, borderRadius:7,
              background:'linear-gradient(135deg,#00e5aa,#4f8ef7)',
              display:'flex', alignItems:'center', justifyContent:'center' }}>
              <span style={{ fontFamily:'Syne', fontWeight:800, fontSize:12, color:'#050810' }}>JSO</span>
            </div>
            <div>
              <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:14, letterSpacing:'-.3px' }}>
                Agency Trust Agent
              </div>
              <div style={{ fontFamily:'JetBrains Mono', fontSize:9, color:'var(--muted)' }}>
                Agentic AI Prototype · Phase 2 · AariyaTech
              </div>
            </div>
          </div>

          <div style={{ display:'flex', gap:4, background:'var(--surface)', borderRadius:8,
            padding:4, border:'1px solid var(--border)' }}>
            {TABS.map(t => (
              <button key={t.id} className={`tab-btn ${tab===t.id?'active':'inactive'}`}
                onClick={() => setTab(t.id)}>{t.label}</button>
            ))}
          </div>

          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span className="pulse-dot" style={{ width:6, height:6, borderRadius:'50%',
              background:'#00e5aa', display:'inline-block' }}/>
            <span style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)' }}>Agent Online</span>
          </div>
        </div>
      </header>

      <main style={{ maxWidth:1200, margin:'0 auto', padding:'28px 24px' }}>

        {/* ── TAB 1: Architecture ── */}
        {tab === 'architecture' && (
          <div className="slide-up" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
            <div>
              <ArchitectureDiagram />
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              {/* Problem + solution */}
              <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:14, padding:22 }}>
                <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:15, marginBottom:12, color:'#00e5aa' }}>
                  🎯 Problem This Agent Solves
                </div>
                <div style={{ fontFamily:'DM Sans', fontSize:13, color:'#94a3b8', lineHeight:1.7, marginBottom:14 }}>
                  JSO Phase-1 has a live <strong style={{color:'var(--text)'}}>Agency Connections</strong> feature — but all agencies appear equal. A STEM graduate has no way to distinguish a 93% placement-rate agency from a 9% one.
                </div>
                <div style={{ fontFamily:'DM Sans', fontSize:13, color:'#94a3b8', lineHeight:1.7 }}>
                  The <strong style={{color:'#00e5aa'}}>Trust Agent</strong> is an autonomous pipeline that continuously scores every agency using reviews, placements, complaints, and response data — then pushes real-time updates to all four JSO dashboards.
                </div>
              </div>

              {/* Data flow */}
              <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:14, padding:22 }}>
                <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:15, marginBottom:14, color:'#4f8ef7' }}>
                  ⚡ Event Triggers → Data Flow
                </div>
                {[
                  { trigger:'REVIEW_SUBMITTED', flow:'Supabase event → Lambda → Claude NLP → Vertex AI score → Supabase write → Realtime push to 4 dashboards → S3 archive' },
                  { trigger:'COMPLAINT_FILED',  flow:'NodeJS event → Claude analysis → Score penalty applied → Super Admin alert → Licensing flag if threshold breached' },
                  { trigger:'PLACEMENT_CLOSED', flow:'NodeJS event → Supabase placement record → Vertex AI model retrain signal → Score recalculation → Dashboard update' },
                  { trigger:'NIGHTLY_BATCH',    flow:'Google Cloud Scheduler → Full agency rescore → Quarterly compliance report → S3 export → Licensing Dashboard refresh' },
                ].map(e => (
                  <div key={e.trigger} style={{ marginBottom:12, padding:'10px 12px', background:'var(--surface2)', borderRadius:8 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
                      <Tag text={e.trigger} color="#fbbf24" />
                    </div>
                    <div style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)', lineHeight:1.6 }}>→ {e.flow}</div>
                  </div>
                ))}
              </div>

              <button className="trigger-btn" style={{ padding:'14px', fontSize:14 }}
                onClick={() => setTab('agent')}>
                → Run Live Agent Demo
              </button>
            </div>
          </div>
        )}

        {/* ── TAB 2: Live Agent ── */}
        {tab === 'agent' && (
          <div className="slide-up" style={{ display:'grid', gridTemplateColumns:'340px 1fr', gap:20 }}>

            {/* Left: Trigger config */}
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:14, padding:20 }}>
                <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:14, marginBottom:14, color:'var(--text)' }}>
                  ⚡ Configure Trigger Event
                </div>

                {/* Preset buttons */}
                <div style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)', marginBottom:8 }}>TRIGGER PRESETS</div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginBottom:14 }}>
                  {TRIGGER_PRESETS.map(p => (
                    <button key={p.label} onClick={() => applyPreset(p)}
                      style={{ padding:'8px', borderRadius:8, border:`1px solid ${preset.label===p.label?'#00e5aa':'var(--border)'}`,
                        background: preset.label===p.label?'rgba(0,229,170,.08)':'var(--surface2)',
                        color: preset.label===p.label?'#00e5aa':'var(--muted)',
                        fontFamily:'JetBrains Mono', fontSize:10, cursor:'pointer', transition:'all .15s' }}>
                      {p.label}
                    </button>
                  ))}
                </div>

                {/* Agency select */}
                <div style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)', marginBottom:8 }}>TARGET AGENCY</div>
                <div style={{ display:'flex', flexDirection:'column', gap:6, marginBottom:14 }}>
                  {agencies.map(a => (
                    <div key={a.id} onClick={() => setSelectedAgency(a)}
                      style={{ display:'flex', justifyContent:'space-between', alignItems:'center',
                        padding:'8px 12px', borderRadius:8, cursor:'pointer', transition:'all .15s',
                        border:`1px solid ${selectedAgency.id===a.id?a.color:'var(--border)'}`,
                        background: selectedAgency.id===a.id?`${a.color}0e`:'var(--surface2)' }}>
                      <div>
                        <div style={{ fontFamily:'DM Sans', fontWeight:600, fontSize:12, color:'var(--text)' }}>{a.name}</div>
                        <div style={{ fontFamily:'JetBrains Mono', fontSize:9, color:'var(--muted)' }}>{a.id}</div>
                      </div>
                      <ScoreRing score={a.score} size={36} />
                    </div>
                  ))}
                </div>

                {/* Review text */}
                <div style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)', marginBottom:6 }}>REVIEW TEXT</div>
                <textarea value={reviewText} onChange={e=>setReviewText(e.target.value)} rows={4}
                  style={{ width:'100%', background:'var(--surface2)', border:'1px solid var(--border)',
                    borderRadius:8, padding:'10px 12px', color:'var(--text)', fontFamily:'JetBrains Mono',
                    fontSize:11, resize:'none', outline:'none', lineHeight:1.6, marginBottom:14 }} />

                {/* Rating */}
                <div style={{ display:'flex', gap:8, marginBottom:18, alignItems:'center' }}>
                  {[1,2,3,4,5].map(s => (
                    <span key={s} onClick={()=>setRating(s)} style={{ fontSize:20, cursor:'pointer',
                      color: s<=rating?'#fbbf24':'var(--border)', transition:'color .1s' }}>★</span>
                  ))}
                  <span style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)' }}>{rating}/5</span>
                </div>

                <button className="trigger-btn" style={{ width:'100%', padding:'12px', fontSize:13 }}
                  onClick={runAgent} disabled={running || !reviewText.trim()}>
                  {running
                    ? <span style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
                        <span className="spin" style={{ width:14, height:14, border:'2px solid #05081080',
                          borderTopColor:'#050810', borderRadius:'50%', display:'inline-block' }} />
                        Agent Running...
                      </span>
                    : '▶  Fire Trigger → Run Agent'}
                </button>
              </div>

              {/* Event metadata */}
              <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:14, padding:16 }}>
                <div style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)', marginBottom:10 }}>EVENT PAYLOAD</div>
                <pre style={{ fontFamily:'JetBrains Mono', fontSize:9, color:'#4f8ef7', lineHeight:1.7,
                  whiteSpace:'pre-wrap', wordBreak:'break-all' }}>
{JSON.stringify({
  type: preset.type,
  agencyId: selectedAgency.id,
  agencyName: selectedAgency.name,
  currentScore: selectedAgency.score,
  rating,
  timestamp: new Date().toISOString(),
}, null, 2)}
                </pre>
              </div>
            </div>

            {/* Right: Pipeline execution */}
            <div>
              <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:14, padding:22 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
                  <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:15 }}>🤖 Agent Pipeline Execution</div>
                  {running && (
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <span className="pulse-dot" style={{ width:6, height:6, borderRadius:'50%', background:'#4f8ef7', display:'inline-block' }}/>
                      <span style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'#4f8ef7' }}>Running...</span>
                    </div>
                  )}
                  {result && !running && <Tag text={`${result.agentSteps?.length} steps · ${result.agentSteps?.reduce((a,s)=>a+s.latencyMs,0)}ms total`} color="#00e5aa" />}
                </div>

                {/* Idle state */}
                {!running && !result && !error && (
                  <div style={{ textAlign:'center', padding:'40px 20px' }}>
                    <div style={{ fontSize:40, marginBottom:12 }}>⚡</div>
                    <div style={{ fontFamily:'Syne', fontWeight:600, fontSize:16, color:'var(--muted)', marginBottom:6 }}>Ready to Fire</div>
                    <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'var(--muted)' }}>Configure a trigger event and click Run Agent</div>
                  </div>
                )}

                {/* Loading skeleton */}
                {running && !result && (
                  <div>
                    {[...Array(3)].map((_,i) => (
                      <div key={i} style={{ height:80, background:'var(--surface2)', borderRadius:10, marginBottom:12,
                        opacity: 1 - i*0.25, animation:`shimmer 1.5s infinite ${i*.2}s` }}>
                        <style>{`@keyframes shimmer{0%{opacity:.3}50%{opacity:.6}100%{opacity:.3}}`}</style>
                      </div>
                    ))}
                    <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'var(--muted)', textAlign:'center', marginTop:8 }}>
                      Claude is running the agent pipeline...
                    </div>
                  </div>
                )}

                {error && (
                  <div style={{ background:'rgba(248,113,113,.08)', border:'1px solid rgba(248,113,113,.2)',
                    borderRadius:10, padding:'14px 16px' }}>
                    <div style={{ fontFamily:'JetBrains Mono', fontSize:12, color:'#f87171' }}>⚠ {error}</div>
                    <div style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)', marginTop:6 }}>
                      Make sure ANTHROPIC_API_KEY is set in your .env.local
                    </div>
                  </div>
                )}

                {/* Agent reasoning summary */}
                {result && (
                  <div style={{ background:'rgba(0,229,170,.05)', border:'1px solid rgba(0,229,170,.2)',
                    borderRadius:10, padding:'14px 16px', marginBottom:20 }}>
                    <div style={{ display:'flex', gap:10, alignItems:'center', marginBottom:8 }}>
                      <span style={{ fontSize:16 }}>🧠</span>
                      <span style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'#00e5aa' }}>AGENT REASONING</span>
                    </div>
                    <div style={{ fontFamily:'DM Sans', fontSize:13, color:'#94a3b8', lineHeight:1.6 }}>{result.agentReasoning}</div>
                    <div style={{ display:'flex', gap:12, marginTop:12, flexWrap:'wrap' }}>
                      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                        <span style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)' }}>Score before</span>
                        <span className="score-badge" style={{ background:`${scoreColor(result.trustScoreBefore)}18`, color:scoreColor(result.trustScoreBefore) }}>{result.trustScoreBefore}</span>
                        <span style={{ color:'var(--muted)' }}>→</span>
                        <span className="score-badge" style={{ background:`${scoreColor(result.trustScoreAfter)}18`, color:scoreColor(result.trustScoreAfter) }}>{result.trustScoreAfter}</span>
                        <Tag text={`${result.trustScoreDelta >= 0?'+':''}${result.trustScoreDelta} delta`}
                          color={result.trustScoreDelta >= 0?'#00e5aa':'#f87171'} />
                      </div>
                    </div>
                  </div>
                )}

                {/* Steps */}
                {result?.agentSteps?.map((step, i) => (
                  <AgentStep key={i} step={step} index={i} visible={i < visibleSteps} />
                ))}

                {result && visibleSteps >= result.agentSteps?.length && (
                  <div className="fade-in" style={{ textAlign:'center', padding:'16px', marginTop:8 }}>
                    <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:15, color:'#00e5aa', marginBottom:6 }}>
                      ✓ Agent Pipeline Complete
                    </div>
                    <div style={{ display:'flex', justifyContent:'center', gap:12, flexWrap:'wrap' }}>
                      <button onClick={() => setTab('dashboards')}
                        style={{ fontFamily:'JetBrains Mono', fontSize:11, padding:'8px 16px', borderRadius:8,
                          background:'rgba(0,229,170,.1)', border:'1px solid rgba(0,229,170,.3)',
                          color:'#00e5aa', cursor:'pointer' }}>
                        View Dashboard Updates →
                      </button>
                      <button onClick={() => setTab('api')}
                        style={{ fontFamily:'JetBrains Mono', fontSize:11, padding:'8px 16px', borderRadius:8,
                          background:'rgba(79,142,247,.1)', border:'1px solid rgba(79,142,247,.3)',
                          color:'#4f8ef7', cursor:'pointer' }}>
                        View API & Security →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 3: Dashboards ── */}
        {tab === 'dashboards' && (
          <div className="slide-up">
            <div style={{ marginBottom:20, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <div>
                <div style={{ fontFamily:'Syne', fontWeight:800, fontSize:22, letterSpacing:'-.4px' }}>Four Dashboard Outputs</div>
                <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'var(--muted)', marginTop:4 }}>
                  What each dashboard receives after the agent runs — pushed via Supabase Realtime
                </div>
              </div>
              {!result && (
                <button onClick={()=>setTab('agent')} className="trigger-btn" style={{ padding:'10px 20px', fontSize:12 }}>
                  Run Agent First →
                </button>
              )}
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
              <DashCard title="User Dashboard"          icon="👤" color="#4f8ef7" update={result?.dashboardUpdates?.user}          agencyName={selectedAgency.name} />
              <DashCard title="HR Consultant Dashboard" icon="💼" color="#00e5aa" update={result?.dashboardUpdates?.hrConsultant}   agencyName={selectedAgency.name} />
              <DashCard title="Super Admin Dashboard"   icon="⚙️"  color="#a78bfa" update={result?.dashboardUpdates?.superAdmin}    agencyName={selectedAgency.name} />
              <DashCard title="Licensing Dashboard"     icon="📋" color="#fbbf24" update={result?.dashboardUpdates?.licensing}      agencyName={selectedAgency.name} />
            </div>

            {/* Integration map */}
            <div style={{ marginTop:20, background:'var(--surface)', border:'1px solid var(--border)', borderRadius:14, padding:22 }}>
              <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:15, marginBottom:16 }}>
                🔗 How Agent Integrates with Phase-1 Stack
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12 }}>
                {[
                  { tech:'NextJS · React', role:'Trust Card components fetch from /api/trust/agency/:id · No breaking changes to existing UI', color:'#4f8ef7' },
                  { tech:'NodeJS', role:'trust-agent-service microservice bridges AI layer and app backend · Exposes REST endpoints · Handles event dispatching', color:'#00e5aa' },
                  { tech:'Supabase', role:'New tables: agency_trust_scores, reviews_processed, trust_alerts · Realtime subscriptions push score changes to all dashboards', color:'#4f8ef7' },
                  { tech:'AWS S3', role:'Quarterly reports + raw review archives stored in jso-trust-data bucket with lifecycle policies for cost management', color:'#fb923c' },
                  { tech:'Google Cloud', role:'Vertex AI pipelines scheduled via Cloud Scheduler · Read historical data from S3 via secure cross-cloud bridge', color:'#a78bfa' },
                  { tech:'Vercel', role:'trust-agent-service and Trust Card components deployed on Vercel alongside existing JSO frontend · Same CI/CD pipeline', color:'#38bdf8' },
                ].map(s => (
                  <div key={s.tech} style={{ background:'var(--surface2)', border:`1px solid ${s.color}28`, borderRadius:10, padding:'14px 16px' }}>
                    <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:s.color, fontWeight:500, marginBottom:6 }}>{s.tech}</div>
                    <div style={{ fontFamily:'DM Sans', fontSize:12, color:'#94a3b8', lineHeight:1.6 }}>{s.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 4: API & Security ── */}
        {tab === 'api' && (
          <div className="slide-up">
            <div style={{ marginBottom:20 }}>
              <div style={{ fontFamily:'Syne', fontWeight:800, fontSize:22, letterSpacing:'-.4px' }}>API & Security Layer</div>
              <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'var(--muted)', marginTop:4 }}>
                APIs, event triggers, data flow, MCP + APA security protocols
              </div>
            </div>

            {!result && (
              <div style={{ background:'rgba(251,191,36,.06)', border:'1px solid rgba(251,191,36,.2)', borderRadius:10, padding:'14px 18px', marginBottom:20 }}>
                <span style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'#fbbf24' }}>
                  ⚡ Run the agent first to see live API calls and security events generated by Claude
                </span>
              </div>
            )}

            {/* Static API spec always visible */}
            <div style={{ display:'grid', gap:16, marginBottom:20 }}>
              <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, padding:20 }}>
                <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:14, marginBottom:14, color:'#4f8ef7' }}>📡 Trust Agent REST API — Endpoint Spec</div>
                {[
                  { m:'POST', ep:'/api/trust/review',         auth:'user:jwt',       desc:'Trigger agent when a user submits an agency review' },
                  { m:'POST', ep:'/api/trust/complaint',      auth:'user:jwt',       desc:'Trigger agent when a complaint is filed against an agency' },
                  { m:'GET',  ep:'/api/trust/agency/:id',     auth:'public:readonly',desc:'Returns current Trust Score + Trust Card for a given agency' },
                  { m:'GET',  ep:'/api/trust/admin/alerts',   auth:'admin:jwt',      desc:'Returns all active trust alerts for Super Admin dashboard' },
                  { m:'GET',  ep:'/api/trust/licensing/:id',  auth:'licensing:jwt',  desc:'Returns compliance report for Licensing Dashboard' },
                  { m:'POST', ep:'/api/trust/batch/rescore',  auth:'system:jwt',     desc:'Nightly batch rescore of all agencies (Cloud Scheduler)' },
                ].map(a => (
                  <div key={a.ep} style={{ display:'flex', gap:10, alignItems:'center', marginBottom:8,
                    padding:'8px 12px', background:'var(--surface2)', borderRadius:8 }}>
                    <Tag text={a.m} color={a.m==='GET'?'#4f8ef7':'#00e5aa'} />
                    <span style={{ fontFamily:'JetBrains Mono', fontSize:11, color:'var(--text)', flex:1 }}>{a.ep}</span>
                    <Tag text={a.auth} color="#f472b6" />
                    <span style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)', maxWidth:200, textAlign:'right' }}>{a.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <ApiPanel
              apiCalls={result?.apiCalls}
              securityEvents={result?.securityEvents}
              s3Archive={result?.s3Archive}
              realtimePush={result?.realtimePush}
            />

            {/* MCP/APA explanation */}
            <div style={{ marginTop:20, background:'var(--surface)', border:'1px solid rgba(244,114,182,.2)', borderRadius:12, padding:20 }}>
              <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:14, marginBottom:14, color:'#f472b6' }}>
                🔐 MCP + APA Security Design
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                {[
                  { title:'MCP (Model Context Protocol)', desc:'Governs how Claude accesses JSO data. Defines strict read-only data boundaries — Claude can read review text and agency metadata but cannot write directly to production databases or access PII fields (CVs, interview transcripts).', color:'#f472b6' },
                  { title:'APA (API Protocol Architecture)', desc:'All agent API calls use JWT tokens with role-specific scopes. User tokens can only trigger review events. Admin tokens can access alert feeds. System tokens run batch jobs. No cross-role data leakage.', color:'#a78bfa' },
                  { title:'Supabase Row Level Security', desc:'Each dashboard role (user, hr_consultant, super_admin, licensing) sees only its permitted data in the agency_trust_scores table. A user can never access admin-level audit logs.', color:'#4f8ef7' },
                  { title:'Audit Trail', desc:'Every agent action — score change, flag, alert, archive — is logged to an immutable audit_log table in Supabase with timestamp, actor, input hash, and output summary. Full explainability for every trust decision.', color:'#00e5aa' },
                ].map(s => (
                  <div key={s.title} style={{ background:'var(--surface2)', border:`1px solid ${s.color}20`, borderRadius:10, padding:'14px 16px' }}>
                    <div style={{ fontFamily:'JetBrains Mono', fontSize:11, color:s.color, marginBottom:8 }}>{s.title}</div>
                    <div style={{ fontFamily:'DM Sans', fontSize:12, color:'#94a3b8', lineHeight:1.6 }}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </main>

      <footer style={{ borderTop:'1px solid var(--border)', padding:'16px 24px', textAlign:'center', marginTop:40 }}>
        <span style={{ fontFamily:'JetBrains Mono', fontSize:10, color:'var(--muted)' }}>
          JSO Agency Trust Agent · Powered by Anthropic Claude Opus 4.6 · AariyaTech Corp Private Limited · Phase 2 Prototype
        </span>
      </footer>
    </div>
  )
}
