import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Target, MessageSquare, Wrench, Handshake } from 'lucide-react'
import AnimateIn from '@/components/AnimateIn'

const companyFacts = [
  { label: 'Company name', value: 'IRONIX SMART TRADE S.R.L.' },
  { label: 'Legal form', value: 'Societate cu Răspundere Limitată' },
  { label: 'Registration number', value: 'J2026017521000' },
  { label: 'CUI', value: '54264923' },
  { label: 'EUID', value: 'ROONRC.J2026017521000' },
  {
    label: 'Registered office',
    value: 'București Sector 3, Drumul Gura Caliței, Nr. 4-32, Bloc 5, Scara A, Apartament B23',
  },
  { label: 'Main activity', value: 'Wholesale trade of motor vehicle parts and accessories' },
  { label: 'CAEN', value: '4672' },
]

const values = [
  {
    icon: Target,
    title: 'Reliability',
    text: 'We focus on stable cooperation and clear expectations.',
  },
  {
    icon: MessageSquare,
    title: 'Commercial Clarity',
    text: 'We keep communication, order terms and documentation structured.',
  },
  {
    icon: Wrench,
    title: 'Automotive Focus',
    text: 'Our activity is centered on vehicle parts, accessories and related trade needs.',
  },
  {
    icon: Handshake,
    title: 'Long-Term Partnerships',
    text: 'We value repeat cooperation with companies, distributors and professional buyers.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80"
            alt="Automotive parts"
            fill
            className="object-cover opacity-10"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020818]/90 to-[#020818]" />
        </div>
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-600/8 rounded-full blur-3xl z-[1]" />
        <div className="absolute inset-0 z-[1] bg-grid-pattern opacity-20" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <AnimateIn>
            <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4">Who We Are</p>
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
              About IRONIX
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                SMART TRADE S.R.L.
              </span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
              A Romania-based company focused on automotive parts trade and B2B supply cooperation.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Company overview */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <AnimateIn direction="left">
            <div>
              <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4">Company Overview</p>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-6">
                A focused company in automotive B2B trade
              </h2>
              <p className="text-slate-400 leading-relaxed text-lg">
                IRONIX SMART TRADE S.R.L. is a Romanian limited liability company established to
                operate in the automotive parts and accessories trade sector. The company focuses on
                B2B cooperation, wholesale supply, sourcing support and commercial trade operations
                for clients in Romania and across the European market.
              </p>
            </div>
          </AnimateIn>
          <AnimateIn direction="right">
            <div className="relative h-72 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80"
                alt="Business"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020818]/70 to-transparent" />
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Company facts */}
      <section className="py-20 px-6 md:px-12 bg-[#030b1a]">
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-3">Legal Data</p>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-12">Company Facts</h2>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <div className="glass-card gradient-border overflow-hidden">
              {companyFacts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={`flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-8 px-8 py-5 ${
                    i < companyFacts.length - 1 ? 'border-b border-white/[0.05]' : ''
                  } hover:bg-white/[0.02] transition-colors`}
                >
                  <span className="text-xs font-semibold tracking-wide text-slate-600 uppercase w-44 shrink-0 pt-0.5">
                    {fact.label}
                  </span>
                  <span className="text-slate-300 text-sm font-medium">{fact.value}</span>
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-blue-600/4 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <AnimateIn>
              <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4">
                Our Direction
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-6">Our Mission</h2>
              <p className="text-slate-400 leading-relaxed text-lg border-l-2 border-blue-500/40 pl-6">
                Our mission is to simplify automotive parts procurement for business clients by
                providing a clear, reliable and commercially structured supply process. We aim to
                help partners reduce friction in sourcing, ordering and coordinating deliveries.
              </p>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 md:px-12 bg-[#030b1a]">
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <div className="text-center mb-14">
              <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-3">Principles</p>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">Our Values</h2>
            </div>
          </AnimateIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <AnimateIn key={v.title} delay={i * 0.08}>
                  <div className="glass-card-hover gradient-border p-7 h-full">
                    <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center mb-5">
                      <Icon size={20} className="text-blue-400" />
                    </div>
                    <h3 className="text-white font-bold mb-3">{v.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{v.text}</p>
                  </div>
                </AnimateIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <div className="glass-card gradient-border p-12 text-center">
              <h2 className="text-3xl font-black text-white mb-4">Ready to start cooperation?</h2>
              <p className="text-slate-400 mb-8 text-lg">
                Send your request and we will review the details together.
              </p>
              <Link href="/contact" className="btn-primary text-base px-9 py-4">
                Contact Us
                <ChevronRight size={16} />
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
