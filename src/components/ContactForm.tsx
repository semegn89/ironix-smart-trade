'use client'

import { useState } from 'react'
import { CheckCircle, Loader2 } from 'lucide-react'

const categories = [
  'Engine & Technical Components',
  'Electrical & Lighting',
  'Filters & Consumables',
  'Body & Exterior Accessories',
  'Motorcycle Parts & Accessories',
  'Other / Custom Request',
]

type FormState = 'idle' | 'loading' | 'success' | 'error'

export default function ContactForm() {
  const [state, setState] = useState<FormState>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState({
    company: '',
    contact: '',
    email: '',
    phone: '',
    country: '',
    category: '',
    quantity: '',
    message: '',
  })

  function validate() {
    const e: Record<string, string> = {}
    if (!form.company.trim()) e.company = 'Company name is required'
    if (!form.contact.trim()) e.contact = 'Contact person is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Please describe your request'
    return e
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setState('loading')

    // Simulate async — replace with real API call
    await new Promise((r) => setTimeout(r, 1200))
    setState('success')

    /*
     * Example real integration:
     * const res = await fetch('/api/contact', {
     *   method: 'POST',
     *   headers: { 'Content-Type': 'application/json' },
     *   body: JSON.stringify(form),
     * })
     * if (!res.ok) setState('error')
     * else setState('success')
     */
  }

  function update(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((p) => ({ ...p, [key]: e.target.value }))
      if (errors[key]) setErrors((p) => ({ ...p, [key]: '' }))
    }
  }

  if (state === 'success') {
    return (
      <div className="glass-card gradient-border p-12 text-center">
        <CheckCircle size={48} className="text-green-400 mx-auto mb-5" />
        <h3 className="text-2xl font-black text-white mb-3">Request Received</h3>
        <p className="text-slate-400 leading-relaxed">
          Thank you. Your request has been received. Our team will review the details and contact
          you shortly.
        </p>
      </div>
    )
  }

  const field =
    'w-full bg-white/[0.04] border border-white/[0.08] text-white placeholder-slate-600 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-blue-500/50 focus:bg-white/[0.07] transition-all duration-200'
  const errField =
    'w-full bg-red-500/5 border border-red-500/30 text-white placeholder-slate-600 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-red-500/50 transition-all duration-200'

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Company Name <span className="text-blue-400">*</span>
          </label>
          <input
            type="text"
            placeholder="Your company name"
            value={form.company}
            onChange={update('company')}
            className={errors.company ? errField : field}
          />
          {errors.company && <p className="text-red-400 text-xs mt-1">{errors.company}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Contact Person <span className="text-blue-400">*</span>
          </label>
          <input
            type="text"
            placeholder="Full name"
            value={form.contact}
            onChange={update('contact')}
            className={errors.contact ? errField : field}
          />
          {errors.contact && <p className="text-red-400 text-xs mt-1">{errors.contact}</p>}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Email <span className="text-blue-400">*</span>
          </label>
          <input
            type="email"
            placeholder="business@company.com"
            value={form.email}
            onChange={update('email')}
            className={errors.email ? errField : field}
          />
          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Phone
          </label>
          <input
            type="tel"
            placeholder="+40 xxx xxx xxx"
            value={form.phone}
            onChange={update('phone')}
            className={field}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Country
          </label>
          <input
            type="text"
            placeholder="Country"
            value={form.country}
            onChange={update('country')}
            className={field}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Product Category
          </label>
          <select
            value={form.category}
            onChange={update('category')}
            className={`${field} appearance-none cursor-pointer`}
          >
            <option value="" className="bg-[#040d20]">
              Select category
            </option>
            {categories.map((c) => (
              <option key={c} value={c} className="bg-[#040d20]">
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Estimated Quantity
        </label>
        <input
          type="text"
          placeholder="e.g. 500 units, mixed pallet, etc."
          value={form.quantity}
          onChange={update('quantity')}
          className={field}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Message / Request Details <span className="text-blue-400">*</span>
        </label>
        <textarea
          rows={5}
          placeholder="Describe your product requirements, quantities, delivery terms..."
          value={form.message}
          onChange={update('message')}
          className={`${errors.message ? errField : field} resize-none`}
        />
        {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
      </div>

      {state === 'error' && (
        <p className="text-red-400 text-sm">
          Something went wrong. Please try again or contact us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={state === 'loading'}
        className="w-full flex items-center justify-center gap-2 py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-px"
      >
        {state === 'loading' ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending...
          </>
        ) : (
          'Submit Request'
        )}
      </button>
    </form>
  )
}
