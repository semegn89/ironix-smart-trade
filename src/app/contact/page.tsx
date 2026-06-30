import Image from 'next/image'
import { MapPin, Phone, Building2, Hash } from 'lucide-react'
import AnimateIn from '@/components/AnimateIn'
import ContactForm from '@/components/ContactForm'

const details = [
  {
    icon: Building2,
    label: 'Company',
    value: 'IRONIX SMART TRADE S.R.L.',
  },
  {
    icon: Hash,
    label: 'CUI',
    value: '54264923',
  },
  {
    icon: Hash,
    label: 'Registration No.',
    value: 'J2026017521000',
  },
  {
    icon: Hash,
    label: 'EUID',
    value: 'ROONRC.J2026017521000',
  },
  {
    icon: MapPin,
    label: 'Address',
    value:
      'București Sector 3, Drumul Gura Caliței, Nr. 4-32, Bloc 5, Scara A, Apartament B23, Romania',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '0773858052',
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
            alt="Business contact"
            fill
            className="object-cover opacity-8"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020818]/95 to-[#020818]" />
        </div>
        <div className="absolute inset-0 z-[1] bg-grid-pattern opacity-20" />
        <div className="absolute top-1/2 left-1/3 w-80 h-64 bg-blue-600/10 rounded-full blur-3xl z-[1]" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <AnimateIn>
            <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4">Get in Touch</p>
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
              Contact{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                IRONIX
              </span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
              Send your B2B request and our team will review the details.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Main content */}
      <section className="pb-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-12 items-start">
          {/* Contact details */}
          <div className="lg:col-span-2">
            <AnimateIn direction="left">
              <div>
                <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-6">
                  Company Details
                </p>
                <div className="space-y-4">
                  {details.map((d) => {
                    const Icon = d.icon
                    return (
                      <div key={d.label} className="glass-card gradient-border p-5 flex gap-4 items-start">
                        <div className="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/20 flex items-center justify-center shrink-0">
                          <Icon size={16} className="text-blue-400" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                            {d.label}
                          </p>
                          <p className="text-slate-300 text-sm font-medium leading-relaxed">{d.value}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-8 p-6 glass-card border-blue-500/20 rounded-xl">
                  <p className="text-xs font-semibold tracking-[0.2em] text-blue-400 uppercase mb-3">
                    B2B Only
                  </p>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    IRONIX SMART TRADE S.R.L. operates exclusively in the B2B segment. We handle
                    wholesale requests from companies, distributors and professional buyers.
                  </p>
                </div>
              </div>
            </AnimateIn>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <AnimateIn direction="right" delay={0.1}>
              <div className="glass-card gradient-border p-8 md:p-10">
                <h2 className="text-2xl font-black text-white mb-2">Submit a Request</h2>
                <p className="text-slate-500 text-sm mb-8">
                  Fill in the form below and we will review your request within one business day.
                </p>
                <ContactForm />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  )
}
