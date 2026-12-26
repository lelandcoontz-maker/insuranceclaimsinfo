import Link from 'next/link'
import { CalloutBox } from '@/components/content/CalloutBox'

export const meta = {
  title: "AB 597: The Public Adjuster Fee Cap Bill That Did Not Pass",
  description:
    "AB 597 would have capped California Public Adjuster fees at 15% on catastrophe claims. It did not pass. What the bill proposed and what current law says.",
  summary:
    'AB 597 was a California bill that would have capped Public Adjuster fees at 15% on catastrophic-disaster claims and added new contract and solicitation rules. It was held in Senate Appropriations in August 2025 and did not pass before the 2025-2026 session ended. It is not law.',
}

export default function Content() {
  return (
    <>
      <CalloutBox variant="legal" title="This Article Is Not Legal Advice">
        <p>
          This article is educational commentary by a Licensed California Public
          Adjuster. It is not legal advice. For legal questions about your specific
          situation, consult a licensed California attorney.
        </p>
      </CalloutBox>

      <CalloutBox variant="warning" title="AB 597 Status: Did Not Pass">
        <p>
          AB 597 (Assemblymember John Harabedian, D-Pasadena, &ldquo;The Insurance Payment
          Protection Act,&rdquo; sponsored by the California Department of Insurance) is{' '}
          <strong>not law</strong>. The Senate Appropriations Committee held the bill on
          August 29, 2025, and the 2025&ndash;2026 legislative session ended without it passing.
          A similar bill could be introduced in a later session.
        </p>
      </CalloutBox>

      <p className="text-gray-700 leading-relaxed mb-4">
        This page describes a bill that did not become law. None of the provisions described
        below are in effect. Current law continues to govern Public Adjuster contracts and fees.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        What AB 597 Would Have Done
      </h2>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          Cap Public Adjuster fees at <strong>15%</strong> of insurer payments received after
          the contract date, for claims arising from a catastrophic disaster or declared state
          of emergency.
        </li>
        <li>
          Prohibit fees calculated on amounts the insurer paid <em>before</em> the contract
          date.
        </li>
        <li>
          Require PA contracts to specify the services performed and the specific coverages
          addressed.
        </li>
        <li>
          Extend the existing five-calendar-day post-signing cancellation window (which
          currently applies only to catastrophic-disaster-area losses) to also cover losses
          in a declared state-of-emergency area.
        </li>
        <li>
          Restrict solicitation during active loss-producing occurrences and between 6 p.m.
          and 8 a.m.
        </li>
      </ul>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        Current California Law (Not AB 597)
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Public adjuster contracts remain governed by California Insurance Code &sect; 15027 and
        related sections. There is <strong>no statutory percentage cap</strong> on PA fees
        under current law &mdash; the percentage is whatever the written contract specifies.
        Common contract practice in catastrophe contexts is 10%, but that is industry custom,
        not statutory law. For current-law guidance see{' '}
        <Link href="/resources/public-adjuster-fees" className="text-[#2E74B5] underline">
          Public Adjuster fees
        </Link>{' '}
        and{' '}
        <Link href="/resources/what-public-adjuster-does" className="text-[#2E74B5] underline">
          what a Public Adjuster does
        </Link>.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        Read the Bill
      </h2>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          <a
            href="https://leginfo.legislature.ca.gov/faces/billStatusClient.xhtml?bill_id=202520260AB597"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2E74B5] underline"
          >
            California Legislative Information AB-597 page
          </a>{' '}
          &mdash; the official record of the bill&rsquo;s text, amendments, and committee
          actions.
        </li>
        <li>
          <Link
            href="/resources/new-california-insurance-laws-2025-2026"
            className="text-[#2E74B5] underline"
          >
            New California insurance laws for 2025 and 2026
          </Link>{' '}
          &mdash; covers the bills that were signed, vetoed, or did not pass.
        </li>
      </ul>

      <CalloutBox variant="legal" title="Editorial Note">
        <p>
          This page was once published with wording that incorrectly described AB 597 as enacted
          law. That was corrected on May 17, 2026. It was updated on December 26, 2026 to show
          that the session ended without the bill passing.
        </p>
      </CalloutBox>
      <hr className="my-8 border-gray-300" />
      <p className="text-sm text-gray-500 italic">
        This article is for informational purposes only and does not constitute legal advice.
        Insurance policies and applicable law vary by state and by policy form. Consult with a
        licensed professional regarding your specific situation.
      </p>
      <p className="text-sm text-gray-500 mt-4 italic">
        Written by Leland Coontz III, Licensed Public Adjuster, CA License #2B53445.
      </p>
    </>
  )
}
