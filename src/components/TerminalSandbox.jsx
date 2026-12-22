import { useRef, useState } from 'react'
import { Terminal as TerminalIcon, CornerDownLeft, RotateCcw } from 'lucide-react'
import { CERTIFICATES, EXPERIENCES, PROFILE, PROJECTS } from '../data/portfolioData'

const QUICK_COMMANDS = ['help', 'whoami', 'roles', 'projects', 'experience', 'education', 'cert', 'contact']

export default function TerminalSandbox({ lens, setLens, onOpenCertificate }) {
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: 'Welcome to pranav@gtu:~$ — Interactive portfolio CLI. Type "help" or click any command pill below.',
    },
  ])
  const [input, setInput] = useState('')
  const endRef = useRef(null)

  const scrollToEnd = () => {
    setTimeout(() => {
      endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }, 20)
  }

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim()
    if (!cmd) return
    const lower = cmd.toLowerCase()

    if (lower === 'clear') {
      setHistory([{ type: 'system', text: 'Terminal cleared. Type "help" for available commands.' }])
      return
    }

    let output = ''
    if (lower === 'help') {
      output = [
        'Available commands:',
        '  whoami        → Profile summary & current focus',
        '  roles         → Unified roles (Full Stack · Data Eng · AI/ML)',
        '  projects      → All 6 projects with origins',
        '  experience    → 4 industry internships (2026)',
        '  education     → GTU B.E.-CE degree & 8.17 CGPA',
        '  languages     → Spoken languages (English, Hindi, Gujarati)',
        '  cert          → Open Verified Credentials Vault (3 PDFs)',
        '  contact       → Email, phone, GitHub, LinkedIn & location',
        '  lens <mode>   → Switch UI lens: all | fullstack | data | aiml',
        '  clear         → Clear terminal output',
      ].join('\n')
    } else if (lower === 'whoami') {
      output = `${PROFILE.fullName} (${PROFILE.enrollment})\n${PROFILE.degree}\n${PROFILE.college}, ${PROFILE.university}\nCGPA: ${PROFILE.cgpa}/${PROFILE.cgpaMax} · Active Lens: ${lens.toUpperCase()}`
    } else if (lower === 'roles') {
      output = [
        'All roles belong to Pranav Champaneri:',
        '  [FS] Full Stack Developer      → React, Node.js, Flask, REST, SQL/MongoDB',
        '  [DE] Data Engineer             → Python, SQL, ETL/ELT, Warehousing, Validation',
        '  [AI] AI / ML & Data Science    → RAG, LLaMA-2, IBM BOB, SVM/k-NN, Deep Learning',
        'Tip: Try "lens data", "lens fullstack", "lens aiml", or "lens all"!',
      ].join('\n')
    } else if (lower === 'projects') {
      output = PROJECTS.map((p) => `  ${p.index}. ${p.title} — ${p.origin} [${p.roles.join(', ')}]`).join('\n')
    } else if (lower === 'experience') {
      output = EXPERIENCES.map((e) => `  • ${e.role} @ ${e.company} (${e.period})\n    └ ${e.highlight}`).join('\n')
    } else if (lower === 'education') {
      output = `${PROFILE.degree}\n${PROFILE.college}, ${PROFILE.collegeLocation}\n${PROFILE.university} · ${PROFILE.eduPeriod}\nCGPA: ${PROFILE.cgpa} / ${PROFILE.cgpaMax}\n\n${PROFILE.highSchool.title}\n${PROFILE.highSchool.board} · ${PROFILE.highSchool.period}`
    } else if (lower === 'cert') {
      onOpenCertificate('ibm-aicte')
      output = `Opening Verified Credentials Vault (${CERTIFICATES.length} certificates):\n` + CERTIFICATES.map((c) => `  • ${c.shortTitle} — ${c.issuer}`).join('\n')
    } else if (lower === 'languages' || lower === 'lang') {
      output = PROFILE.languages.map((l) => `  • ${l.name.padEnd(10)} ${l.level} (${l.score}/${l.max})`).join('\n')
    } else if (lower === 'contact') {
      output = `Email    : ${PROFILE.email}\nPhone    : ${PROFILE.phone}\nLocation : ${PROFILE.locationFull}\nGitHub   : ${PROFILE.github}\nLinkedIn : ${PROFILE.linkedin}`
    } else if (lower.startsWith('lens ')) {
      const target = lower.replace('lens ', '').trim()
      if (['all', 'fullstack', 'data', 'aiml'].includes(target)) {
        setLens(target)
        output = `Switched portfolio Role Lens to "${target.toUpperCase()}". Entire UI updated.`
      } else {
        output = `Unknown lens "${target}". Valid options: all, fullstack, data, aiml`
      }
    } else if (lower === 'ls') {
      output = '/  /about  /skills  /projects  /experience  /education  /achievements  /resume  /contact'
    } else if (lower === 'sudo hire pranav' || lower === 'hire') {
      output = 'Access granted. Visit /contact or email pranavchapaneri@gmail.com to start a conversation!'
    } else {
      output = `Command not found: "${cmd}". Type "help" to see supported commands.`
    }

    setHistory((prev) => [
      ...prev,
      { type: 'input', text: cmd },
      { type: 'output', text: output },
    ])
    setInput('')
    scrollToEnd()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    runCommand(input)
  }

  return (
    <section id="terminal" className="relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent lens-transition mb-2">
            Interactive Terminal
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F3F1EA]">
            Explore via command line.
          </h2>
        </div>
        <p className="text-sm text-[#9AA6B8] max-w-md">
          Query my resume, check spoken languages, inspect certificates, or switch the Role Lens straight from the CLI.
        </p>
      </div>

      <div className="rounded-3xl overflow-hidden bg-[#06080C] border border-white/12 shadow-[0_28px_80px_-30px_rgba(0,0,0,0.95)]">
        {/* Window Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#0D1118] border-b border-white/8">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="font-mono text-[11px] text-[#9AA6B8] flex items-center gap-1.5">
              <TerminalIcon className="w-3.5 h-3.5 text-accent" />
              pranav@gtu — bash — lens:{lens}
            </span>
          </div>

          <button
            type="button"
            onClick={() => runCommand('clear')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/8 font-mono text-[10px] text-[#9AA6B8] hover:text-[#F3F1EA] cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Clear
          </button>
        </div>

        {/* Quick Command Chips */}
        <div className="flex flex-wrap gap-1.5 px-4 sm:px-5 py-2.5 bg-[#090C12] border-b border-white/6">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="px-2.5 py-1 rounded-md bg-white/[0.04] hover:bg-accent-soft border border-white/8 hover:border-accent font-mono text-[10px] text-[#C8D0DC] hover:text-accent cursor-pointer transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output Buffer */}
        <div className="p-4 sm:p-6 max-h-[340px] overflow-y-auto font-mono text-xs sm:text-[13px] space-y-3">
          {history.map((entry, idx) => (
            <div key={idx}>
              {entry.type === 'system' && (
                <div className="text-[#7E8BA0]">{entry.text}</div>
              )}
              {entry.type === 'input' && (
                <div className="flex items-center gap-2 text-[#F3F1EA]">
                  <span className="text-accent shrink-0">pranav@gtu:~$</span>
                  <span>{entry.text}</span>
                </div>
              )}
              {entry.type === 'output' && (
                <pre className="whitespace-pre-wrap text-[#C8D0DC] leading-relaxed pl-2 border-l border-white/12 ml-1 mt-1">
                  {entry.text}
                </pre>
              )}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Prompt Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 px-4 sm:px-5 py-3.5 bg-[#0A0E15] border-t border-white/8"
        >
          <span className="font-mono text-xs sm:text-[13px] text-accent shrink-0">
            pranav@gtu:~$
          </span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Try "help", "lens aiml", or "cert"...'
            className="flex-1 bg-transparent font-mono text-xs sm:text-[13px] text-[#F3F1EA] placeholder:text-[#556072] focus:outline-none"
            aria-label="Terminal command input"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent-soft border border-accent font-mono text-[10px] text-accent cursor-pointer hover:brightness-110"
          >
            Run
            <CornerDownLeft className="w-3 h-3" />
          </button>
        </form>
      </div>
    </section>
  )
}
