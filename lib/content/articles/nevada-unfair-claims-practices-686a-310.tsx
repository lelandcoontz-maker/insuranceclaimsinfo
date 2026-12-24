import Link from 'next/link'
import { CalloutBox } from '@/components/content/CalloutBox'

export const meta = {
  title: "Suing an Insurance Company in Nevada for Unfair Claims Practices (NRS 686A.310)",
  seoTitle: "Suing an Insurance Company in Nevada: NRS 686A.310",
  description:
    "Nevada's NRS 686A.310 lists 16 unfair practices in settling claims and makes the insurance company liable to its insured for damages they cause. California has a similar list but bars private lawsuits under it. What the Nevada statute says and who it covers.",
  seoDescription:
    "NRS 686A.310 lists 16 unfair claims practices and makes a Nevada insurance company liable to its insured for resulting damages. What the statute says.",
  summary:
    'NRS 686A.310(1) lists 16 activities that Nevada considers unfair practices in settling claims. Subsection 2 makes an insurance company "liable to its insured for any damages sustained by the insured as a result of" any of them. The claim runs against the insurance company itself, and it requires damages that came from the practice.',
}

const items: [string, string][] = [
  ['a', 'Misrepresenting to insureds or claimants pertinent facts or insurance policy provisions relating to any coverage at issue.'],
  ['b', 'Failing to acknowledge and act reasonably promptly upon communications with respect to claims arising under insurance policies.'],
  ['c', 'Failing to adopt and implement reasonable standards for the prompt investigation and processing of claims arising under insurance policies.'],
  ['d', 'Failing to affirm or deny coverage of claims within a reasonable time after proof of loss requirements have been completed and submitted by the insured.'],
  ['e', 'Failing to effectuate prompt, fair and equitable settlements of claims in which liability of the insurer has become reasonably clear.'],
  ['f', 'Compelling insureds to institute litigation to recover amounts due under an insurance policy by offering substantially less than the amounts ultimately recovered in actions brought by such insureds, when the insureds have made claims for amounts reasonably similar to the amounts ultimately recovered.'],
  ['g', 'Attempting to settle a claim by an insured for less than the amount to which a reasonable person would have believed he or she was entitled by reference to written or printed advertising material accompanying or made part of an application.'],
  ['h', 'Attempting to settle claims on the basis of an application which was altered without notice to, or knowledge or consent of, the insured, or the representative, agent or broker of the insured.'],
  ['i', 'Failing, upon payment of a claim, to inform insureds or beneficiaries of the coverage under which payment is made.'],
  ['j', 'Making known to insureds or claimants a practice of the insurer of appealing from arbitration awards in favor of insureds or claimants for the purpose of compelling them to accept settlements or compromises less than the amount awarded in arbitration.'],
  ['k', 'Delaying the investigation or payment of claims by requiring an insured or a claimant, or the physician of either, to submit a preliminary claim report, and then requiring the subsequent submission of formal proof of loss forms, both of which submissions contain substantially the same information.'],
  ['l', 'Failing to settle claims promptly, where liability has become reasonably clear, under one portion of the insurance policy coverage in order to influence settlements under other portions of the insurance policy coverage.'],
  ['m', 'Failing to comply with the provisions of NRS 687B.310 to 687B.390, inclusive, or 687B.410.'],
  ['n', "Failing to provide promptly to an insured a reasonable explanation of the basis in the insurance policy, with respect to the facts of the insured's claim and the applicable law, for the denial of the claim or for an offer to settle or compromise the claim."],
  ['o', 'Advising an insured or claimant not to seek legal counsel.'],
  ['p', 'Misleading an insured or claimant concerning any applicable statute of limitations.'],
]

export default function Content() {
  return (
    <>
      <CalloutBox variant="legal" title="This Article Is Not Legal Advice">
        <p>
          This article is educational commentary by a licensed public adjuster. It is not legal
          advice. Whether a particular claim supports a lawsuit is a question for a licensed Nevada
          attorney.
        </p>
      </CalloutBox>

      <p className="text-gray-700 leading-relaxed mb-4">
        This article covers Nevada law. California&apos;s approach is different; see the comparison
        below.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">The 16 unfair practices</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        NRS 686A.310(1) says &ldquo;Engaging in any of the following activities is considered to be
        an unfair practice&rdquo;:
      </p>
      <blockquote className="border-l-4 border-gray-300 pl-4 my-3 italic text-gray-700 space-y-3">
        {items.map(([letter, text]) => (
          <p key={letter}>
            ({letter}) {text}
          </p>
        ))}
      </blockquote>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong>The ones that come up on property claims.</strong> In our experience with homeowner
        and commercial property claims, the items that tend to matter are (a) misstating the policy,
        (b) slow responses, (c) slow investigation, (d) slow coverage decisions, (e) not paying once
        the insurance company&apos;s liability is reasonably clear, (f) lowball offers that push the
        policyholder into a lawsuit, (l) holding back one part of the claim to pressure a settlement
        on another, and (n) no real explanation for a denial or an offer.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">The right to sue: subsection 2</h2>
      <blockquote className="border-l-4 border-gray-300 pl-4 my-3 italic text-gray-700">
        &ldquo;In addition to any rights or remedies available to the Commissioner, an insurer is
        liable to its insured for any damages sustained by the insured as a result of the commission
        of any act set forth in subsection 1 as an unfair practice.&rdquo;
      </blockquote>
      <p className="text-gray-700 leading-relaxed mb-4">Three things in that sentence shape how it works:</p>
      <ol className="list-decimal pl-6 mb-4 space-y-2 text-gray-700">
        <li>
          <strong>&ldquo;An insurer is liable.&rdquo;</strong> The claim is against the insurance
          company. In <em>Albert H. Wohlers &amp; Co. v. Bartgis</em>, 114 Nev. 1249 (1998), the
          Nevada Supreme Court held that the statute &ldquo;does not apply to Wohlers because it is
          not an insurer,&rdquo; so a policy administrator was not liable under it. The insurance
          company that issued the policy was. A federal district court applied the same rule in{' '}
          <em>Iovino v. AmTrust Financial Services</em> (D. Nev. 2025), holding that a claims
          administrator was not an &ldquo;insurer&rdquo; under the statute.
        </li>
        <li>
          <strong>&ldquo;To its insured.&rdquo;</strong> The statute protects the insurance
          company&apos;s own policyholder.
        </li>
        <li>
          <strong>&ldquo;Any damages sustained by the insured as a result of.&rdquo;</strong> The
          statute ties recovery to harm the unfair practice caused. It does not set a penalty for
          each violation. What damages can be recovered, and how much, depends on the facts and is a
          question for a Nevada attorney.
        </li>
      </ol>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">One unfair act is enough</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        The statute does not require a pattern. A federal district court in Nevada traced its history
        in <em>Hart v. Prudential Property &amp; Casualty Insurance Co.</em>, 848 F. Supp. 900 (D.
        Nev. 1994). The Nevada Supreme Court has not addressed the point. The original 1975 version
        reached the listed acts only when done often enough to show a general business practice. The
        1987 amendment added the right to sue and, in the court&apos;s words, &ldquo;eliminated the
        language which required that violations of &sect; 686A.310 required a showing of a
        &lsquo;general business practice.&rsquo; Thus, an insurer would be in violation of the
        statute for engaging in a single enumerated unfair act.&rdquo;
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">
        How the claim was handled, not only whether it was denied
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Federal courts in Nevada have treated the statute as separate from bad faith. In{' '}
        <em>Pioneer Chlor Alkali Co. v. National Union Fire Insurance Co.</em>, 863 F. Supp. 1237 (D.
        Nev. 1994), a chlorine-leak claim at a Henderson plant, the order (written by a federal
        magistrate judge) states:
      </p>
      <blockquote className="border-l-4 border-gray-300 pl-4 my-3 italic text-gray-700">
        &ldquo;Bad faith exists where an insurer denies a claim without any reasonable basis and with
        knowledge that no reasonable basis exists to deny the claim. In contrast, the provisions of
        NRS 686A.310 address the manner in which an insurer handles an insured&apos;s claim whether
        or not the claim is denied.&rdquo;
      </blockquote>
      <p className="text-gray-700 leading-relaxed mb-4">
        In that case, the court granted summary judgment for the insurance company on bad faith,
        finding a reasonable basis to deny. It denied summary judgment on the NRS 686A.310 claim
        because factual disputes remained about whether the statute was violated. Later federal
        decisions in Nevada repeat the &ldquo;whether or not the claim is denied&rdquo; line.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        The Nevada Supreme Court has not settled the point. In{' '}
        <em>Deutsche Bank National Trust Co. v. Fidelity National Title Insurance Co.</em> (Nev.
        2023), it wrote that &ldquo;nothing in the statute limits its application to an affirmative
        finding of coverage under the policy.&rdquo; It then decided the case &ldquo;even
        assuming&rdquo; the statute applies without coverage, and held that the allegations in that
        case failed because the violations claimed rested on the denial itself. The broader question
        remains open. The federal cases describe practices tied to how a claim was handled, such as
        slow responses or no reasonable investigation standards, as standing apart from the coverage
        decision.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        The statute also says the insurance company&apos;s liability is &ldquo;in addition to any
        rights or remedies available to the Commissioner.&rdquo; The Commissioner of Insurance keeps
        its own enforcement powers.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">How this differs from California</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        California has a similar list of unfair claims practices in Insurance Code section
        790.03(h). But since <em>Moradi-Shalal v. Fireman&apos;s Fund</em> (1988), a California
        policyholder cannot sue under that statute. Alleged violations may instead be offered as
        evidence in a common-law bad-faith case.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Nevada wrote insurance company liability into the statute itself. Nevada also recognizes a
        separate bad-faith claim under its case law. Whether a particular dispute supports either
        claim is a question for a Nevada attorney. See{' '}
        <Link href="/resources/nevada-insurance-bad-faith" className="text-[#2E74B5] hover:underline">
          Insurance Bad Faith in Nevada
        </Link>
        .
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">
        The Nevada regulations connect to the statute
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        The claim-handling regulations in NAC 686A.600 through 686A.690 set specific deadlines and
        standards. They include 20 working days to acknowledge a claim (NAC 686A.665(1)), 30 working
        days after properly executed proofs of loss to accept or deny (NAC 686A.675(1)), and a
        written denial that names the policy provision when the denial rests on one (NAC
        686A.675(1)). NAC 686A.600(3) adds:{' '}
        <em>
          &ldquo;Acts not specified in NAC 686A.600 to 686A.690, inclusive, may also be deemed to be
          violations of NRS 686A.310.&rdquo;
        </em>{' '}
        A missed regulatory deadline and a statutory unfair practice can overlap, though one is not
        automatically the other. The regulations themselves are enforced by the Division of
        Insurance, and federal courts in Nevada have held that the private lawsuit belongs under the
        statute, not the regulations. See{' '}
        <Link href="/resources/nevada-insurance-claim-deadlines" className="text-[#2E74B5] hover:underline">
          Nevada Insurance Claim Deadlines
        </Link>
        .
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">What this means before any lawsuit</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        In our experience, most property claims are resolved without a lawsuit, and a statute on its
        own does not get anyone paid. Pointing an insurance company at NRS 686A.310 in the middle of
        a claim may not move it much. Many insurance companies are not impressed by a list of their
        own violations.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Where the statute matters most is if the dispute does escalate. Then the record decides how
        strong the claim is: the dates, the letters, what the insurance company said about the
        policy, and what it paid and when. Policyholders who keep that record from the start leave an
        attorney something to evaluate. Without one, the history can be hard to reconstruct later.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Timing matters too. Federal decisions applying Nevada law have used a three-year period for a
        claim under NRS 686A.310 and a four-year period for a bad-faith claim. The three years come
        from NRS 11.190(3)(a) (&ldquo;An action upon a liability created by statute, other than a
        penalty or forfeiture&rdquo;) and the four years from NRS 11.190(2)(c) (
        <em>Williams v. Travelers Home &amp; Marine Insurance Co.</em>, 740 F. App&apos;x 134 (9th
        Cir. 2018), unpublished; <em>Schumacher v. State Farm Fire &amp; Casualty Co.</em>, 467 F.
        Supp. 2d 1090 (D. Nev. 2006)). In <em>Williams</em>, an unpublished decision, the court
        applied the formal-denial rule to the claims before it, saying the period &ldquo;does not
        begin to run until the insurer &lsquo;formally denies&rsquo; liability or additional
        benefits.&rdquo; The Nevada Supreme Court has not ruled on these periods, and whether a
        policy&apos;s shorter suit clause also reaches these claims has not been decided. When the
        clock started on a particular claim depends on its letters and dates.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Insurance companies also have defenses to these claims. Deadlines and defenses are both
        questions for a Nevada attorney, and it is worth asking them early.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">Who to talk to</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        A licensed public adjuster can review an insurance claim file to identify underpaid items and
        may be able to use regulatory violations to support negotiation for a more complete
        settlement. A public adjuster may also identify issues that warrant consultation with an
        attorney. Most public adjusters and attorneys will provide a free consultation.
      </p>
    </>
  )
}
