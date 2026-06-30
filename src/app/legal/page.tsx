import type { Metadata } from 'next'
import Link from 'next/link'
import { Building2, Hash, MapPin, Phone, FileText } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Legal Notice | IRONIX SMART TRADE S.R.L.',
  description: 'Legal notice and company information for IRONIX SMART TRADE S.R.L. — registered in Romania.',
  robots: { index: false },
}

const companyData = [
  { label: 'Company name', value: 'IRONIX SMART TRADE S.R.L.', icon: Building2 },
  { label: 'Legal form', value: 'Societate cu Răspundere Limitată (SRL) — Private limited liability company', icon: FileText },
  { label: 'CUI (Tax ID)', value: '54264923', icon: Hash },
  { label: 'Registration number', value: 'J2026017521000', icon: Hash },
  { label: 'EUID', value: 'ROONRC.J2026017521000', icon: Hash },
  { label: 'Registered office', value: 'București Sector 3, Drumul Gura Caliței, Nr. 4-32, Bloc 5, Scara A, Apartament B23, Romania', icon: MapPin },
  { label: 'Phone', value: '0773858052', icon: Phone },
  { label: 'Administrator', value: 'FLOARE GABRIEL-CORNEL', icon: Building2 },
  { label: 'CAEN code', value: '4672 — Wholesale trade of motor vehicle parts and accessories', icon: FileText },
  { label: 'Supervisory authority', value: 'Oficiul Național al Registrului Comerțului (ONRC) — onrc.ro', icon: Building2 },
]

export default function LegalPage() {
  return (
    <main className="pt-40 pb-28 px-6 md:px-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-3">Legal</p>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">Legal Notice</h1>
          <p className="text-slate-500 text-sm">
            Company identification and statutory information — IRONIX SMART TRADE S.R.L.
          </p>
        </div>

        <div className="glass-card border border-white/[0.06] p-8 mb-10 rounded-2xl">
          <p className="text-slate-400 text-sm leading-relaxed">
            In accordance with applicable Romanian law and EU regulations, the following information
            is provided to identify the legal entity responsible for this website and its content.
          </p>
        </div>

        {/* Company data table */}
        <section className="mb-12">
          <h2 className="text-lg font-bold text-white mb-5">Company Information</h2>
          <div className="glass-card border border-white/[0.06] rounded-2xl overflow-hidden">
            {companyData.map(({ label, value, icon: Icon }, i) => (
              <div
                key={label}
                className={`flex gap-5 items-start px-7 py-5 ${
                  i < companyData.length - 1 ? 'border-b border-white/[0.04]' : ''
                } hover:bg-white/[0.02] transition-colors`}
              >
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon size={14} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">{label}</p>
                  <p className="text-slate-300 text-sm font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-8 text-sm text-slate-400 leading-relaxed">
          <div className="border-t border-white/[0.05] pt-8">
            <h2 className="text-lg font-bold text-white mb-3">Scope of Website</h2>
            <p>
              This website is operated by IRONIX SMART TRADE S.R.L. for informational and B2B
              commercial purposes. It is intended for business clients, trade partners and companies
              seeking automotive parts and accessories supply services.
            </p>
            <p className="mt-3">
              The content of this website does not constitute a legally binding offer unless
              explicitly confirmed in writing by a company representative.
            </p>
          </div>

          <div className="border-t border-white/[0.05] pt-8">
            <h2 className="text-lg font-bold text-white mb-3">Intellectual Property</h2>
            <p>
              All content on this website — including text, structure, design and graphics — is the
              property of IRONIX SMART TRADE S.R.L. or used under appropriate licence. Reproduction,
              distribution or public disclosure of any part of this website without prior written
              consent is prohibited.
            </p>
          </div>

          <div className="border-t border-white/[0.05] pt-8">
            <h2 className="text-lg font-bold text-white mb-3">Limitation of Liability</h2>
            <p>
              IRONIX SMART TRADE S.R.L. makes every effort to ensure that the information on this
              website is accurate and up to date. However, we do not warrant the completeness or
              accuracy of the content and accept no liability for errors, omissions or any outcomes
              resulting from reliance on information presented on this website.
            </p>
            <p className="mt-3">
              We are not responsible for the content of external websites linked from this website.
              Links to third-party websites are provided for informational purposes only.
            </p>
          </div>

          <div className="border-t border-white/[0.05] pt-8">
            <h2 className="text-lg font-bold text-white mb-3">Applicable Law</h2>
            <p>
              This website and all disputes arising from its use are governed by Romanian law. The
              competent courts are those of the jurisdiction where IRONIX SMART TRADE S.R.L. has its
              registered office, unless otherwise required by mandatory EU consumer law.
            </p>
          </div>

          <div className="border-t border-white/[0.05] pt-8">
            <h2 className="text-lg font-bold text-white mb-3">Data Protection</h2>
            <p>
              For information on how we process personal data, see our{' '}
              <Link href="/privacy" className="text-blue-400 hover:text-blue-300 transition-colors">
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link href="/cookies" className="text-blue-400 hover:text-blue-300 transition-colors">
                Cookie Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
