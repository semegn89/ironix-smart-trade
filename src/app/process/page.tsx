import Image from 'next/image'
import Link from 'next/link'
import { MessageSquare, Search, FileText, ClipboardCheck, Truck, ChevronRight } from 'lucide-react'
import AnimateIn from '@/components/AnimateIn'

const steps = [
  {
    icon: MessageSquare,
    step: '01',
    title: 'Request',
    text: 'Client sends product list, quantity, target market and delivery requirements.',
  },
  {
    icon: Search,
    step: '02',
    title: 'Review',
    text: 'IRONIX reviews the request, product categories and commercial feasibility.',
  },
  {
    icon: FileText,
    step: '03',
    title: 'Offer',
    text: 'A commercial offer is prepared based on availability, quantity and cooperation terms.',
  },
  {
    icon: ClipboardCheck,
    step: '04',
    title: 'Documentation',
    text: 'Order details, invoice information and required commercial documents are coordinated.',
  },
  {
    icon: Truck,
    step: '05',
    title: 'Supply Coordination',
    text: 'The order is processed with the agreed terms and delivery / handover structure.',
  },
]

const whyItems = [
  {
    title: 'Clear Communication',
    text: 'Every request is handled with direct business communication.',
  },
  {
    title: 'Structured Orders',
    text: 'Product lists, quantities and commercial terms are reviewed before execution.',
  },
  {
    title: 'B2B Discipline',
    text: 'The process is designed for companies, not random retail purchases.',
  },
]

export default function ProcessPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1624461478419-c30fac734ced?w=1920&q=80"
            alt="Logistics"
            fill
            className="object-cover opacity-8"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020818]/95 to-[#020818]" />
        </div>
        <div className="absolute inset-0 z-[1] bg-grid-pattern opacity-20" />
        <div className="absolute top-1/2 right-1/3 w-96 h-64 bg-blue-600/8 rounded-full blur-3xl z-[1]" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <AnimateIn>
            <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4">B2B Workflow</p>
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
              How Cooperation
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Works
              </span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
              A clear B2B process from request to supply coordination.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/60 via-blue-500/20 to-transparent hidden md:block" />

            <div className="space-y-12 md:space-y-0">
              {steps.map((step, i) => {
                const Icon = step.icon
                const isLeft = i % 2 === 0
                return (
                  <AnimateIn key={step.step} delay={i * 0.1} direction={isLeft ? 'left' : 'right'}>
                    <div className={`relative md:grid md:grid-cols-2 md:gap-16 items-center ${i > 0 ? 'md:mt-16' : ''}`}>
                      {/* Left side content */}
                      <div className={`${isLeft ? 'md:text-right' : 'md:col-start-2'}`}>
                        <div
                          className={`glass-card gradient-border p-7 group hover:bg-white/[0.05] transition-all duration-300 ${
                            isLeft ? 'md:mr-8' : 'md:ml-8'
                          }`}
                        >
                          <div className={`flex items-center gap-4 mb-4 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                            <div className="w-10 h-10 rounded-lg bg-blue-500/15 border border-blue-500/20 flex items-center justify-center">
                              <Icon size={18} className="text-blue-400" />
                            </div>
                            <span className="text-xs font-bold tracking-widest text-blue-400/60 uppercase">
                              Step {step.step}
                            </span>
                          </div>
                          <h3 className="text-xl font-black text-white mb-2">{step.title}</h3>
                          <p className="text-slate-500 text-sm leading-relaxed">{step.text}</p>
                        </div>
                      </div>

                      {/* Center dot */}
                      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-blue-500 border-4 border-[#020818] items-center justify-center z-10" />
                    </div>
                  </AnimateIn>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Why this works */}
      <section className="py-20 px-6 md:px-12 bg-[#030b1a]">
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <div className="text-center mb-14">
              <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-3">
                Structure & Clarity
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
                Why This Process Works
              </h2>
            </div>
          </AnimateIn>
          <div className="grid md:grid-cols-3 gap-6">
            {whyItems.map((item, i) => (
              <AnimateIn key={item.title} delay={i * 0.1}>
                <div className="glass-card gradient-border p-8 text-center h-full hover:bg-white/[0.05] transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-blue-500/15 border border-blue-500/20 flex items-center justify-center mx-auto mb-5">
                    <span className="text-blue-400 font-black">{i + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.text}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <AnimateIn>
            <h2 className="text-3xl font-black text-white mb-5">Ready to begin?</h2>
            <p className="text-slate-400 mb-8 text-lg">
              Start with a request — send your product list and we will handle the rest.
            </p>
            <Link href="/contact" className="btn-primary text-base px-9 py-4">
              Start a Request
              <ChevronRight size={16} />
            </Link>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
