import Link from 'next/link'
import { CalloutBox } from '@/components/content/CalloutBox'

export const meta = {
  title: "Public Adjusters in Nevada: What the Law Says",
  description:
    "What Nevada law says about public adjusters: the definition, licensing, the conduct rules in NRS 684A.165, what Nevada's adjuster law does not cover (including fees), and how it compares with California.",
  seoDescription:
    "What Nevada law says about public adjusters: the NRS 684A definition, licensing, conduct rules, what it does not cover (including fees), vs. California.",
  summary:
    "In Nevada, a public adjuster is a licensed adjuster who represents only the financial interests of the insured. Nevada's adjuster statute sets general conduct rules: honesty, no legal advice, no representing both sides. It does not set a fee cap or required contract terms for public adjusters, so those come down to the contract between the public adjuster and the policyholder.",
}

const th = 'px-4 py-2 text-left border border-gray-300'
const td = 'px-4 py-2 border border-gray-300 align-top'
const p = 'text-gray-700 leading-relaxed mb-4'
const h2 = 'text-2xl font-bold text-[#1F3964] mb-4 mt-8'
const quote = 'border-l-4 border-gray-300 pl-4 my-3 italic text-gray-700'
const link = 'text-[#2E74B5] hover:underline'

const rows: [string, string, string][] = [
  [
    'Who the public adjuster represents',
    'The insured named in the policy (NRS 684A.030(2))',
    'The insured (Ins. Code 15000 et seq.)',
  ],
  [
    'Conduct rules',
    'General adjuster standards (NRS 684A.165)',
    'Detailed public adjuster rules in the Insurance Code',
  ],
  ['Required contract terms', 'None specific to public adjusters', 'Set by statute (Ins. Code 15027)'],
  ['Cancellation period', 'None in the adjuster chapter', 'Set by statute'],
  [
    'Fee',
    'Set by the contract; no cap in the adjuster chapter',
    'Set by the contract, subject to Ins. Code 15027 requirements',
  ],
  ['Solicitation limits', 'None specific to public adjusters', 'Set by statute'],
]

export default function Content() {
  return (
    <>
      <CalloutBox variant="legal" title="This Article Is Not Legal Advice">
        <p>
          This article is educational commentary by a licensed public adjuster. It is not legal
          advice. For legal questions about a contract or a claim, consult a licensed Nevada
          attorney.
        </p>
      </CalloutBox>

      <h2 className={h2}>What a public adjuster is in Nevada</h2>
      <p className={p}>NRS 684A.030(2):</p>
      <blockquote className={quote}>
        &ldquo;&lsquo;Public adjuster&rsquo; means an adjuster employed by and representing solely
        the financial interests of the insured named in the policy. The term does not include an
        adjuster who investigates, negotiates or settles workers&apos; compensation claims.&rdquo;
      </blockquote>
      <p className={p}>
        The same section defines adjusters on the insurance company&apos;s side: an &ldquo;independent
        adjuster&rdquo; represents &ldquo;the interests of an insurer or a self-insurer&rdquo; as an
        independent contractor, and a &ldquo;company adjuster&rdquo; is a salaried, licensed employee
        of an insurer who investigates, negotiates or settles claims. A public adjuster is hired by
        the policyholder.
      </p>

      <h2 className={h2}>Licensing</h2>
      <p className={p}>
        Public adjusters are licensed by the Nevada Division of Insurance under NRS chapter 684A. A
        license lasts three years and must be renewed (NRS 684A.130). A Nevada resident adjuster must
        keep a place of business in the state that is open to the public, and display the license
        there (NRS 684A.170). Each adjuster must keep a record of every transaction, including a
        &ldquo;statement of any fee, commission or other compensation received or to be
        received,&rdquo; for at least three years after the claim closes (NRS 684A.180).
      </p>
      <p className={p}>A license can be checked through the Division of Insurance.</p>

      <h2 className={h2}>The conduct rules</h2>
      <p className={p}>NRS 684A.165 sets standards of conduct for adjusters, including:</p>
      <blockquote className={`${quote} space-y-3`}>
        <p>
          &ldquo;1. An adjuster shall be honest and fair in all communications with the insured, the
          insurer and the public.&rdquo;
        </p>
        <p>
          &ldquo;3. An adjuster shall not give legal advice and shall not deal directly with any
          policyholder or claimant who is represented by legal counsel without the consent of the
          legal counsel involved.&rdquo;
        </p>
        <p>
          &ldquo;6. An adjuster shall not have any financial interest in any adjustment or acquire for
          himself or herself or any person any interest or title in salvage without first receiving
          written authority from the principal.&rdquo;
        </p>
      </blockquote>
      <p className={p}>Other sections add to that:</p>
      <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
        <li>
          <strong>No representing both sides.</strong> A license can be suspended or revoked &ldquo;If
          the licensee has for compensation represented or attempted to represent both the insurer
          and the insured in the same transaction&rdquo; (NRS 684A.210(1)(c)).
        </li>
        <li>
          <strong>Auto body repair.</strong> A person in the auto body repair business may not be
          licensed as an adjuster (NRS 684A.055).
        </li>
        <li>
          <strong>Money received on a claim.</strong> Through NRS 683A.451, a license can be
          disciplined for &ldquo;Misappropriating, converting or improperly withholding money or
          property received in the course of the business of insurance,&rdquo; and for &ldquo;Using
          fraudulent, coercive or dishonest practices&rdquo; in the business of insurance.
        </li>
        <li>
          <strong>Advertising.</strong> A general rule, not one written for adjusters, bars any person
          from publishing a statement &ldquo;with respect to the business of insurance&rdquo; that is
          &ldquo;untrue, deceptive or misleading&rdquo; (NRS 686A.040).
        </li>
      </ul>
      <p className={p}>
        NRS 684A.035 also says that &ldquo;The provisions of NRS 683A.341 and 686A.310 apply to
        adjusters.&rdquo; NRS 686A.310 is Nevada&apos;s list of unfair claims practices; more on it in{' '}
        <Link href="/resources/nevada-unfair-claims-practices-686a-310" className={link}>
          Suing an Insurance Company in Nevada for Unfair Claims Practices (NRS 686A.310)
        </Link>
        .
      </p>

      <h2 className={h2}>What Nevada&apos;s adjuster law does not cover</h2>
      <p className={p}>
        Nevada&apos;s adjuster statute and regulations (NRS and NAC chapter 684A) contain no rules
        written specifically for public adjusters on:
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-1 text-gray-700">
        <li>a cap on fees</li>
        <li>what a public adjuster contract must say</li>
        <li>a period for canceling a public adjuster contract</li>
        <li>when or how a public adjuster may solicit business after a disaster</li>
        <li>a separate trust account or a bond</li>
      </ul>
      <p className={p}>
        Other Nevada laws, such as general consumer-protection statutes, may still apply to a
        particular contract; that is a question for a Nevada attorney. Within the adjuster chapter,
        the fee and the contract terms are set by the agreement between the public adjuster and the
        policyholder, subject to other applicable law.
      </p>
      <p className={p}>
        Because Nevada sets no standard terms, the written contract carries more weight. Policyholders
        comparing public adjusters often look at the fee and what it applies to (for example, whether
        it applies to money the insurance company had already paid or offered), how either side can
        end the agreement, and how claim payments are handled.
      </p>

      <h2 className={h2}>Nevada and California compared</h2>
      <div className="overflow-x-auto mb-6">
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
            {rows.map(([topic, nv, ca], i) => (
              <tr key={topic} className={i % 2 ? 'bg-gray-50' : undefined}>
                <td className={`${td} font-medium`}>{topic}</td>
                <td className={td}>{nv}</td>
                <td className={td}>{ca}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className={h2}>Who to talk to</h2>
      <p className={p}>
        A licensed public adjuster can review an insurance claim file to identify underpaid items and
        may be able to use regulatory violations to support negotiation for a more complete
        settlement. A public adjuster may also identify issues that warrant consultation with an
        attorney. Most public adjusters and attorneys will provide a free consultation.
      </p>
    </>
  )
}
