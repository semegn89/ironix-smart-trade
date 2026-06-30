import Link from 'next/link'
import { ChevronRight, AlertTriangle } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/8 rounded-full blur-3xl" />

      <div className="relative z-10 text-center max-w-lg">
        <div className="w-16 h-16 rounded-2xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center mx-auto mb-8">
          <AlertTriangle size={28} className="text-blue-400" />
        </div>
        <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4">Error 404</p>
        <h1 className="text-5xl font-black text-white mb-4">Page Not Found</h1>
        <p className="text-slate-400 mb-10 leading-relaxed">
          The page you are looking for does not exist or has been moved. Please check the URL or
          return to the homepage.
        </p>
        <Link href="/" className="btn-primary text-base px-8 py-4">
          Back to Homepage
          <ChevronRight size={16} />
        </Link>
      </div>
    </section>
  )
}
