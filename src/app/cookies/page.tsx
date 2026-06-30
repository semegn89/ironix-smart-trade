import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Cookie Policy | IRONIX SMART TRADE S.R.L.',
  description: 'Cookie policy for IRONIX SMART TRADE S.R.L. website — EU ePrivacy compliant.',
  robots: { index: false },
}

const cookieTable = [
  {
    name: 'ironix_cookie_consent',
    type: 'Strictly Necessary',
    purpose: 'Stores your cookie consent preferences to avoid re-displaying the banner on every visit.',
    duration: '12 months',
    provider: 'ironixsmartrade.ro',
  },
  {
    name: 'Session cookies',
    type: 'Strictly Necessary',
    purpose: 'Temporary cookies required for basic website functionality. Deleted when the browser is closed.',
    duration: 'Session',
    provider: 'ironixsmartrade.ro',
  },
]

export default function CookiesPage() {
  return (
    <main className="pt-40 pb-28 px-6 md:px-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-3">Legal</p>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">Cookie Policy</h1>
          <p className="text-slate-500 text-sm">Last updated: June 2026 · IRONIX SMART TRADE S.R.L.</p>
        </div>

        <div className="space-y-10 text-sm text-slate-400 leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-white mb-3">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files stored on your device (computer, tablet or mobile phone)
              when you visit a website. They are widely used to make websites work correctly, improve
              efficiency and provide basic reporting information to website operators.
            </p>
            <p className="mt-3">
              Cookies can be "persistent" (they remain on your device until they expire or are
              deleted) or "session" cookies (deleted when you close your browser).
            </p>
          </div>

          <div className="border-t border-white/[0.05] pt-8">
            <h2 className="text-lg font-bold text-white mb-3">2. How We Use Cookies</h2>
            <p>
              The IRONIX SMART TRADE S.R.L. website uses a minimal number of cookies. We do not use
              advertising cookies, social media tracking cookies or third-party profiling cookies.
            </p>
            <p className="mt-3">
              Currently, the website uses only <strong className="text-white">strictly necessary
              cookies</strong>, which are essential for the basic operation of the website and do not
              require your prior consent under EU law. We also store your cookie preference choice.
            </p>
          </div>

          <div className="border-t border-white/[0.05] pt-8">
            <h2 className="text-lg font-bold text-white mb-4">3. Cookies We Use</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.08]">
                    {['Cookie Name', 'Type', 'Purpose', 'Duration', 'Provider'].map((h) => (
                      <th key={h} className="text-left py-3 px-3 text-slate-500 font-semibold tracking-wide uppercase">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {cookieTable.map((c, i) => (
                    <tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-3 text-white font-medium">{c.name}</td>
                      <td className="py-4 px-3">
                        <span className="px-2 py-0.5 rounded-md bg-green-500/10 border border-green-500/20 text-green-400 text-[11px] font-semibold">
                          {c.type}
                        </span>
                      </td>
                      <td className="py-4 px-3 text-slate-400">{c.purpose}</td>
                      <td className="py-4 px-3 text-slate-400 whitespace-nowrap">{c.duration}</td>
                      <td className="py-4 px-3 text-slate-500">{c.provider}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="border-t border-white/[0.05] pt-8">
            <h2 className="text-lg font-bold text-white mb-3">4. Third-Party Cookies</h2>
            <p>
              At this time, our website does not load third-party scripts (analytics, advertising,
              social media widgets) that would set third-party cookies on your device. If this
              changes in the future, this Cookie Policy will be updated accordingly, and your consent
              will be requested where required by law.
            </p>
          </div>

          <div className="border-t border-white/[0.05] pt-8">
            <h2 className="text-lg font-bold text-white mb-3">5. Managing Cookies</h2>
            <p>
              You can control and/or delete cookies as you wish. You can delete all cookies currently
              stored on your device and you can configure most browsers to prevent them from being
              placed. However, blocking strictly necessary cookies may affect website functionality.
            </p>
            <p className="mt-3">
              To manage cookies through your browser, consult the help documentation of your
              browser:
            </p>
            <ul className="mt-3 space-y-1 list-disc list-inside text-slate-500">
              <li>Google Chrome: Settings → Privacy and security → Cookies</li>
              <li>Mozilla Firefox: Options → Privacy & Security → Cookies</li>
              <li>Safari: Preferences → Privacy → Cookies</li>
              <li>Microsoft Edge: Settings → Cookies and site permissions</li>
            </ul>
            <p className="mt-4">
              You can also revoke or change your cookie consent at any time by clicking the
              "Cookie Settings" link in the footer of this website.
            </p>
          </div>

          <div className="border-t border-white/[0.05] pt-8">
            <h2 className="text-lg font-bold text-white mb-3">6. Legal Basis</h2>
            <p>
              This Cookie Policy is issued in accordance with:
            </p>
            <ul className="mt-3 space-y-1 list-disc list-inside text-slate-500">
              <li>Directive 2002/58/EC (ePrivacy Directive)</li>
              <li>Regulation (EU) 2016/679 (GDPR)</li>
              <li>Romanian Law No. 506/2004 on the processing of personal data and the protection of privacy in the electronic communications sector</li>
            </ul>
          </div>

          <div className="border-t border-white/[0.05] pt-8">
            <h2 className="text-lg font-bold text-white mb-3">7. Changes to This Policy</h2>
            <p>
              We may update this Cookie Policy to reflect changes in technology, legislation or our
              practices. The updated version will always be available on this page.
            </p>
          </div>

          <div className="border-t border-white/[0.05] pt-8">
            <h2 className="text-lg font-bold text-white mb-3">8. Contact</h2>
            <p>
              For questions about our use of cookies or this policy, contact us at:{' '}
              <span className="text-white font-medium">
                IRONIX SMART TRADE S.R.L., București Sector 3, Drumul Gura Caliței, Nr. 4-32, Bloc 5, Scara A, Apartament B23, Romania
              </span>
              . See also our{' '}
              <Link href="/privacy" className="text-blue-400 hover:text-blue-300 transition-colors">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
