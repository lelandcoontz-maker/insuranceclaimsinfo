import Link from 'next/link'
import { CalloutBox } from '@/components/content/CalloutBox'

export const meta = {
  title: "When a Nevada Insurance Company Pays Only Part of a Claim",
  description:
    "Nevada rules for partial payments and partial denials: pay the undisputed amount, no full release on a partial-payment check, a written reason that names the policy provision, and an explanation for low offers.",
  seoDescription:
    "Nevada rules when an insurance company pays only part of a claim: the undisputed amount, release wording on checks, written denials, explaining low offers.",
  summary:
    "When a Nevada insurance company disputes part of a claim, Nevada's regulations call for it to pay the parts not in dispute where that can be done without prejudice to anyone with an interest in the claim. A check for a partial payment may not carry language releasing the insurance company from its total liability. A denial based on a policy provision has to be in writing and name the provision, and Nevada's unfair-practices statute covers explaining an offer, not only a denial.",
}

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
          advice. For legal questions about a specific claim, consult a licensed Nevada attorney.
        </p>
      </CalloutBox>

      <p className={p}>
        Most of these rules come from Nevada&apos;s claim-handling regulations (NAC 686A.600 to
        686A.690), which the Nevada Division of Insurance administers, and from the unfair claims
        practices statute, NRS 686A.310, which gives an insured a right to sue for damages caused by
        the practices it lists. The deadlines that go with them are in{' '}
        <Link href="/resources/nevada-insurance-claim-deadlines" className={link}>
          Nevada Insurance Claim Deadlines
        </Link>
        .
      </p>

      <h2 className={h2}>The undisputed part is supposed to be paid</h2>
      <p className={p}>NAC 686A.675(7):</p>
      <blockquote className={quote}>
        &ldquo;Except for a claim involving health insurance, any case involving a claim in which
        there is a dispute over any portion of the insurance policy coverage, payment for the portion
        or portions not in dispute must be made notwithstanding the existence of the dispute where
        payment can be made without prejudice to any interested party.&rdquo;
      </blockquote>
      <p className={p}>
        Say the insurance company accepts the water damage to the kitchen but disputes the roof. If
        the kitchen portion is not in dispute, the rule calls for it to be paid without waiting for
        the roof dispute to end, where that can be done without prejudice to anyone with an interest
        in the claim. Whether a particular amount is undisputed depends on the claim.
      </p>
      <p className={p}>
        Once a claim is accepted, NAC 686A.675(1) adds that the insurance company &ldquo;shall pay
        the claim within 30 days after it is accepted,&rdquo; with interest at the NRS 99.040 rate if
        it pays late.
      </p>

      <h2 className={h2}>A partial-payment check should not carry a full release</h2>
      <p className={p}>NAC 686A.660(6):</p>
      <blockquote className={quote}>
        &ldquo;No insurer may issue a check or draft in partial settlement of a loss or claim under a
        specific coverage if the check or draft contains language which releases the insurer or its
        insured from its total liability.&rdquo;
      </blockquote>
      <p className={p}>And NAC 686A.660(5):</p>
      <blockquote className={quote}>
        &ldquo;No insurer may request a first-party claimant to sign a release which extends beyond
        the condition or occurrence which gave rise to the claim payment.&rdquo;
      </blockquote>
      <p className={p}>
        Some policyholders hesitate to cash a partial payment because they worry it ends the claim.
        These rules restrict release language on partial-payment checks and first-party releases.
        The effect of particular wording depends on the document, and some policyholders ask the
        insurance company in writing about settlement wording on a partial payment before signing.
      </p>

      <h2 className={h2}>A denied part needs a written reason that names the provision</h2>
      <p className={p}>NAC 686A.675(1):</p>
      <blockquote className={quote}>
        &ldquo;No insurer may deny a claim on the grounds of a specific policy provision, condition
        or exclusion unless reference to that provision, condition or exclusion is included in the
        denial. The denial must be given to the claimant in writing and filed and retained in the
        insurer&apos;s claim file.&rdquo;
      </blockquote>
      <p className={p}>
        If a claim is denied for other reasons and not in writing, NAC 686A.675(2) says &ldquo;an
        appropriate notation must be made in the claim file of the insurer.&rdquo;
      </p>
      <p className={p}>
        When the insurance company denies a claim, or part of one, on the grounds of a specific
        policy provision, condition or exclusion, the rule calls for a written denial that names it.
        An adjuster&apos;s statement on the phone that an item &ldquo;isn&apos;t covered&rdquo;
        because of an exclusion is the kind of denial the rule describes. A written reason gives the
        policyholder something specific to answer, and it often shows whether the insurance company
        looked at the right facts.
      </p>

      <h2 className={h2}>&ldquo;Someone else should pay&rdquo;</h2>
      <p className={p}>NAC 686A.675(4):</p>
      <blockquote className={quote}>
        &ldquo;Insurers may not fail to settle first-party claims on the basis that responsibility
        for payment should be assumed by others except as provided by policy provisions.&rdquo;
      </blockquote>
      <p className={p}>
        This can come up when an insurance company points to a contractor, a neighbor or another
        policy as the one who should pay. The rule bars failing to settle a first-party claim on that
        basis, except as the policy itself provides.
      </p>

      <h2 className={h2}>What the statute adds</h2>
      <p className={p}>
        Three of the 16 unfair practices in NRS 686A.310(1) bear directly on partial payments:
      </p>
      <blockquote className={`${quote} space-y-3`}>
        <p>
          &ldquo;(i) Failing, upon payment of a claim, to inform insureds or beneficiaries of the
          coverage under which payment is made.&rdquo;
        </p>
        <p>
          &ldquo;(l) Failing to settle claims promptly, where liability has become reasonably clear,
          under one portion of the insurance policy coverage in order to influence settlements under
          other portions of the insurance policy coverage.&rdquo;
        </p>
        <p>
          &ldquo;(n) Failing to provide promptly to an insured a reasonable explanation of the basis
          in the insurance policy, with respect to the facts of the insured&apos;s claim and the
          applicable law, for the denial of the claim or for an offer to settle or compromise the
          claim.&rdquo;
        </p>
      </blockquote>
      <p className={p}>
        Item (n) covers an offer, not only a denial: it calls for a prompt, reasonable explanation of
        the policy, factual and legal basis for an offer to settle or compromise. Whether a
        particular explanation meets that standard depends on the claim.
      </p>
      <p className={p}>
        A federal trial court in Nevada, ruling at summary judgment in{' '}
        <em>Iovino v. AmTrust Financial Services</em> (D. Nev. 2025), described how a missing
        explanation can cause harm:{' '}
        <em>
          &ldquo;A reasonable juror may also infer that he was damaged by the lack of explanation for
          the defendants&apos; much lower value for his claim because he could not know what
          additional evidence was lacking to support the higher amount he was claiming or why the
          evidence he provided was insufficient.&rdquo;
        </em>{' '}
        The court was saying a jury could draw that inference on the record before it. That is one
        federal trial court&apos;s ruling, not a Nevada Supreme Court holding or a general rule.
      </p>
      <p className={p}>
        More on the statute and who can be sued under it:{' '}
        <Link href="/resources/nevada-unfair-claims-practices-686a-310" className={link}>
          Suing an Insurance Company in Nevada for Unfair Claims Practices (NRS 686A.310)
        </Link>
        .
      </p>

      <h2 className={h2}>The suit clock on the denied part</h2>
      <p className={p}>
        A letter denying part of a claim can start the policy&apos;s suit deadline running for that
        part, even while the rest of the claim is still being paid or discussed. Reopening or
        continuing to discuss the denied part may pause it again. The Nevada cases are in{' '}
        <Link href="/resources/nevada-insurance-suit-deadline" className={link}>
          How Long to Sue an Insurance Company in Nevada
        </Link>
        .
      </p>

      <h2 className={h2}>What usually moves a partial payment</h2>
      <p className={p}>
        In our experience, a partial payment is rarely the insurance company&apos;s final word. The
        difference between what was paid and what the claim is worth usually sits in specific line
        items: a room left out of the estimate, a repair method that won&apos;t match the rest of the
        house, a price below what local contractors charge, or contents that were never counted.
      </p>
      <p className={p}>
        A written, item-by-item comparison of the insurance company&apos;s estimate against the
        actual damage gives the adjuster something concrete to answer. It sometimes gets the file
        sent to someone more senior, a request for more information, or a re-inspection. A
        re-inspection is often where additional money is found. Citing the regulations above helps
        show the dispute is being handled carefully; on its own, it seldom changes the number.
      </p>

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
