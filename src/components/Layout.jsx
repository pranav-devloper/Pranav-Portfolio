import { Outlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import NeuralPipelineCanvas from './NeuralPipelineCanvas'
import Navbar from './Navbar'
import Footer from './Footer'
import CertificateModal from './CertificateModal'

export default function Layout({ lens, setLens, activeCertId, setActiveCertId, toast }) {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#07090D] text-[#F3F1EA] overflow-x-clip">
      {/* Layered Architectural Atmosphere */}
      <div className="fixed inset-0 bg-grid-architectural pointer-events-none z-0 opacity-70 no-print" />
      <div
        className="fixed top-[-180px] left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full blur-[130px] pointer-events-none z-0 transition-colors duration-700 no-print"
        style={{ background: 'rgba(var(--accent-rgb), 0.13)' }}
      />
      <div
        className="fixed bottom-[-220px] right-[-120px] w-[620px] h-[460px] rounded-full blur-[140px] pointer-events-none z-0 transition-colors duration-700 no-print"
        style={{ background: 'rgba(var(--accent-rgb), 0.08)' }}
      />

      {/* Interactive Lens-Reactive Canvas */}
      <div className="no-print">
        <NeuralPipelineCanvas lens={lens} />
      </div>

      {/* Persistent Sticky Multi-Page Navbar */}
      <Navbar lens={lens} setLens={setLens} />

      {/* Routed Page Content */}
      <main className="relative z-10 flex-1">
        <Outlet />
      </main>

      <Footer />

      {/* Verified Credentials Vault Modal */}
      <CertificateModal
        activeCertId={activeCertId}
        onSelectCert={setActiveCertId}
        onClose={() => setActiveCertId(null)}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#101622]/95 border border-accent text-xs font-mono text-[#F3F1EA] shadow-2xl backdrop-blur-md no-print"
          >
            <CheckCircle2 className="w-4 h-4 text-accent" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
