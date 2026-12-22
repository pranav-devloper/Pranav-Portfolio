import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Bot,
  Database,
  ArrowRight,
  Sparkles,
  FileSearch,
  Activity,
} from 'lucide-react'
import SpotlightCard from './SpotlightCard'

const LAB_TABS = [
  { id: 'metrolens', label: 'MetroLens Compliance', badge: 'SIH 2025 · Full Stack', icon: ShieldCheck },
  { id: 'rag', label: 'Medical RAG Pipeline', badge: 'LLaMA-2 · AI / ML', icon: Bot },
  { id: 'etl', label: 'News ETL Monitor', badge: 'Data Engineering', icon: Database },
]

const LEGAL_FIELDS = [
  { key: 'mrp', label: 'MRP (incl. of all taxes)', rule: 'Rule 6(1)(e)', weight: 25, sample: '₹249.00 (incl. taxes)' },
  { key: 'netQty', label: 'Net Quantity', rule: 'Rule 6(1)(c)', weight: 20, sample: '500 g' },
  { key: 'mfgDate', label: 'Month & Year of Mfg / Pkg', rule: 'Rule 6(1)(d)', weight: 15, sample: '10/2026' },
  { key: 'manufacturer', label: 'Manufacturer Name & Address', rule: 'Rule 6(1)(a)', weight: 15, sample: 'Apex Foods Pvt Ltd, Anand' },
  { key: 'country', label: 'Country of Origin', rule: 'Rule 6(1)(aa)', weight: 15, sample: 'India' },
  { key: 'care', label: 'Consumer Care Contact', rule: 'Rule 6(2)', weight: 10, sample: 'care@example.in' },
]

function MetroLensLab() {
  const [checks, setChecks] = useState({
    mrp: true,
    netQty: true,
    mfgDate: true,
    manufacturer: true,
    country: false,
    care: true,
  })

  const score = LEGAL_FIELDS.reduce((sum, f) => sum + (checks[f.key] ? f.weight : 0), 0)
  const missing = LEGAL_FIELDS.filter((f) => !checks[f.key])
  const status =
    score === 100
      ? { text: 'COMPLIANT', color: 'text-emerald-300', bg: 'bg-emerald-500/12 border-emerald-500/35' }
      : score >= 70
      ? { text: 'FLAGGED · REVIEW', color: 'text-amber-300', bg: 'bg-amber-500/12 border-amber-500/35' }
      : { text: 'NON-COMPLIANT', color: 'text-rose-300', bg: 'bg-rose-500/12 border-rose-500/35' }

  const toggle = (k) => setChecks((prev) => ({ ...prev, [k]: !prev[k] }))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 space-y-2.5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs sm:text-sm text-[#9AA6B8]">
            Toggle mandatory declarations below to simulate MetroLens checking an e-commerce listing against India’s Legal Metrology (Packaged Commodities) Rules, 2011:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {LEGAL_FIELDS.map((field) => {
            const ok = checks[field.key]
            return (
              <button
                key={field.key}
                type="button"
                onClick={() => toggle(field.key)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                  ok
                    ? 'bg-emerald-500/[0.06] border-emerald-500/30 hover:bg-emerald-500/[0.1]'
                    : 'bg-rose-500/[0.06] border-rose-500/30 hover:bg-rose-500/[0.1]'
                }`}
              >
                {ok ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#F3F1EA] leading-snug">{field.label}</div>
                  <div className="font-mono text-[10px] text-[#7E8BA0] mt-1">
                    {field.rule} · {ok ? field.sample : 'Missing Declaration'}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Live Output Panel */}
      <div className="lg:col-span-5 p-5 rounded-2xl bg-[#070A10] border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#7E8BA0] flex items-center gap-1.5">
            <FileSearch className="w-3.5 h-3.5 text-accent" />
            Compliance Audit
          </span>
          <span className={`px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-semibold ${status.bg} ${status.color}`}>
            {status.text}
          </span>
        </div>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="font-display font-bold text-5xl text-[#F3F1EA] tabular-nums">{score}</span>
          <span className="font-mono text-sm text-[#667387]">/ 100 rule score</span>
        </div>

        <div className="w-full h-2 rounded-full bg-white/[0.08] overflow-hidden mb-5">
          <motion.div
            animate={{ width: `${score}%` }}
            transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            className={`h-full rounded-full ${
              score === 100 ? 'bg-emerald-400' : score >= 70 ? 'bg-amber-400' : 'bg-rose-400'
            }`}
          />
        </div>

        <div className="space-y-2">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#667387]">
            {missing.length === 0 ? 'All statutory checks passed' : `${missing.length} Violation(s) Flagged`}
          </div>
          {missing.length === 0 ? (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-200">
              Listing ready for marketplace publication with no missing mandatory declarations.
            </div>
          ) : (
            missing.map((m) => (
              <div
                key={m.key}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-rose-500/[0.08] border border-rose-500/20 text-xs"
              >
                <span className="text-rose-200">{m.label}</span>
                <span className="font-mono text-[10px] text-rose-300">{m.rule}</span>
              </div>
            ))
          )}
        </div>
        <p className="mt-4 pt-3 border-t border-white/8 font-mono text-[10px] text-[#667387]">
          Interactive demo illustrating Pranav’s SIH 2025 MetroLens validation flow.
        </p>
      </div>
    </div>
  )
}

const RAG_QUERIES = [
  {
    q: 'What are common warning signs of dehydration?',
    embed: '[0.14, -0.62, 0.88, 0.31, …]',
    chunks: [
      { source: 'Hydration_Guide.pdf · p.12', sim: '0.93', text: 'Dark-colored urine, dry mouth, dizziness, and fatigue are early indicators of fluid loss.' },
      { source: 'Clinical_Triage_Ref.pdf · p.4', sim: '0.89', text: 'Persistent vomiting, confusion, or fainting requires prompt medical evaluation.' },
    ],
    answer:
      'Based on retrieved references, early dehydration indicators include dark urine, dry mouth, fatigue, and lightheadedness. Seek prompt professional care if severe symptoms such as confusion or fainting appear.',
  },
  {
    q: 'Why is RAG preferred over a plain LLM for health Q&A?',
    embed: '[-0.41, 0.77, 0.19, -0.55, …]',
    chunks: [
      { source: 'RAG_Architecture_Notes.md', sim: '0.95', text: 'Grounding LLaMA-2 with curated document chunks reduces fabricated or outdated responses.' },
      { source: 'Safety_Checklist.md', sim: '0.87', text: 'Citations let users inspect the exact source paragraph supporting a generated answer.' },
    ],
    answer:
      'RAG retrieves authoritative context before generation, anchoring LLaMA-2 outputs in verifiable source text. This improves factual accuracy, traceability, and domain relevance compared to ungrounded generation.',
  },
  {
    q: 'How should fever be monitored at home?',
    embed: '[0.58, 0.04, -0.71, 0.63, …]',
    chunks: [
      { source: 'Home_Care_Primer.pdf · p.7', sim: '0.91', text: 'Record oral temperature periodically, prioritize rest, and maintain adequate oral hydration.' },
      { source: 'Escalation_Criteria.pdf · p.2', sim: '0.88', text: 'High persistent fever or breathing difficulty warrants immediate clinical consultation.' },
    ],
    answer:
      'Track temperature consistently alongside symptoms, rest, and hydration as noted in the retrieved guides. Consult a healthcare professional if fever remains high or worsens.',
  },
]

function RagLab() {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [stage, setStage] = useState(3)
  const active = RAG_QUERIES[selectedIdx]

  const runQuery = (idx) => {
    setSelectedIdx(idx)
    setStage(0)
    setTimeout(() => setStage(1), 240)
    setTimeout(() => setStage(2), 520)
    setTimeout(() => setStage(3), 820)
  }

  const steps = ['Query', 'Embedding', 'Vector Retrieve', 'LLaMA-2 Output']

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {RAG_QUERIES.map((item, i) => (
          <button
            key={item.q}
            type="button"
            onClick={() => runQuery(i)}
            className={`px-3.5 py-2 rounded-xl text-xs border transition-all cursor-pointer ${
              selectedIdx === i
                ? 'bg-accent-soft border-accent text-[#F3F1EA] font-medium'
                : 'bg-white/[0.03] border-white/10 text-[#9AA6B8] hover:text-[#F3F1EA] hover:bg-white/[0.07]'
            }`}
          >
            “{item.q}”
          </button>
        ))}
      </div>

      {/* Stage Stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {steps.map((label, i) => {
          const done = stage >= i
          return (
            <div
              key={label}
              className={`px-3 py-2.5 rounded-xl border font-mono text-[11px] flex items-center justify-between transition-all ${
                done ? 'bg-accent-soft border-accent text-[#F3F1EA]' : 'bg-white/[0.02] border-white/8 text-[#667387]'
              }`}
            >
              <span>
                0{i + 1} · {label}
              </span>
              {done && <Sparkles className="w-3 h-3 text-accent shrink-0" />}
            </div>
          )
        })}
      </div>

      {/* Output Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 p-4 rounded-2xl bg-[#070A10] border border-white/10 space-y-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#667387]">
            Embedding Vector Preview
          </div>
          <div className="font-mono text-xs text-accent break-all bg-white/[0.03] p-2.5 rounded-lg border border-white/6">
            {active.embed}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#667387] pt-1">
            Retrieved Context Chunks
          </div>
          <div className="space-y-2">
            {active.chunks.map((c) => (
              <div
                key={c.source}
                className={`p-3 rounded-xl border transition-opacity duration-300 ${
                  stage >= 2 ? 'opacity-100 bg-white/[0.03] border-white/10' : 'opacity-30 border-white/5'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] mb-1">
                  <span className="text-[#C8D0DC]">{c.source}</span>
                  <span className="text-emerald-300">sim {c.sim}</span>
                </div>
                <p className="text-xs text-[#9AA6B8] leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 p-5 rounded-2xl bg-[#070A10] border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] text-accent">
                <Bot className="w-4 h-4" />
                LLaMA-2 Grounded Synthesis
              </span>
              <span className="font-mono text-[10px] text-[#667387]">Context-anchored</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={`${selectedIdx}-${stage >= 3}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-sm sm:text-[15px] leading-relaxed text-[#E7E4DC]"
              >
                {stage >= 3 ? active.answer : 'Running vector retrieval & grounding context…'}
              </motion.p>
            </AnimatePresence>
          </div>
          <p className="mt-5 pt-3 border-t border-white/8 font-mono text-[10px] text-[#667387]">
            Simulated architecture demo of Pranav’s AI-Powered Medical Chatbot. For educational display only — not medical advice.
          </p>
        </div>
      </div>
    </div>
  )
}

const ETL_STAGES = [
  {
    id: 'ingest',
    name: 'Ingest',
    metric: '12,480',
    unit: 'raw articles / batch',
    quality: '68%',
    desc: 'Collects multi-category news feeds containing headlines, timestamps, source metadata, and body text.',
    sample: [
      { label: 'Duplicate URLs detected', val: '1,142', tone: 'text-amber-300' },
      { label: 'Missing category tags', val: '890', tone: 'text-amber-300' },
      { label: 'Schema coverage', val: '68.4%', tone: 'text-[#C8D0DC]' },
    ],
  },
  {
    id: 'clean',
    name: 'Clean & Normalize',
    metric: '11,338',
    unit: 'validated rows',
    quality: '94%',
    desc: 'Strips HTML noise, normalizes timestamps to UTC/IST, standardizes casing, and drops malformed records.',
    sample: [
      { label: 'Null timestamps fixed', val: '312', tone: 'text-emerald-300' },
      { label: 'HTML tokens stripped', val: '100%', tone: 'text-emerald-300' },
      { label: 'Schema coverage', val: '94.1%', tone: 'text-[#C8D0DC]' },
    ],
  },
  {
    id: 'classify',
    name: 'Classify & Tag',
    metric: '9',
    unit: 'topic categories',
    quality: '97%',
    desc: 'Maps cleaned articles into structured categories and extracts high-signal keyword tokens.',
    sample: [
      { label: 'Tech & AI', val: '29%', tone: 'text-cyan-300' },
      { label: 'Economy & Policy', val: '24%', tone: 'text-emerald-300' },
      { label: 'Science & Climate', val: '18%', tone: 'text-amber-300' },
    ],
  },
  {
    id: 'trend',
    name: 'Trend Scoring',
    metric: 'Top 5',
    unit: 'surging topics',
    quality: '99%',
    desc: 'Computes publication velocity and keyword spikes over sliding time windows for dashboard reporting.',
    sample: [
      { label: '1. Generative AI Regulation', val: '+240%', tone: 'text-accent' },
      { label: '2. Clean Grid Storage', val: '+185%', tone: 'text-emerald-300' },
      { label: '3. Edge ML Chips', val: '+142%', tone: 'text-cyan-300' },
    ],
  },
]

function EtlLab() {
  const [idx, setIdx] = useState(3)
  const current = ETL_STAGES[idx]

  return (
    <div className="space-y-5">
      {/* Pipeline Flow Buttons */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {ETL_STAGES.map((st, i) => {
          const active = idx === i
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setIdx(i)}
              className={`relative p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                active
                  ? 'bg-accent-soft border-accent text-[#F3F1EA]'
                  : 'bg-white/[0.02] border-white/8 text-[#9AA6B8] hover:bg-white/[0.05]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  Stage 0{i + 1}
                </span>
                {i < ETL_STAGES.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 opacity-40 hidden lg:block" />
                )}
              </div>
              <div className="font-display font-semibold text-sm">{st.name}</div>
              <div className="font-mono text-[10px] text-[#7E8BA0] mt-1">Quality {st.quality}</div>
            </button>
          )
        })}
      </div>

      {/* Stage Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 p-5 rounded-2xl bg-[#070A10] border border-white/10">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#667387] mb-3">
            <Activity className="w-3.5 h-3.5 text-accent" />
            Illustrative Batch Output
          </div>
          <div className="font-display font-bold text-4xl text-[#F3F1EA]">{current.metric}</div>
          <div className="font-mono text-xs text-accent mt-1">{current.unit}</div>
          <p className="text-xs sm:text-sm text-[#9AA6B8] leading-relaxed mt-3">{current.desc}</p>
        </div>

        <div className="lg:col-span-7 p-5 rounded-2xl bg-[#070A10] border border-white/10 flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#667387] mb-2">
              {current.name} Telemetry
            </div>
            {current.sample.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/8 text-xs sm:text-sm"
              >
                <span className="text-[#C8D0DC]">{row.label}</span>
                <span className={`font-mono font-semibold ${row.tone}`}>{row.val}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 pt-3 border-t border-white/8 font-mono text-[10px] text-[#667387]">
            Simulated pipeline walkthrough illustrating Pranav’s News Data Engineering & Trend Detection project (sample values).
          </p>
        </div>
      </div>
    </div>
  )
}

export default function InteractiveLabs() {
  const [tab, setTab] = useState('metrolens')

  return (
    <section id="labs" className="relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent lens-transition mb-2">
            Interactive Engineering Labs
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-[#F3F1EA]">
            Don’t just read. Test the logic.
          </h2>
        </div>
        <p className="text-sm text-[#9AA6B8] max-w-md">
          Interactive simulations showcasing concepts from my Full Stack, AI/ML, and Data Engineering projects.
        </p>
      </div>

      {/* Tab Bar */}
      <div className="flex flex-wrap gap-2 mb-4" role="tablist" aria-label="Interactive project labs">
        {LAB_TABS.map((t) => {
          const Icon = t.icon
          const active = tab === t.id
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                active
                  ? 'bg-accent text-[#07090D] border-transparent font-semibold shadow-lg'
                  : 'bg-white/[0.03] border-white/10 text-[#C8D0DC] hover:bg-white/[0.07]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="font-display text-xs sm:text-sm font-semibold">{t.label}</span>
              <span
                className={`hidden sm:inline font-mono text-[10px] px-1.5 py-0.5 rounded ${
                  active ? 'bg-black/15 text-[#07090D]' : 'bg-white/[0.06] text-[#9AA6B8]'
                }`}
              >
                {t.badge}
              </span>
            </button>
          )
        })}
      </div>

      <SpotlightCard className="p-5 sm:p-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {tab === 'metrolens' && <MetroLensLab />}
            {tab === 'rag' && <RagLab />}
            {tab === 'etl' && <EtlLab />}
          </motion.div>
        </AnimatePresence>
      </SpotlightCard>
    </section>
  )
}
