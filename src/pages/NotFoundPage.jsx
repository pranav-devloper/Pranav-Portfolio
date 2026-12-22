import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-28 text-center space-y-5">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
        404 / Page Not Found
      </p>
      <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#F3F1EA]">
        This route doesn’t exist.
      </h1>
      <p className="text-sm text-[#9AA6B8]">
        Head back to the homepage or choose any section from the navigation bar above.
      </p>
      <Link
        to="/Pranav-Portfolio"
        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent text-[#07090D] font-display font-semibold text-sm hover:brightness-110 transition-all"
      >
        <ArrowLeft className="w-4 h-4" />
        Return Home
      </Link>
    </div>
  )
}
