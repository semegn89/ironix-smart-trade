import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms & Conditions | IRONIX SMART TRADE S.R.L.',
  description: 'Terms and conditions governing B2B use of the IRONIX SMART TRADE S.R.L. website.',
  robots: { index: false },
}

const sections = [
  {
    title: '1. General',
    content: `These Terms and Conditions govern the use of the website operated by IRONIX SMART TRADE S.R.L. ("the Company", "we", "us", "our") and the submission of B2B enquiries through this website.

By accessing and using this website, you confirm that you have read, understood and agree to these Terms. If you do not agree, please do not use this website.

This website is intended exclusively for business users (B2B). It is not directed at consumers within the meaning of EU consumer protection law.`,
  },
  {
    title: '2. About the Company',
    content: `IRONIX SMART TRADE S.R.L. is a Romanian limited liability company (SRL), registered at:

CUI: 54264923
Registration No.: J2026017521000
EUID: ROONRC.J2026017521000
Address: București Sector 3, Drumul Gura Caliței, Nr. 4-32, Bloc 5, Scara A, Apartament B23, Romania

Main activity: Wholesale trade of motor vehicle parts and accessories (CAEN 4672).`,
  },
  {
    title: '3. Website Use',
    content: `This website is provided for informational and B2B commercial enquiry purposes only.

You agree not to:
— Use this website for any unlawful purpose or in violation of applicable law.
— Attempt to gain unauthorised access to any part of the website or its infrastructure.
— Transmit unsolicited commercial messages (spam) through the contact form.
— Scrape, reproduce or redistribute website content without prior written consent.
— Misrepresent your identity or the organisation you represent.

We reserve the right to restrict or terminate access to this website for any user who violates these Terms.`,
  },
  {
    title: '4. Enquiries and Pre-Contractual Information',
    content: `Submitting an enquiry through the contact form constitutes a request for information or a commercial proposal from the Company. It does not constitute a binding order or contract.

A contract is formed only when both parties have agreed in writing to specific commercial terms, including product specifications, quantities, prices and delivery conditions.

The Company reserves the right to decline any enquiry without obligation to provide a reason.`,
  },
  {
    title: '5. Accuracy of Information',
    content: `We make reasonable efforts to ensure that information on this website — including product categories, company details and operational descriptions — is accurate and current.

However, we do not guarantee the completeness or accuracy of any information on this website. Product availability, pricing and commercial terms are always subject to confirmation and may change without prior notice.`,
  },
  {
    title: '6. Intellectual Property',
    content: `All intellectual property rights in the content of this website (including but not limited to text, design, structure and graphics) are owned by IRONIX SMART TRADE S.R.L. or used under licence.

You may view and print content from this website solely for personal, non-commercial reference purposes. Any other use — including reproduction, distribution, modification or public display — requires prior written authorisation from the Company.`,
  },
  {
    title: '7. External Links',
    content: `This website may contain links to third-party websites for informational purposes. We do not control those websites and accept no responsibility for their content, privacy practices or availability.

The inclusion of a link does not imply endorsement by IRONIX SMART TRADE S.R.L.`,
  },
  {
    title: '8. Limitation of Liability',
    content: `To the fullest extent permitted by applicable law, IRONIX SMART TRADE S.R.L. excludes all liability for:
— Loss of profit, revenue, data or business opportunity resulting from use of this website.
— Errors, inaccuracies or omissions in website content.
— Temporary unavailability of the website due to technical issues.

Nothing in these Terms limits liability for fraud, fraudulent misrepresentation, death or personal injury caused by negligence, or any other liability that cannot be excluded under Romanian or EU law.`,
  },
  {
    title: '9. Data Protection',
    content: `We process personal data submitted through this website in accordance with our Privacy Policy. By submitting your data, you confirm that you have read and understood the Privacy Policy.

See: Privacy Policy | Cookie Policy`,
  },
  {
    title: '10. Governing Law and Jurisdiction',
    content: `These Terms are governed by and construed in accordance with the laws of Romania. Any disputes arising from or relating to these Terms or use of this website shall be subject to the exclusive jurisdiction of the competent courts in Bucharest, Romania, unless mandatory provisions of EU law require otherwise.`,
  },
  {
    title: '11. Changes to These Terms',
    content: `We reserve the right to modify these Terms at any time. The current version will always be published on this page with the date of last update. Continued use of the website after changes are published constitutes acceptance of the revised Terms.`,
  },
  {
    title: '12. Contact',
    content: `For questions regarding these Terms, contact us at:

IRONIX SMART TRADE S.R.L.
București Sector 3, Drumul Gura Caliței, Nr. 4-32, Bloc 5, Scara A, Apartament B23, Romania
Phone: 0773858052`,
  },
]

export default function TermsPage() {
  return (
    <main className="pt-40 pb-28 px-6 md:px-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-3">Legal</p>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Terms & Conditions
          </h1>
          <p className="text-slate-500 text-sm">Last updated: June 2026 · IRONIX SMART TRADE S.R.L.</p>
        </div>

        <div className="glass-card border border-white/[0.06] p-8 mb-10 rounded-2xl">
          <p className="text-slate-400 text-sm leading-relaxed">
            These Terms and Conditions apply to B2B users of the IRONIX SMART TRADE S.R.L. website.
            Please read them carefully before submitting any enquiry or using this website. This
            website is not intended for consumers.
          </p>
        </div>

        <div className="space-y-10">
          {sections.map((s) => (
            <div key={s.title} className="border-t border-white/[0.05] pt-8">
              <h2 className="text-lg font-bold text-white mb-4">{s.title}</h2>
              <div className="text-slate-400 text-sm leading-relaxed whitespace-pre-line">
                {s.content.includes('Privacy Policy | Cookie Policy') ? (
                  <>
                    {s.content.split('Privacy Policy | Cookie Policy')[0]}
                    <Link href="/privacy" className="text-blue-400 hover:text-blue-300 transition-colors">
                      Privacy Policy
                    </Link>
                    {' | '}
                    <Link href="/cookies" className="text-blue-400 hover:text-blue-300 transition-colors">
                      Cookie Policy
                    </Link>
                  </>
                ) : (
                  s.content
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
