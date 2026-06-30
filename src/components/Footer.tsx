import Link from 'next/link'

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Services', href: '/services' },
      { label: 'Process', href: '/process' },
    ],
  },
  {
    title: 'Trade',
    links: [
      { label: 'Automotive Parts', href: '/products' },
      { label: 'Accessories', href: '/products' },
      { label: 'B2B Requests', href: '/contact' },
    ],
  },
  {
    title: 'Legal Info',
    items: ['CUI: 54264923', 'Reg. No.: J2026017521000', 'EUID: ROONRC.J2026017521000', 'Romania'],
  },
  {
    title: 'Contact',
    items: ['București, Sector 3', 'Drumul Gura Caliței, Nr. 4-32', 'Bloc 5, Scara A, Ap. B23', '0773858052'],
  },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Cookie Policy', href: '/cookies' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Legal Notice', href: '/legal' },
]

export default function Footer() {
  return (
    <footer className="relative bg-[#020818] border-t border-white/[0.06]">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand col */}
          <div className="lg:col-span-1">
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-xl font-black tracking-widest text-white">IRONIX</span>
              <span className="text-xs font-medium tracking-[0.3em] text-blue-400/80 uppercase">ST</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-[220px]">
              B2B automotive parts trade and supply cooperation from Romania.
            </p>
          </div>

          {/* Nav columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold tracking-[0.2em] text-blue-400/80 uppercase mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links
                  ? col.links.map((l) => (
                      <li key={l.label}>
                        <Link
                          href={l.href}
                          className="text-sm text-slate-500 hover:text-slate-300 transition-colors duration-150"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))
                  : col.items?.map((item) => (
                      <li key={item} className="text-sm text-slate-500">
                        {item}
                      </li>
                    ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal links row */}
        <div className="mt-12 pt-8 border-t border-white/[0.05]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <p className="text-slate-600 text-xs">
              © 2026 IRONIX SMART TRADE S.R.L. All rights reserved. · CUI 54264923 · București, Romania
            </p>
            <nav aria-label="Legal navigation" className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-xs text-slate-600 hover:text-slate-400 transition-colors duration-150 whitespace-nowrap"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
          <p className="text-slate-700 text-xs mt-3">
            IRONIX SMART TRADE S.R.L. is registered in Romania. This website is intended for B2B clients only.
          </p>
        </div>
      </div>
    </footer>
  )
}
