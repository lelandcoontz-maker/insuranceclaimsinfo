import type { Metadata } from 'next'
import Link from 'next/link'
import { LetterDownloadCard } from '@/components/letters/LetterDownloadCard'
import { NEVADA_LETTERS } from '@/lib/content/nevada-letters'

export const metadata: Metadata = {
  title: 'Nevada Insurance Claims: What Nevada Law Provides',
  description:
    'Nevada property insurance claim law in plain English: claim deadlines, the right to sue under NRS 686A.310, bad faith, suit deadlines, partial denials, wildfire exclusions and public adjusters.',
  alternates: { canonical: '/nevada' },
}

const link = 'text-[#2E74B5] hover:underline'
const th = 'px-4 py-2 text-left border border-gray-300'
const td = 'px-4 py-2 border border-gray-300 align-top'

const KEY_POINTS: { text: string; href: string }[] = [
  {
    text: 'NRS 686A.310(2) lets an insured sue an insurance company for damages resulting from the unfair claims practices it lists.',
    href: '/resources/nevada-unfair-claims-practices-686a-310',
  },
  {
    text: 'Nevada regulations set deadlines for acknowledging, investigating, accepting or denying, and paying a claim.',
    href: '/resources/nevada-insurance-claim-deadlines',
  },
  {
    text: 'A denial based on a policy provision has to be in writing and name the provision.',
    href: '/resources/nevada-partial-denial-undisputed-payment',
  },
  {
    text: 'Portions of a claim not in dispute are to be paid even while the rest is disputed, where that can be done without prejudice to anyone with an interest in the claim.',
    href: '/resources/nevada-partial-denial-undisputed-payment',
  },
  {
    text: 'Under a 1979 Nevada Supreme Court decision, a policy’s suit deadline is generally paused from notice of the loss until the insurance company formally denies the claim.',
    href: '/resources/nevada-insurance-suit-deadline',
  },
]

const COMPARISON: [string, string, string][] = [
  [
    'Insurance company claim deadlines',
    'Mostly counted in working days (NAC 686A.665–.675)',
    'Counted in calendar days (10 CCR 2695.5, 2695.7)',
  ],
  [
    'Right to sue for unfair claims practices',
    'Yes, for the practices listed in NRS 686A.310',
    'No private right under Ins. Code 790.03(h)',
  ],
  [
    'Suit deadline while the claim is open',
    'Generally paused from notice until formal denial (Clark v. Truck Insurance Exchange)',
    'Generally paused from notice until unconditional denial (Prudential-LMI)',
  ],
  ['Standard fire policy statute', 'None', 'Ins. Code 2071'],
  ['Matching rule for replaced items', 'No Nevada statute or regulation found', '10 CCR 2695.9(a)(2)'],
  [
    'Wildfire exclusions in property policies',
    'Permitted since Jan. 1, 2026, if the policy says so (NRS 691A.035)',
    'No comparable law',
  ],
]

const PAGES: { title: string; href: string; blurb: string }[] = [
  {
    title: 'Nevada Insurance Claim Deadlines',
    href: '/resources/nevada-insurance-claim-deadlines',
    blurb: 'What the insurance company must do and when, under NAC 686A.',
  },
  {
    title: 'Suing an Insurance Company in Nevada for Unfair Claims Practices (NRS 686A.310)',
    href: '/resources/nevada-unfair-claims-practices-686a-310',
    blurb: 'The 16 listed practices, who can be sued, and what courts have said.',
  },
  {
    title: 'Insurance Bad Faith in Nevada',
    href: '/resources/nevada-insurance-bad-faith',
    blurb: 'How Nevada courts decide bad faith, and how it differs from the statute.',
  },
  {
    title: 'How Long to Sue an Insurance Company in Nevada',
    href: '/resources/nevada-insurance-suit-deadline',
    blurb: 'Policy suit clauses, the Clark tolling rule, and the formal-denial cases.',
  },
  {
    title: 'When a Nevada Insurance Company Pays Only Part of a Claim',
    href: '/resources/nevada-partial-denial-undisputed-payment',
    blurb: 'The undisputed amount, release wording on checks, and written denials.',
  },
  {
    title: 'Nevada Wildfire Exclusions: What the 2025 Law Allows',
    href: '/resources/nevada-wildfire-exclusion',
    blurb: 'NRS 691A.035, the definition of wildfire, and renewal notice rules.',
  },
  {
    title: 'Public Adjusters in Nevada: What the Law Says',
    href: '/resources/nevada-public-adjuster',
    blurb: 'The definition, licensing, conduct rules, and what the law does not cover.',
  },
]

export default function NevadaHubPage() {
  return (
    <>
      <section className="bg-[#1F3964] text-white py-14">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-200 mb-2">Nevada</p>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Nevada Insurance Claims: What Nevada Law Provides
          </h1>
          <p className="text-blue-100 leading-relaxed max-w-2xl">
            Nevada handles property insurance claims differently from California. These pages cover
            Nevada statutes, regulations and court decisions for homeowners and property owners, with
            key text quoted word for word.
          </p>
          <p className="text-sm text-blue-200 mt-4">
            Leland Coontz III, Licensed Public Adjuster · Nevada Lic. #4289694 · California Lic.
            #2B53445
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12 space-y-14">
        <section>
          <h2 className="text-2xl font-bold text-[#1F3964] mb-4">Five points of Nevada law</h2>
          <ol className="list-decimal pl-6 space-y-3 text-gray-700 leading-relaxed">
            {KEY_POINTS.map((pt) => (
              <li key={pt.text}>
                {pt.text}{' '}
                <Link href={pt.href} className={link}>
                  More
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#1F3964] mb-4">Nevada and California compared</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-gray-700 border border-gray-300">
              <thead>
                <tr className="bg-[#1F3964] text-white">
                  <th className={th}>
                    <span className="sr-only">Topic</span>
                  </th>
                  <th className={th}>Nevada</th>
                  <th className={th}>California</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map(([topic, nv, ca], i) => (
                  <tr key={topic} className={i % 2 ? 'bg-gray-50' : undefined}>
                    <td className={`${td} font-medium`}>{topic}</td>
                    <td className={td}>{nv}</td>
                    <td className={td}>{ca}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#1F3964] mb-4">Nevada articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PAGES.map((pg) => (
              <Link
                key={pg.href}
                href={pg.href}
                className="block bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow"
              >
                <h3 className="font-bold text-[#1F3964] leading-tight mb-2">{pg.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{pg.blurb}</p>
              </Link>
            ))}
          </div>
        </section>

        <section id="letters">
          <h2 className="text-2xl font-bold text-[#1F3964] mb-2">Sample letters for Nevada claims</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Free sample letters Nevada policyholders can adapt for their own claims. Each quotes the
            Nevada rule it relies on. They are general examples: check the policy wording and the
            facts of the claim before sending.
          </p>
          <div className="grid grid-cols-1 gap-5">
            {NEVADA_LETTERS.map((letter) => (
              <LetterDownloadCard key={letter.id} {...letter} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
            Complaints to the Nevada Division of Insurance
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The Nevada Division of Insurance takes consumer complaints about insurance companies,
            including claim denials and delays. Its complaint page encourages consumers to try to
            resolve the issue with the insurance company first. Complaints can be filed online or by
            mailing the Division&apos;s complaint form. The Division sends a copy of the complaint to the
            insurance company. Nevada&apos;s regulation gives the insurance company 10 working days to
            give the Division an adequate response, and allows it to request an extension of no more
            than 20 working days (NAC 686A.665(2)). The Division&apos;s complaint page gives a different
            figure: it says the insurance company generally must respond within 20 business days.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The Division says it &ldquo;does not provide legal representation or legal advice,&rdquo;
            and that filing a complaint &ldquo;will not extend any time limitations specified in policy
            provisions, statutes, or regulations.&rdquo;
          </p>
          <p className="text-gray-700 leading-relaxed">
            <a
              href="https://doi.nv.gov/Consumers/File-A-Complaint/"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              Nevada Division of Insurance: File a Complaint
            </a>
          </p>
        </section>

        <section className="bg-[#EFF4FB] rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-[#1F3964] mb-3">Who to talk to</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            A licensed public adjuster can review an insurance claim file to identify underpaid items
            and may be able to use regulatory violations to support negotiation for a more complete
            settlement. A public adjuster may also identify issues that warrant consultation with an
            attorney. Most public adjusters and attorneys will provide a free consultation.
          </p>
          <Link href="/contact" className="btn-gold">
            Request a Free Claim Review &rarr;
          </Link>
        </section>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="font-semibold text-sm text-gray-900 mb-1">This Page Is Not Legal Advice</p>
          <p className="text-sm text-gray-600 leading-relaxed">
            These pages are educational commentary by a licensed public adjuster. They are not legal
            advice. For legal questions about a specific claim, consult a licensed Nevada attorney.
            The rest of the library, which focuses mainly on California, is at{' '}
            <Link href="/resources" className={link}>
              Resources
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  )
}
