import Link from 'next/link'
import { CalloutBox } from '@/components/content/CalloutBox'

export const meta = {
  title: "Nevada Wildfire Exclusions: What the 2025 Law Allows",
  description:
    "Since January 1, 2026, Nevada law lets insurance companies exclude wildfire from property policies and sell wildfire-only policies. What the law says, how \"wildfire\" is defined, and the notice rules at renewal.",
  seoDescription:
    "Since 2026, Nevada lets insurance companies exclude wildfire from property policies. What NRS 691A.035 says, how it defines wildfire, and renewal notice.",
  summary:
    "Since January 1, 2026, NRS 691A.035 has permitted an insurance company to exclude wildfire from a property policy it issues, and to offer a policy that covers only wildfire. Whether either appears in a particular policy depends on the insurance company and the policy's own wording. An insurance company that adds a coverage change at renewal generally has to give written notice at least 30 days before the policy expires.",
}

const th = 'px-4 py-2 text-left border border-gray-300'
const td = 'px-4 py-2 border border-gray-300 align-top'
const p = 'text-gray-700 leading-relaxed mb-4'
const h2 = 'text-2xl font-bold text-[#1F3964] mb-4 mt-8'
const quote = 'border-l-4 border-gray-300 pl-4 my-3 italic text-gray-700'
const link = 'text-[#2E74B5] hover:underline'

export default function Content() {
  return (
    <>
      <CalloutBox variant="legal" title="This Article Is Not Legal Advice">
        <p>
          This article is educational commentary by a licensed public adjuster. It is not legal
          advice. Whether a particular loss is covered depends on the policy and the facts, and
          coverage questions about a specific claim may call for a licensed Nevada attorney.
        </p>
      </CalloutBox>

      <h2 className={h2}>What the law says</h2>
      <p className={p}>
        NRS 691A.035 was added by Assembly Bill 376 in the 2025 legislative session. Subsection 1:
      </p>
      <blockquote className={quote}>
        &ldquo;An insurer that issues a policy of property insurance may exclude the peril of wildfire
        from the coverage provided under the policy.&rdquo;
      </blockquote>
      <p className={p}>
        Subsection 2 allows the other side of that: a policy &ldquo;that solely covers the peril of
        wildfire,&rdquo; offered &ldquo;(a) On a standalone basis; or (b) In coordination with a
        policy that excludes the peril of wildfire pursuant to subsection 1.&rdquo;
      </p>
      <p className={p}>
        The wildfire section took effect on January 1, 2026 (AB 376, section 27). Some reports
        describe the whole law as a four-year experiment. Under the enrolled bill, the sections that
        expire on January 1, 2030 are the ones creating a separate regulatory program for new
        insurance products. The wildfire section has no expiration date.
      </p>

      <h2 className={h2}>How the law defines &ldquo;wildfire&rdquo;</h2>
      <p className={p}>Subsection 4:</p>
      <blockquote className={quote}>
        &ldquo;As used in this section, &lsquo;wildfire&rsquo; means an unplanned and uncontrolled
        fire in an area of combustible vegetation that originated from outside any residential or
        commercial property.&rdquo;
      </blockquote>
      <p className={p}>
        Under that definition, the fire must be unplanned and uncontrolled, in an area of
        combustible vegetation, and must have originated outside any residential or commercial
        property. A fire that starts in a kitchen would not meet it. Whether a particular fire does
        depends on those facts.
      </p>
      <p className={p}>
        A policy may define wildfire differently. Subsection 3 allows that only &ldquo;if the
        Commissioner has approved the variance.&rdquo; A policyholder reading a policy with a
        wildfire exclusion might look first at how that policy defines the word.
      </p>
      <p className={p}>
        Some questions the statute does not answer, such as how an exclusion applies to smoke or ash
        damage from a wildfire that never reached the home, depend on the policy&apos;s wording.
      </p>

      <h2 className={h2}>Notice when a renewal changes the coverage</h2>
      <p className={p}>
        Nevada has a general rule about renewals that change coverage. NRS 687B.350(1):
      </p>
      <blockquote className={quote}>
        &ldquo;&hellip;an insurer shall not renew a policy if the renewal includes a change in policy
        or coverage provisions, including a change in rates or premiums charged to the insured,
        unless the insurer notifies the insured in writing of the change in policy or coverage
        provisions at least 30 days before the expiration of the policy. If the insurer fails to
        provide adequate and timely notice, the insurer shall renew the policy using the expiring
        policy or coverage provisions&hellip;&rdquo;
      </blockquote>
      <p className={p}>
        For policies covered by these statutes, the notice must be &ldquo;personally delivered to the
        insured or mailed first class or certified&rdquo; to the insured&apos;s last known address
        (NRS 687B.310(6)). The statute has exceptions, for example a renewal whose only change makes
        the coverage more favorable to the insured.
      </p>
      <p className={p}>
        Insurance companies also generally have to file policy forms and endorsements with the
        Commissioner of Insurance, and have them approved, before using them in Nevada (NRS
        687B.120).
      </p>
      <p className={p}>
        Where wildfire is a concern, a change would usually show up by comparing the renewed policy
        and endorsements with the expiring ones, and in any notice of change that came with the
        renewal.
      </p>

      <h2 className={h2}>Condominium and HOA master policies</h2>
      <p className={p}>
        AB 376 also changed NRS 116.3113, the statute on insurance a unit-owners&apos; association
        must carry. It created a limited exception to the rule that the association&apos;s property
        insurance include the units in certain buildings. The exception covers association property
        insurance &ldquo;which covers the peril of wildfire and which coordinates with or subrogates
        individual policies of property insurance maintained by units&apos; owners that cover the
        peril of wildfire.&rdquo; Condo and townhome owners may want to see how the
        association&apos;s master policy and their own policy fit together on wildfire.
      </p>

      <h2 className={h2}>After a wildfire</h2>
      <p className={p}>
        In August 2026, after the Hawk, Bug, Fred Mountain, Stallion, Oxley and Sombrero fires burned
        more than 150,000 acres in northern Nevada, the Nevada Division of Insurance issued Bulletin
        26-003. It asked insurance companies to give policyholders flexibility on additional living
        expenses during evacuations, noting:
      </p>
      <blockquote className={quote}>
        &ldquo;Some structures may not appear on official evacuation maps as mandatory evacuation
        areas, yet people receive a mobile notice to evacuate immediately.&rdquo;
      </blockquote>
      <p className={p}>
        The bulletin also warned that burn scars are &ldquo;a known risk factor for flooding in areas
        that would generally not be a flood risk.&rdquo; Whether flood after a fire is covered
        depends on the policy&apos;s flood wording and any separate flood policy.
      </p>
      <p className={p}>
        The bulletin asks insurance companies to take these conditions into account in claim
        decisions. It does not change the wording of any policy.
      </p>
      <p className={p}>
        In our experience with fire claims, the largest differences between what an insurance company
        first pays and what a claim is worth tend to come from the scope of the repairs,{' '}
        <Link href="/resources/smoke-damage-claims" className={link}>
          smoke cleaning
        </Link>
        , and contents. Getting the insurance company to look again, often with a re-inspection, is
        where additional money is usually found.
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
            <tr>
              <td className={`${td} font-medium`}>Can a property policy exclude wildfire?</td>
              <td className={td}>Permitted since Jan. 1, 2026, if the policy says so (NRS 691A.035)</td>
              <td className={td}>No comparable law</td>
            </tr>
            <tr className="bg-gray-50">
              <td className={`${td} font-medium`}>Standalone wildfire-only policies</td>
              <td className={td}>
                Permitted (NRS 691A.035(2)); availability depends on what insurance companies offer
              </td>
              <td className={td}>No comparable law</td>
            </tr>
            <tr>
              <td className={`${td} font-medium`}>Notice of coverage changes at renewal</td>
              <td className={td}>
                Written notice at least 30 days before expiration, or renewal on the expiring terms
                (NRS 687B.350)
              </td>
              <td className={td}>Separate California rules</td>
            </tr>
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
