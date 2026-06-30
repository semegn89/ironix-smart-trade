'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { X, Cookie } from 'lucide-react'

const STORAGE_KEY = 'ironix_cookie_consent'

type ConsentState = 'accepted' | 'rejected' | null

export default function CookieBanner() {
  const [consent, setConsent] = useState<ConsentState>(null)
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem(STORAGE_KEY) as ConsentState
    if (stored) {
      setConsent(stored)
    } else {
      // Delay slightly so it doesn't flash during hydration
      const t = setTimeout(() => setVisible(true), 800)
      return () => clearTimeout(t)
    }
  }, [])

  function accept() {
    localStorage.setItem(STORAGE_KEY, 'accepted')
    setConsent('accepted')
    setVisible(false)
  }

  function reject() {
    localStorage.setItem(STORAGE_KEY, 'rejected')
    setConsent('rejected')
    setVisible(false)
  }

  if (!mounted || consent !== null || !visible) return null

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
    >
      <div className="max-w-4xl mx-auto bg-[#040d20]/98 backdrop-blur-xl border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/60 p-6 md:p-8">
        <div className="flex gap-5 items-start">
          <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center shrink-0">
            <Cookie size={18} className="text-blue-400" />
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-white font-bold text-sm mb-2">We use cookies</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              This website uses strictly necessary cookies to function correctly and to store your
              cookie preferences. We do not use advertising or tracking cookies. By clicking
              "Accept", you consent to our use of cookies as described in our{' '}
              <Link href="/cookies" className="text-blue-400 hover:text-blue-300 underline transition-colors">
                Cookie Policy
              </Link>
              . You can also{' '}
              <Link href="/privacy" className="text-blue-400 hover:text-blue-300 underline transition-colors">
                read our Privacy Policy
              </Link>
              .
            </p>
          </div>

          <button
            onClick={reject}
            className="p-1.5 text-slate-600 hover:text-slate-400 transition-colors shrink-0"
            aria-label="Close cookie banner"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex flex-wrap gap-3 mt-5 ml-15">
          <button
            onClick={accept}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/20"
          >
            Accept All
          </button>
          <button
            onClick={reject}
            className="px-6 py-2.5 border border-white/10 hover:border-white/20 text-slate-400 hover:text-white text-xs font-semibold rounded-xl transition-all duration-200"
          >
            Reject Non-Essential
          </button>
          <Link
            href="/cookies"
            className="px-6 py-2.5 text-slate-500 hover:text-slate-300 text-xs font-semibold rounded-xl transition-colors duration-200"
          >
            Cookie Settings
          </Link>
        </div>
      </div>
    </div>
  )
}
