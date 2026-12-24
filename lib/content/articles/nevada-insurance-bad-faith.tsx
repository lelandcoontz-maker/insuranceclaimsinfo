import Link from 'next/link'
import { CalloutBox } from '@/components/content/CalloutBox'

export const meta = {
  title: "Insurance Bad Faith in Nevada: How Courts Decide It",
  description:
    "Nevada lets a policyholder sue an insurance company in tort for refusing, without proper cause, to pay a covered loss. The test the Nevada Supreme Court uses, what damages are possible, and how it differs from the NRS 686A.310 claim.",
  seoDescription:
    "Nevada lets a policyholder sue an insurance company for refusing, without proper cause, to pay a covered loss. The test Nevada courts use and the damages.",
  summary:
    'In Nevada, an insurance company that refuses "without proper cause" to pay its own insured\'s covered loss can be sued in tort for bad faith. The insured has to show the insurance company had no reasonable basis for its position and knew it, or recklessly disregarded it. Nevada\'s usual cap on punitive damages does not apply to an insurance company that acts in bad faith regarding its obligations to provide coverage, though punitive damages require more than bad faith alone.',
}

const th = 'px-4 py-2 text-left border border-gray-300'
const td = 'px-4 py-2 border border-gray-300 align-top'
const p = 'text-gray-700 leading-relaxed mb-4'
const h2 = 'text-2xl font-bold text-[#1F3964] mb-4 mt-8'
const quote = 'border-l-4 border-gray-300 pl-4 my-3 italic text-gray-700'

export default function Content() {
  return (
    <>
      <CalloutBox variant="legal" title="This Article Is Not Legal Advice">
        <p>
          This article is educational commentary by a licensed public adjuster. It is not legal
          advice. Whether a particular claim supports a bad-faith lawsuit is a question for a
          licensed Nevada attorney.
        </p>
      </CalloutBox>

      <h2 className={h2}>Where Nevada bad faith comes from</h2>
      <p className={p}>
        The Nevada Supreme Court recognized the claim in{' '}
        <em>United States Fidelity &amp; Guaranty Co. v. Peterson</em>, 91 Nev. 617 (1975), a case
        about the insured&apos;s own liability policy:
      </p>
      <blockquote className={quote}>
        &ldquo;Where an insurer fails to deal fairly and in good faith with its insured by refusing
        without proper cause to compensate its insured for a loss covered by the policy such conduct
        may give rise to a cause of action in tort for breach of an implied covenant of good faith
        and fair dealing. The duty violated arises not from the terms of the insurance contract but
        is a duty imposed by law, the violation of which is a tort.&rdquo;
      </blockquote>
      <p className={p}>
        The court cited California&apos;s <em>Gruenberg</em> decision. It adopted the rule that
        allows recovery of &ldquo;consequential damages where there has been a showing of bad faith
        by the insurer,&rdquo; and affirmed the judgment for the insured, a contractor who lost his
        business and his credit while the insurance company delayed and refused to pay.
      </p>

      <h2 className={h2}>The test</h2>
      <p className={p}>The Nevada Supreme Court has put it two ways.</p>
      <p className={p}>
        <em>American Excess Insurance Co. v. MGM Grand Hotels</em>, 102 Nev. 601 (1986):
      </p>
      <blockquote className={quote}>
        &ldquo;Bad faith involves an actual or implied awareness of the absence of a reasonable basis
        for denying benefits of the policy.&rdquo;
      </blockquote>
      <p className={p}>
        <em>Powers v. United Services Automobile Ass&apos;n</em>, 114 Nev. 690 (1998), a first-party
        property case (the insured&apos;s boat, which was his home, sank, and the insurance company
        accused him of sinking it on purpose):
      </p>
      <blockquote className={quote}>
        &ldquo;To establish a prima facie case of bad-faith refusal to pay an insurance claim, the
        plaintiff must establish that the insurer had no reasonable basis for disputing coverage, and
        that the insurer knew or recklessly disregarded the fact that there was no reasonable basis
        for disputing coverage.&rdquo;
      </blockquote>
      <p className={p}>
        Two things have to be shown, then. The insurance company&apos;s position had no reasonable
        basis, and the insurance company knew that or recklessly disregarded it. A wrong decision is
        not enough by itself. In <em>American Excess</em>, the court found the insurance
        company&apos;s reading of the policy reasonable, and that ended the bad-faith claim.
      </p>

      <h2 className={h2}>It is not limited to denials</h2>
      <p className={p}>
        In <em>Guaranty National Insurance Co. v. Potter</em>, 112 Nev. 199 (1996), an
        underinsured-motorist case, the court wrote:
      </p>
      <blockquote className={quote}>
        &ldquo;Generally, this court has addressed an insurer&apos;s breach of the implied covenant
        of good faith and fair dealing as the unreasonable denial or delay in payment of a valid
        claim. &hellip; This, however, does not mean that the tort of bad faith is limited to such
        cases.&rdquo;
      </blockquote>
      <p className={p}>
        <em>Potter</em> also stated the test as:{' '}
        <em>
          &ldquo;Bad faith is established where the insurer acts unreasonably and with knowledge that
          there is no reasonable basis for its conduct.&rdquo;
        </em>
      </p>
      <p className={p}>
        Delay comes up often on property claims. In an auto case, a federal trial court applying
        Nevada law let a bad-faith claim based on delay go forward, writing that &ldquo;sitting on a
        claim for an extended period is functionally equivalent to a denial&rdquo; (
        <em>Hackler v. State Farm</em>, 210 F. Supp. 3d 1250 (D. Nev. 2016)). That is a federal
        trial-court statement, not a Nevada Supreme Court holding.
      </p>

      <h2 className={h2}>How the claim was investigated</h2>
      <p className={p}>
        <em>Ainsworth v. Combined Insurance Co. of America</em>, 104 Nev. 587 (1988), was an
        accident-policy claim. The insured had a stroke during a medical test. The insurance company
        denied the claim immediately, and kept denying it through five requests over 18 months. The
        court found that it &ldquo;conducted no independent investigation and utterly failed to
        evaluate fairly the medical evidence it possessed in its claim file.&rdquo; The court
        reinstated the jury&apos;s punitive damages award. It also wrote:
      </p>
      <blockquote className={quote}>
        &ldquo;The relationship of an insured to an insurer is one of special confidence. A consumer
        buys insurance for security, protection, and peace of mind.&rdquo;
      </blockquote>
      <p className={p}>
        A recent property example shows how this plays out on an estimate dispute. In{' '}
        <em>Saronic Investments v. Navigators Group</em> (D. Nev. 2026), a Reno motel fire, a federal
        trial court let a bad-faith claim go forward at an early stage, taking the policyholder&apos;s
        allegations as true. The allegations were that the insurance company rejected the
        policyholder&apos;s estimates for lacking a level of detail that was not possible before
        demolition, relied on its own estimate despite known omissions, and accused the policyholder
        of inflating the claim. Those were allegations, not findings.
      </p>

      <h2 className={h2}>A duty &ldquo;fiduciary in nature&rdquo;</h2>
      <p className={p}>
        In <em>Powers</em>, the court approved a jury instruction that the relationship between the
        insurance company and its insured &ldquo;was fiduciary in nature.&rdquo; In its 1999 order on
        rehearing, it quoted the instruction (&ldquo;The duty owed by an insurance company to an
        insured is fiduciary in nature&rdquo;) and said this &ldquo;does not equate to the creation
        of a new cause of action.&rdquo; In <em>Powers</em>, the court said the jury could have found
        a breach of that duty in the insurance company&apos;s failure to comply with the
        insured&apos;s reasonable requests: photographs used at his examination under oath, a chance
        to be present when the boat was raised, and preservation of the evidence.
      </p>
      <p className={p}>
        In a later liability case, <em>Allstate Insurance Co. v. Miller</em>, 125 Nev. 300 (2009),
        the court described &ldquo;the special relationship between the insured and the insurer,
        which is similar to a fiduciary relationship.&rdquo; That wording describes the
        relationship; it does not create a separate claim. Both statements are in the Nevada cases.
      </p>

      <h2 className={h2}>Bad faith and NRS 686A.310 are different claims</h2>
      <p className={p}>
        Nevada also has a statute, NRS 686A.310, that lists 16 unfair claims practices and makes an
        insurance company liable to its insured for damages they cause. Federal courts in Nevada
        treat the two as separate. In{' '}
        <em>Pioneer Chlor Alkali Co. v. National Union Fire Insurance Co.</em>, 863 F. Supp. 1237 (D.
        Nev. 1994), a federal trial-court order written by a magistrate judge explained:
      </p>
      <blockquote className={quote}>
        &ldquo;Bad faith exists where an insurer denies a claim without any reasonable basis and with
        knowledge that no reasonable basis exists to deny the claim. In contrast, the provisions of
        NRS 686A.310 address the manner in which an insurer handles an insured&apos;s claim whether
        or not the claim is denied.&rdquo;
      </blockquote>
      <p className={p}>
        In that case, the bad-faith claim failed, but the statutory claim went forward. A dispute can
        involve one claim, the other, or both. See{' '}
        <Link href="/resources/nevada-unfair-claims-practices-686a-310" className="text-[#2E74B5] hover:underline">
          Suing an Insurance Company in Nevada for Unfair Claims Practices (NRS 686A.310)
        </Link>
        .
      </p>

      <h2 className={h2}>Damages, including punitive damages</h2>
      <p className={p}>
        Because bad faith is a tort, the damages can go beyond the unpaid policy benefits. What can be
        recovered depends on the facts and is a question for a Nevada attorney.
      </p>
      <p className={p}>
        Punitive damages are separate and harder to get. NRS 42.005(1) allows them only &ldquo;where
        it is proven by clear and convincing evidence that the defendant has been guilty of
        oppression, fraud or malice, express or implied.&rdquo; Proof of bad faith alone does not
        meet that standard. In <em>Peterson</em>, the court found bad faith but held that &ldquo;the
        necessary requisites to support punitive damages are not present.&rdquo;
      </p>
      <p className={p}>
        In most cases, NRS 42.005(1) caps punitive damages at three times compensatory damages, or
        $300,000 when compensatory damages are under $100,000. Subsection 2 lifts the cap for:
      </p>
      <blockquote className={quote}>
        &ldquo;(b) An insurer who acts in bad faith regarding its obligations to provide insurance
        coverage.&rdquo;
      </blockquote>
      <p className={p}>
        The cap does not apply, but courts still review the amount. In{' '}
        <em>Albert H. Wohlers &amp; Co. v. Bartgis</em>, 114 Nev. 1249 (1998), a medical-insurance
        case, the court noted the insurance company was outside the cap, then held the awards
        &ldquo;excessive as a matter of state law.&rdquo; <em>Ainsworth</em> was decided under the
        earlier punitive-damages statute, before the current cap was enacted.
      </p>

      <h2 className={h2}>Timing</h2>
      <p className={p}>
        Some federal decisions applying Nevada law have used a four-year period for a bad-faith claim,
        under NRS 11.190(2)(c), and a three-year period for a claim under NRS 686A.310 (
        <em>Williams v. Travelers Home &amp; Marine Insurance Co.</em>, 740 F. App&apos;x 134 (9th
        Cir. 2018), unpublished; <em>Schumacher v. State Farm Fire &amp; Casualty Co.</em>, 467 F.
        Supp. 2d 1090 (D. Nev. 2006)). In <em>Williams</em>, the court said the period &ldquo;does
        not begin to run until the insurer &lsquo;formally denies&rsquo; liability or additional
        benefits.&rdquo; The Nevada Supreme Court has not ruled on these periods, and whether a
        policy&apos;s shorter suit clause also reaches a bad-faith claim has not been decided. When
        the clock started on a particular claim depends on its letters and dates, and is a question
        to ask a Nevada attorney early.
      </p>

      <h2 className={h2}>How Nevada compares with California</h2>
      <p className={p}>
        For California, see{' '}
        <Link href="/resources/bad-faith" className="text-[#2E74B5] hover:underline">
          Bad Faith Insurance Practices
        </Link>
        .
      </p>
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
              <td className={`${td} font-medium`}>Bad-faith tort against one&apos;s own insurance company</td>
              <td className={td}>
                Yes (<em>Peterson</em>, 1975, citing <em>Gruenberg</em>)
              </td>
              <td className={td}>
                Yes (<em>Gruenberg</em>, 1973)
              </td>
            </tr>
            <tr className="bg-gray-50">
              <td className={`${td} font-medium`}>Private lawsuit under the unfair claims practices statute</td>
              <td className={td}>Yes (NRS 686A.310(2))</td>
              <td className={td}>
                No (<em>Moradi-Shalal</em>, 1988)
              </td>
            </tr>
            <tr>
              <td className={`${td} font-medium`}>Insurer&ndash;insured relationship</td>
              <td className={td}>
                Jury instruction approved: &ldquo;fiduciary in nature&rdquo; (<em>Powers</em>); also
                called &ldquo;similar to a fiduciary relationship&rdquo; (<em>Miller</em>)
              </td>
              <td className={td}>Generally not treated as a true fiduciary relationship</td>
            </tr>
            <tr className="bg-gray-50">
              <td className={`${td} font-medium`}>Cap on punitive damages</td>
              <td className={td}>
                Statutory cap, but not for an insurance company acting in bad faith about coverage
                (NRS 42.005(2)(b))
              </td>
              <td className={td}>No statutory cap (Civ. Code 3294)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className={h2}>What this means before any lawsuit</h2>
      <p className={p}>
        Most property claims settle without a lawsuit, and most homeowners want the claim paid, not a
        bad-faith case. In our experience, telling an insurance company it is acting in bad faith
        rarely moves it. What more often moves a claim is getting the insurance company to look
        again: a second review, more information, or a re-inspection. A re-inspection is often where
        additional money is found.
      </p>
      <p className={p}>
        The bad-faith cases do show what a strong record looks like if a dispute escalates: the
        requests made, what the insurance company did with them, how long each step took, and whether
        the insurance company explained its position in writing. Policyholders who keep that record
        from the start leave an attorney something to evaluate.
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
