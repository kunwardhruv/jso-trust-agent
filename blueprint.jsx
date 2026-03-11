'use client'
import { useState } from 'react'

const FREE_STACK = [
  { name: 'Gemini 1.5 Flash', category: 'LLM (AI Brain)', free: '1M tokens/day FREE', why: 'JSO already uses Google Cloud — perfect fit. Handles NLP, reasoning, review analysis.', color: '#4285f4', icon: '🧠' },
  { name: 'Supabase', category: 'Database + Realtime', free: '500MB FREE forever', why: 'Already in JSO stack. PostgreSQL + Realtime subscriptions. Agent writes scores here.', color: '#3ecf8e', icon: '🗄️' },
  { name: 'Vercel', category: 'Hosting + Serverless', free: 'Hobby tier FREE', why: 'Already used by JSO. Serverless functions = agent API routes. Zero config deploy.', color: '#ffffff', icon: '▲' },
  { name: 'Next.js API Routes', category: 'Agent Backend', free: '100% FREE (open source)', why: 'NodeJS-based. Each API route = one agent step. Event-driven pipeline.', color: '#00d4ff', icon: '⚡' },
  { name: 'Google Cloud Free Tier', category: 'Cloud Functions', free: '2M invocations/month FREE', why: 'Cloud Scheduler for nightly batch jobs. Cloud Functions for event triggers.', color: '#fbbc04', icon: '☁️' },
]

const PIPELINE_STEPS = [
  { id: 1, trigger: 'User submits review on JSO', layer: 'JSO Frontend (NextJS)', action: 'POST /api/trust/review', detail: 'User clicks submit → NextJS sends review data to agent API', color: '#4285f4', icon: '👤' },
  { id: 2, trigger: 'Event received by Agent', layer: 'Next.js API Route (NodeJS)', action: 'Agent awakens', detail: 'Serverless function on Vercel activates. Validates JWT token (APA security). Extracts: reviewText, agencyId, rating, userId', color: '#00d4ff', icon: '⚡' },
  { id: 3, trigger: 'Fetch agency history', layer: 'Supabase (PostgreSQL)', action: 'SELECT agency data', detail: 'Agent queries: current trust score, past reviews, complaint count, placement records for this agency', color: '#3ecf8e', icon: '🗄️' },
  { id: 4, trigger: 'Analyse review text', layer: 'Gemini 1.5 Flash (FREE LLM)', action: 'NLP Analysis', detail: 'Gemini analyses: sentiment (positive/negative/neutral), authenticity (genuine/fake), key themes, flag suspicious patterns, calculate score delta', color: '#4285f4', icon: '🧠' },
  { id: 5, trigger: 'Compute new Trust Score', layer: 'Agent Logic (NodeJS)', action: 'Score calculation', detail: 'Formula: (0.30×placement) + (0.25×sentiment) + (0.20×feedback) + (0.15×complaints) + (0.10×engagement). Clamp 0-100.', color: '#a78bfa', icon: '📊' },
  { id: 6, trigger: 'Write updated score', layer: 'Supabase (Realtime)', action: 'UPDATE trust_scores', detail: 'Agent writes new score to agency_trust_scores table. Supabase Realtime instantly notifies all 4 dashboards via WebSocket.', color: '#3ecf8e', icon: '📡' },
  { id: 7, trigger: 'Push to all 4 dashboards', layer: 'Dashboard Layer', action: 'Realtime push', detail: 'User Dashboard: new trust badge. HR Dashboard: agency health update. Super Admin: alert if score drops <50. Licensing: compliance flag.', color: '#fbbc04', icon: '📊' },
  { id: 8, trigger: 'Archive to storage', layer: 'Supabase Storage (FREE)', action: 'Store review record', detail: 'Raw review + analysis result saved. Audit trail created. Every agent decision logged with timestamp + reasoning.', color: '#f472b6', icon: '📦' },
]

const APIS = [
  { method: 'POST', path: '/api/trust/review', auth: 'user:jwt', desc: 'Trigger when user submits agency review', free: '✓' },
  { method: 'POST', path: '/api/trust/complaint', auth: 'user:jwt', desc: 'Trigger when complaint filed against agency', free: '✓' },
  { method: 'GET', path: '/api/trust/agency/:id', auth: 'public', desc: 'Get Trust Score + card for any agency', free: '✓' },
  { method: 'GET', path: '/api/trust/admin/alerts', auth: 'admin:jwt', desc: 'Get all active alerts for Super Admin', free: '✓' },
  { method: 'GET', path: '/api/trust/licensing/:id', auth: 'licensing:jwt', desc: 'Compliance report for Licensing Dashboard', free: '✓' },
  { method: 'POST', path: '/api/trust/batch', auth: 'system:jwt', desc: 'Nightly batch rescore (Cloud Scheduler)', free: '✓' },
]

const DB_TABLES = [
  { name: 'agency_trust_scores', cols: 'id, agency_id, score, placement_rate, sentiment_avg, complaints, updated_at', desc: 'Main trust score table — realtime subscribed' },
  { name: 'reviews_raw', cols: 'id, agency_id, user_id, text, rating, sentiment, authenticity, themes, created_at', desc: 'All reviews with agent analysis results' },
  { name: 'trust_alerts', cols: 'id, agency_id, type, message, severity, resolved, created_at', desc: 'Alerts for Super Admin and Licensing dashboards' },
  { name: 'audit_log', cols: 'id, action, agent_step, input_hash, output_summary, timestamp', desc: 'Immutable audit trail — every agent decision' },
]

export default function Blueprint() {
  const [activeTab, setActiveTab] = useState('overview')
  const [activeStep, setActiveStep] = useState(null)

  const tabs = [
    { id: 'overview', label: '🗺️ Overview' },
    { id: 'pipeline', label: '⚡ Pipeline' },
    { id: 'freestack', label: '🆓 Free Stack' },
    { id: 'apis', label: '📡 APIs' },
    { id: 'database', label: '🗄️ Database' },
    { id: 'security', label: '🔐 Security' },
  ]

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: '#07090f', minHeight: '100vh', color: '#e2e8f0', padding: 24 }}>
      {/* Header */}
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
          <div style={{ background: 'linear-gradient(135deg,#00e5aa,#4285f4)', borderRadius: 10, width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 15, color: '#07090f' }}>JSO</div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.5px' }}>Agency Trust Agent — Complete Blueprint</div>
            <div style={{ fontSize: 12, color: '#64748b', fontFamily: 'monospace' }}>100% Free Stack · Gemini AI · Supabase · Vercel · NextJS</div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 24, flexWrap: 'wrap', borderBottom: '1px solid #1e2640', paddingBottom: 12 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer',
              fontSize: 12, fontWeight: 600, transition: 'all .15s',
              background: activeTab === t.id ? 'linear-gradient(135deg,#00e5aa,#4285f4)' : '#111827',
              color: activeTab === t.id ? '#07090f' : '#64748b',
            }}>{t.label}</button>
          ))}
        </div>

        {/* ── OVERVIEW TAB ── */}
        {activeTab === 'overview' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
              <div style={{ background: '#0d1117', border: '1px solid #1e2640', borderRadius: 14, padding: 22 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#00e5aa', marginBottom: 12 }}>🎯 Agent ka kaam kya hai?</div>
                <div style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.8 }}>
                  JSO Phase-1 mein <strong style={{color:'#e2e8f0'}}>Agency Connections</strong> feature hai — par sab agencies equal dikhti hain. Koi rating, koi trust data nahi.<br/><br/>
                  <strong style={{color:'#00e5aa'}}>Trust Agent</strong> automatically har agency ko score karta hai using:<br/>
                  reviews + placements + complaints + response time<br/><br/>
                  Phir realtime mein <strong style={{color:'#e2e8f0'}}>4 dashboards</strong> ko update karta hai.
                </div>
              </div>

              <div style={{ background: '#0d1117', border: '1px solid #1e2640', borderRadius: 14, padding: 22 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#4285f4', marginBottom: 12 }}>💸 Total Cost = ₹0</div>
                {FREE_STACK.slice(0,4).map(s => (
                  <div key={s.name} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, padding: '6px 10px', background: '#111827', borderRadius: 6 }}>
                    <span style={{ fontSize: 12, color: '#e2e8f0' }}>{s.icon} {s.name}</span>
                    <span style={{ fontSize: 11, color: '#00e5aa', fontFamily: 'monospace' }}>{s.free}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture flow */}
            <div style={{ background: '#0d1117', border: '1px solid #1e2640', borderRadius: 14, padding: 22 }}>
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 18 }}>🗺️ Architecture Overview</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 0, alignItems: 'center' }}>
                {[
                  { label: 'JSO Frontend', sub: 'NextJS + React', color: '#4285f4', icon: '🌐' },
                  null,
                  { label: 'Agent Service', sub: 'Vercel Serverless', color: '#00e5aa', icon: '⚡' },
                  null,
                  { label: 'Gemini AI', sub: 'Free LLM', color: '#4285f4', icon: '🧠' },
                ].map((n, i) => n ? (
                  <div key={i} style={{ background: `${n.color}14`, border: `1px solid ${n.color}40`, borderRadius: 10, padding: '14px', textAlign: 'center' }}>
                    <div style={{ fontSize: 24, marginBottom: 4 }}>{n.icon}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: n.color }}>{n.label}</div>
                    <div style={{ fontSize: 10, color: '#64748b', marginTop: 2 }}>{n.sub}</div>
                  </div>
                ) : (
                  <div key={i} style={{ textAlign: 'center', color: '#334155', fontSize: 22 }}>→</div>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginTop: 12 }}>
                {[
                  { label: 'Supabase', sub: 'DB + Realtime', color: '#3ecf8e', icon: '🗄️' },
                  { label: '4 Dashboards', sub: 'User·HR·Admin·License', color: '#fbbc04', icon: '📊' },
                  { label: 'Audit + Archive', sub: 'Supabase Storage', color: '#f472b6', icon: '📦' },
                ].map(n => (
                  <div key={n.label} style={{ background: `${n.color}14`, border: `1px solid ${n.color}40`, borderRadius: 10, padding: '12px', textAlign: 'center' }}>
                    <div style={{ fontSize: 20, marginBottom: 4 }}>{n.icon}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: n.color }}>{n.label}</div>
                    <div style={{ fontSize: 10, color: '#64748b', marginTop: 2 }}>{n.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── PIPELINE TAB ── */}
        {activeTab === 'pipeline' && (
          <div>
            <div style={{ fontSize: 14, color: '#64748b', marginBottom: 20, fontFamily: 'monospace' }}>
              Kisi bhi step pe click karo — detail dekhne ke liye 👇
            </div>
            {PIPELINE_STEPS.map((step, i) => (
              <div key={step.id} style={{ display: 'flex', gap: 16, marginBottom: 12, cursor: 'pointer' }}
                onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}>
                {/* Timeline */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 44, flexShrink: 0 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: `${step.color}20`, border: `2px solid ${step.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                    {step.icon}
                  </div>
                  {i < PIPELINE_STEPS.length - 1 && <div style={{ width: 2, flex: 1, background: '#1e2640', marginTop: 4 }} />}
                </div>
                {/* Content */}
                <div style={{ flex: 1, background: activeStep === step.id ? `${step.color}0e` : '#0d1117',
                  border: `1px solid ${activeStep === step.id ? step.color : '#1e2640'}`,
                  borderRadius: 12, padding: '14px 18px', transition: 'all .2s' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontFamily: 'monospace', fontSize: 11, color: step.color, background: `${step.color}18`, padding: '2px 8px', borderRadius: 4, marginRight: 10 }}>
                        STEP {step.id}
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#e2e8f0' }}>{step.trigger}</span>
                    </div>
                    <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#64748b' }}>{step.action}</span>
                  </div>
                  <div style={{ fontSize: 12, color: '#64748b', marginTop: 6 }}>{step.layer}</div>
                  {activeStep === step.id && (
                    <div style={{ marginTop: 12, padding: '12px 14px', background: '#111827', borderRadius: 8, fontFamily: 'monospace', fontSize: 12, color: '#94a3b8', lineHeight: 1.7 }}>
                      {step.detail}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── FREE STACK TAB ── */}
        {activeTab === 'freestack' && (
          <div>
            <div style={{ background: 'rgba(0,229,170,.08)', border: '1px solid rgba(0,229,170,.25)', borderRadius: 12, padding: '14px 18px', marginBottom: 20 }}>
              <span style={{ fontSize: 13, color: '#00e5aa', fontFamily: 'monospace' }}>
                ✓ Saare tools FREE hain — koi credit card nahi chahiye. Total cost = ₹0/month
              </span>
            </div>
            <div style={{ display: 'grid', gap: 14 }}>
              {FREE_STACK.map(s => (
                <div key={s.name} style={{ background: '#0d1117', border: `1px solid ${s.color}30`, borderRadius: 14, padding: 22 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontSize: 28 }}>{s.icon}</span>
                      <div>
                        <div style={{ fontSize: 16, fontWeight: 700, color: s.color }}>{s.name}</div>
                        <div style={{ fontSize: 11, color: '#64748b', fontFamily: 'monospace' }}>{s.category}</div>
                      </div>
                    </div>
                    <div style={{ background: 'rgba(0,229,170,.1)', border: '1px solid rgba(0,229,170,.3)', borderRadius: 8, padding: '6px 12px', fontFamily: 'monospace', fontSize: 11, color: '#00e5aa' }}>
                      {s.free}
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.6 }}>{s.why}</div>
                  <div style={{ marginTop: 10 }}>
                    <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#64748b' }}>
                      {s.name === 'Gemini 1.5 Flash' && 'Get key: aistudio.google.com/app/apikey'}
                      {s.name === 'Supabase' && 'Signup: supabase.com — free forever tier'}
                      {s.name === 'Vercel' && 'Signup: vercel.com — hobby tier free'}
                      {s.name === 'Next.js API Routes' && 'npm create next-app — open source'}
                      {s.name === 'Google Cloud Free Tier' && 'cloud.google.com/free — 2M Cloud Function calls/month'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── APIs TAB ── */}
        {activeTab === 'apis' && (
          <div>
            <div style={{ background: '#0d1117', border: '1px solid #1e2640', borderRadius: 14, padding: 22, marginBottom: 16 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#4285f4', marginBottom: 16 }}>📡 REST API Endpoints</div>
              {APIS.map(a => (
                <div key={a.path} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10, padding: '10px 14px', background: '#111827', borderRadius: 10 }}>
                  <span style={{ fontFamily: 'monospace', fontSize: 11, padding: '3px 8px', borderRadius: 5,
                    background: a.method === 'GET' ? 'rgba(66,133,244,.15)' : 'rgba(0,229,170,.15)',
                    color: a.method === 'GET' ? '#4285f4' : '#00e5aa', fontWeight: 700, minWidth: 44, textAlign: 'center' }}>
                    {a.method}
                  </span>
                  <span style={{ fontFamily: 'monospace', fontSize: 12, color: '#e2e8f0', flex: 1 }}>{a.path}</span>
                  <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#f472b6', background: 'rgba(244,114,182,.1)', padding: '2px 8px', borderRadius: 4 }}>{a.auth}</span>
                  <span style={{ fontSize: 12, color: '#64748b', maxWidth: 200, textAlign: 'right' }}>{a.desc}</span>
                </div>
              ))}
            </div>

            <div style={{ background: '#0d1117', border: '1px solid #1e2640', borderRadius: 14, padding: 22 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#fbbc04', marginBottom: 16 }}>⚡ Event Triggers</div>
              {[
                { trigger: 'REVIEW_SUBMITTED', how: 'User submits review → JSO frontend → POST /api/trust/review', when: 'Real time' },
                { trigger: 'COMPLAINT_FILED', how: 'User files complaint → POST /api/trust/complaint → Agent penalizes score', when: 'Real time' },
                { trigger: 'PLACEMENT_CLOSED', how: 'HR marks placement done → NodeJS event → Agent updates placement_rate', when: 'Real time' },
                { trigger: 'NIGHTLY_BATCH', how: 'Google Cloud Scheduler → 2am daily → POST /api/trust/batch → Full rescore', when: 'Scheduled' },
                { trigger: 'SCORE_THRESHOLD', how: 'Score drops below 50 → Agent auto-fires → Super Admin alert created', when: 'Triggered' },
              ].map(e => (
                <div key={e.trigger} style={{ marginBottom: 10, padding: '12px 14px', background: '#111827', borderRadius: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#fbbc04', background: 'rgba(251,191,36,.1)', padding: '2px 8px', borderRadius: 4 }}>{e.trigger}</span>
                    <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#64748b' }}>{e.when}</span>
                  </div>
                  <div style={{ fontSize: 12, color: '#94a3b8', fontFamily: 'monospace' }}>{e.how}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── DATABASE TAB ── */}
        {activeTab === 'database' && (
          <div>
            <div style={{ background: '#0d1117', border: '1px solid #1e2640', borderRadius: 14, padding: 22, marginBottom: 16 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#3ecf8e', marginBottom: 16 }}>🗄️ Supabase Tables (New — Phase 2)</div>
              {DB_TABLES.map(t => (
                <div key={t.name} style={{ marginBottom: 14, padding: '16px', background: '#111827', borderRadius: 12 }}>
                  <div style={{ fontFamily: 'monospace', fontSize: 13, color: '#3ecf8e', fontWeight: 700, marginBottom: 6 }}>{t.name}</div>
                  <div style={{ fontFamily: 'monospace', fontSize: 11, color: '#64748b', marginBottom: 8, lineHeight: 1.7 }}>{t.cols}</div>
                  <div style={{ fontSize: 12, color: '#94a3b8' }}>{t.desc}</div>
                </div>
              ))}
            </div>

            <div style={{ background: '#0d1117', border: '1px solid #1e2640', borderRadius: 14, padding: 22 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#3ecf8e', marginBottom: 14 }}>📡 Supabase Realtime — Kaise Kaam Karta Hai</div>
              <div style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.8 }}>
                1. Agent ne <strong style={{color:'#e2e8f0'}}>agency_trust_scores</strong> table update kiya<br/>
                2. Supabase automatically WebSocket message bhejta hai<br/>
                3. Saare 4 dashboards jo subscribe hain — turant update ho jaate hain<br/>
                4. <strong style={{color:'#00e5aa'}}>No polling needed</strong> — true realtime push
              </div>
              <div style={{ marginTop: 14, padding: '12px 14px', background: '#111827', borderRadius: 8, fontFamily: 'monospace', fontSize: 11, color: '#3ecf8e' }}>
                {`// React component mein kuch aisa karte hain:\nsupabase.channel('trust-scores')\n  .on('postgres_changes', { table: 'agency_trust_scores' }, \n    payload => updateDashboard(payload))\n  .subscribe()`}
              </div>
            </div>
          </div>
        )}

        {/* ── SECURITY TAB ── */}
        {activeTab === 'security' && (
          <div style={{ display: 'grid', gap: 14 }}>
            {[
              {
                title: '🔐 MCP — Model Context Protocol',
                color: '#f472b6',
                points: [
                  'Gemini AI sirf approved data dekh sakta hai — directly database access nahi',
                  'Agent reads: review text, agency metadata, rating (read-only)',
                  'Agent CANNOT read: CVs, interview transcripts, personal emails, salary data',
                  'Every Gemini API call mein only sanitized, hashed data jaata hai',
                ]
              },
              {
                title: '🔑 APA — API Protocol Architecture (JWT Tokens)',
                color: '#a78bfa',
                points: [
                  'user:jwt → sirf review submit kar sakta hai (POST /api/trust/review)',
                  'hr_consultant:jwt → apna performance data dekh sakta hai',
                  'admin:jwt → alerts + full agency data access',
                  'licensing:jwt → compliance reports only',
                  'system:jwt → batch jobs, internal agent calls',
                  'Cross-role leakage: IMPOSSIBLE — each token has strict scope',
                ]
              },
              {
                title: '🛡️ Supabase Row Level Security (RLS)',
                color: '#4285f4',
                points: [
                  'User sirf public agency trust scores dekh sakta hai',
                  'HR Consultant apna agency ka performance dekh sakta hai',
                  'Super Admin saari alerts dekh sakta hai',
                  'Licensing sirf licensed agencies ka data access kar sakta hai',
                  'Koi bhi user doosre user ka data kabhi nahi dekh sakta',
                ]
              },
              {
                title: '📋 Audit Trail — Every Agent Decision Logged',
                color: '#00e5aa',
                points: [
                  'Har score change: timestamp, agent step, input hash, output',
                  'Har review flag: reason, Gemini output, human review status',
                  'Har dashboard update: which dashboard, what data, when',
                  'Immutable log — koi bhi agent action delete nahi ho sakta',
                  'Explainability: "Score 72→58 kyun hua?" → audit log se pata chalega',
                ]
              },
            ].map(s => (
              <div key={s.title} style={{ background: '#0d1117', border: `1px solid ${s.color}30`, borderRadius: 14, padding: 22 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: s.color, marginBottom: 14 }}>{s.title}</div>
                {s.points.map((p, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 8 }}>
                    <span style={{ color: s.color, flexShrink: 0 }}>→</span>
                    <span style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.6 }}>{p}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
