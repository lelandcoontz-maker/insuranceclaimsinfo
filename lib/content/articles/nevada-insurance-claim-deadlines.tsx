import Link from 'next/link'
import { CalloutBox } from '@/components/content/CalloutBox'

export const meta = {
  title: "Nevada Insurance Claim Deadlines: What the Insurance Company Must Do and When",
  seoTitle: "Nevada Insurance Claim Deadlines (NAC 686A)",
  description:
    "Nevada gives insurance companies 20 working days to acknowledge a claim and 30 working days after proof of loss to accept or deny it. The key Nevada claim deadlines, with the regulation behind each one.",
  seoDescription:
    "Nevada insurance companies get 20 working days to acknowledge a claim and 30 working days after proof of loss to accept or deny it. Each deadline, by rule.",
  summary:
    "A Nevada insurance company has 20 working days to acknowledge a claim. It has 30 working days after receiving properly executed proofs of loss to accept or deny the claim, and 30 days after accepting it to pay. Most of these deadlines are counted in working days, so they run longer on the calendar than the numbers suggest.",
}

const th = 'px-4 py-2 text-left border border-gray-300'
const td = 'px-4 py-2 border border-gray-300 align-top'

export default function Content() {
  return (
    <>
      <CalloutBox variant="legal" title="This Article Is Not Legal Advice">
        <p>
          This article is educational commentary by a licensed public adjuster. It is not legal
          advice. For legal questions about a specific claim, consult a licensed Nevada attorney.
        </p>
      </CalloutBox>

      <p className="text-gray-700 leading-relaxed mb-4">
        This article covers Nevada law. California&apos;s rules are different; see{' '}
        <Link href="/resources/california-claim-deadlines" className="text-[#2E74B5] hover:underline">
          California Insurance Claim Deadlines and Timeframes
        </Link>
        .
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">Where the deadlines come from</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Nevada&apos;s claim-handling deadlines are in the Nevada Administrative Code, chapter 686A,
        sections 600 through 690. They apply to &ldquo;all insurance contracts or policies except
        policies of surety insurance,&rdquo; which includes homeowners, condo, landlord and
        commercial property policies.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">The deadlines</h2>
      <div className="overflow-x-auto mb-6">
        <table className="min-w-full text-sm text-gray-700 border border-gray-300">
          <thead>
            <tr className="bg-[#1F3964] text-white">
              <th className={th}>What the insurance company must do</th>
              <th className={th}>Deadline</th>
              <th className={th}>Starts when</th>
              <th className={th}>Regulation</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}>
                Acknowledge the claim, unless it pays the claim within that time. An acknowledgment
                by phone counts if the insurance company notes it, with the date, in its claim file.
              </td>
              <td className={td}>20 working days</td>
              <td className={td}>It receives notice of the claim</td>
              <td className={td}>NAC 686A.665(1)</td>
            </tr>
            <tr className="bg-gray-50">
              <td className={td}>
                Reply to any pertinent communication from the claimant that &ldquo;reasonably
                suggests that a response is expected&rdquo;
              </td>
              <td className={td}>20 working days</td>
              <td className={td}>It receives the communication</td>
              <td className={td}>NAC 686A.665(3)</td>
            </tr>
            <tr>
              <td className={td}>Provide claim forms, instructions and reasonable help</td>
              <td className={td}>
                &ldquo;Promptly.&rdquo; Doing it within 20 working days also counts as acknowledging
                the claim.
              </td>
              <td className={td}>It receives notice of the claim</td>
              <td className={td}>NAC 686A.665(4)</td>
            </tr>
            <tr className="bg-gray-50">
              <td className={td}>
                Have procedures to begin the investigation, and send notice of the items, statements
                and forms it &ldquo;reasonably believes will be required&rdquo;
              </td>
              <td className={td}>20 working days</td>
              <td className={td}>It receives notice of the claim</td>
              <td className={td}>NAC 686A.670(1)</td>
            </tr>
            <tr>
              <td className={td}>
                Complete the investigation, &ldquo;unless the investigation cannot reasonably be
                completed within that time&rdquo;
              </td>
              <td className={td}>30 days</td>
              <td className={td}>It receives notice of the claim</td>
              <td className={td}>NAC 686A.670(2)</td>
            </tr>
            <tr className="bg-gray-50">
              <td className={td}>Tell the policyholder whether the claim is accepted or denied</td>
              <td className={td}>30 working days</td>
              <td className={td}>It receives &ldquo;properly executed proofs of loss&rdquo;</td>
              <td className={td}>NAC 686A.675(1)</td>
            </tr>
            <tr>
              <td className={td}>If it needs more time to decide: notify the policyholder, with the reasons</td>
              <td className={td}>30 working days</td>
              <td className={td}>It receives the proof of loss</td>
              <td className={td}>NAC 686A.675(3)</td>
            </tr>
            <tr className="bg-gray-50">
              <td className={td}>
                While the investigation stays incomplete: send a letter giving the reasons more time
                is needed
              </td>
              <td className={td}>30 days, then every 30 days</td>
              <td className={td}>It sends the notice that it needs more time</td>
              <td className={td}>NAC 686A.675(3)</td>
            </tr>
            <tr>
              <td className={td}>
                Pay an accepted claim. If it pays late, it owes interest at the NRS 99.040 rate.
              </td>
              <td className={td}>30 days</td>
              <td className={td}>It accepts the claim</td>
              <td className={td}>NAC 686A.675(1)</td>
            </tr>
            <tr className="bg-gray-50">
              <td className={td}>
                Give the Nevada Division of Insurance an adequate response to an inquiry about a
                complaint. It may ask for up to 20 more working days, but has to ask within the first
                10.
              </td>
              <td className={td}>10 working days</td>
              <td className={td}>It receives the Division&apos;s inquiry</td>
              <td className={td}>NAC 686A.665(2)</td>
            </tr>
            <tr>
              <td className={td}>
                Give a policyholder without a lawyer written notice that a suit deadline or policy
                time limit may be running out, if the insurance company is still negotiating with
                that policyholder directly
              </td>
              <td className={td}>60 days before the limit may expire</td>
              <td className={td}>&mdash;</td>
              <td className={td}>NAC 686A.675(5)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong>Working days vs. calendar days.</strong> Twenty working days is about four calendar
        weeks, and 30 working days is about six. Holidays push both out further.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">
        A denial based on the policy has to be in writing and name the provision
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">NAC 686A.675(1):</p>
      <blockquote className="border-l-4 border-gray-300 pl-4 my-3 italic text-gray-700">
        &ldquo;No insurer may deny a claim on the grounds of a specific policy provision, condition
        or exclusion unless reference to that provision, condition or exclusion is included in the
        denial. The denial must be given to the claimant in writing and filed and retained in the
        insurer&apos;s claim file.&rdquo;
      </blockquote>
      <p className="text-gray-700 leading-relaxed mb-4">
        Nevada&apos;s unfair claims practices statute adds a related duty. NRS 686A.310(1)(n) lists
        as an unfair practice:
      </p>
      <blockquote className="border-l-4 border-gray-300 pl-4 my-3 italic text-gray-700">
        &ldquo;Failing to provide promptly to an insured a reasonable explanation of the basis in the
        insurance policy, with respect to the facts of the insured&apos;s claim and the applicable
        law, for the denial of the claim or for an offer to settle or compromise the claim.&rdquo;
      </blockquote>
      <p className="text-gray-700 leading-relaxed mb-4">
        When an adjuster says on the phone that something &ldquo;isn&apos;t covered&rdquo; because of
        an exclusion, the regulation calls for that denial to be put in writing with the exclusion
        named. A written denial that names the policy language gives the policyholder something
        specific to answer. It often shows whether the insurance company looked at the right facts.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">Undisputed amounts</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        NAC 686A.675(7), which applies to every type of claim except health insurance:
      </p>
      <blockquote className="border-l-4 border-gray-300 pl-4 my-3 italic text-gray-700">
        &ldquo;&hellip;any case involving a claim in which there is a dispute over any portion of the
        insurance policy coverage, payment for the portion or portions not in dispute must be made
        notwithstanding the existence of the dispute where payment can be made without prejudice to
        any interested party.&rdquo;
      </blockquote>
      <p className="text-gray-700 leading-relaxed mb-4">
        Say the insurance company agrees the water-damaged kitchen ceiling is covered but disputes
        the roof. Under this rule, the ceiling payment is not supposed to wait for the roof dispute
        to end, unless paying it would prejudice someone with an interest in the claim.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">Disclosure of what the policy covers</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        NAC 686A.660(1) says the insurance company &ldquo;shall fully disclose to first-party
        claimants all pertinent benefits, coverages or other provisions&rdquo; of the policy the
        claim is made under. Two other rules in the same section come up often:
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
        <li>
          NAC 686A.660(3):{' '}
          <em>
            &ldquo;No insurer may deny a claim for failure to exhibit the property without proof of
            demand and unfounded refusal by a claimant.&rdquo;
          </em>
        </li>
        <li>
          NAC 686A.660(4): except where the policy itself sets a time limit, the insurance company
          may not deny a claim over late notice or a late proof of loss unless the delay
          &ldquo;prejudices the insurer&apos;s rights.&rdquo;
        </li>
      </ul>
      <p className="text-gray-700 leading-relaxed mb-4">
        The Nevada Supreme Court takes a similar practical view of proofs of loss. In{' '}
        <em>Walker v. American Bankers Insurance Group</em>, 108 Nev. 533 (1992), it asked
        &ldquo;whether the proof submitted by the insured fulfilled the purpose of the proof of
        loss.&rdquo; An unsigned, unsworn one-page list sent 27 days after a house fire was enough.
        The court also held that, without an express forfeiture clause in the policy, a late proof of
        loss does not bar recovery. <em>Davenport v. Republic Insurance Co.</em>, 97 Nev. 152
        (1981), had said a proof-of-loss clause &ldquo;does not preclude recovery, at least where the
        insured has attempted to comply substantially with it, or where the insurer waived its
        conditions.&rdquo;
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">The policyholder&apos;s own deadline to sue</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        NRS 11.190(1)(b) sets six years for &ldquo;An action upon a contract, obligation or liability
        founded upon an instrument in writing.&rdquo; Many property policies contain their own,
        shorter suit clause.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        The Nevada Supreme Court addressed a 12-month suit clause on a fire claim in{' '}
        <em>Clark v. Truck Insurance Exchange</em>, 95 Nev. 544 (1979). It held:
      </p>
      <blockquote className="border-l-4 border-gray-300 pl-4 my-3 italic text-gray-700">
        &ldquo;We construe the clause to allow the period of limitations to run from the date of the
        casualty, but the period will be tolled from the time appellant gave notice of the loss until
        respondent formally denies liability.&rdquo;
      </blockquote>
      <p className="text-gray-700 leading-relaxed mb-4">
        In other words, the court paused the policy&apos;s suit deadline from the day the insurance
        company was notified of the loss until it formally denied the claim.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong>Partial denials.</strong> Later cases show how this works when part of a claim is
        paid and part is denied:
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
        <li>
          In <em>Walker</em> (1992), the insurance company paid the dwelling and living expenses,
          then wrote that it was closing its file without paying personal property. The court held:
          &ldquo;These statements constitute a formal denial of liability.&rdquo; But the insurance
          company then reconsidered and reopened its file. The court held that &ldquo;the parties
          continued to negotiate&rdquo; until the insurance company filed its own lawsuit asking the
          court to decide coverage, and that the one-year period was tolled until that date.
        </li>
        <li>
          In <em>Davenport v. Republic Insurance Co.</em> (Nev. 1981), the insurance company had
          never formally denied liability, and the court held the suit was not barred.
        </li>
        <li>
          In <em>Saronic Investments v. Navigators Group</em> (D. Nev. 2026), a Reno motel fire, a
          federal trial court ruled at an early stage, taking the policyholder&apos;s allegations as
          true. The insurance company had made a payment it called partial, pending resolution of the
          amount, and talks continued. The court found no formal denial alleged and wrote: &ldquo;If
          there was never a formal denial, the time limitation in the insurance contract never began
          to run.&rdquo;
        </li>
        <li>
          In the other direction, the federal appeals court in <em>Williams v. Travelers</em> (9th
          Cir. 2018, unpublished) treated a letter saying the insurance company was closing its file
          as a formal denial. It said &ldquo;No magic words are necessary.&rdquo;
        </li>
      </ul>
      <p className="text-gray-700 leading-relaxed mb-4">
        Courts decide these questions on the facts. A letter denying part of a claim, or saying the
        file is closed, may start the clock for that part. How that works on a particular claim
        depends on the policy wording, the letters and the dates. A Nevada attorney can look at the
        dates and documents on a specific claim. See{' '}
        <Link href="/resources/nevada-insurance-suit-deadline" className="text-[#2E74B5] hover:underline">
          How Long to Sue an Insurance Company in Nevada
        </Link>
        .
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">
        What a missed deadline actually gets the policyholder
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Most homeowners want the claim paid, not a finding that a regulation was broken. A missed
        deadline does not put money in anyone&apos;s pocket by itself, and many insurance companies
        are not bothered when someone points one out.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        A missed deadline helps in a practical way. A written letter that names the regulation and
        the date sometimes gets the file sent to someone more senior. That person may take a second
        look, ask for more information, or send someone back out to re-inspect. In our experience, a
        re-inspection is often where additional money is found. None of that is guaranteed.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        The deadlines in the NAC regulations are enforced by the Nevada Division of Insurance.
        Federal courts in Nevada have held that a policyholder generally cannot sue on the
        regulations themselves. The facts behind a missed deadline can still matter in a lawsuit
        under the statute.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Missed deadlines matter more if a dispute ends up in court. Nevada is one of the states where
        a policyholder can sue the insurance company directly for the unfair claims practices listed
        in NRS 686A.310. One item on that list is{' '}
        <em>
          &ldquo;Failing to acknowledge and act reasonably promptly upon communications with respect
          to claims arising under insurance policies&rdquo;
        </em>{' '}
        (subsection 1(b)). Whether particular conduct supports such a claim is a question for a
        Nevada attorney. A dated record of the claim&apos;s history is the kind of evidence an
        attorney looks at. See{' '}
        <Link href="/resources/nevada-unfair-claims-practices-686a-310" className="text-[#2E74B5] hover:underline">
          Suing an Insurance Company in Nevada for Unfair Claims Practices (NRS 686A.310)
        </Link>
        .
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">Keeping track</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Many policyholders keep a simple log from the first day: when the loss was reported, when the
        insurance company acknowledged it, when the proof of loss was sent, and the date of every
        letter, email and call. Counting working days from those dates shows roughly when each
        deadline in the table falls. If one passes, some policyholders send a short written request
        asking for the decision or the reasons-for-delay letter, naming the regulation.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4 mt-8">Nevada vs. California at a glance</h2>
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
              <td className={`${td} font-medium`}>Acknowledge the claim</td>
              <td className={td}>20 working days (NAC 686A.665(1))</td>
              <td className={td}>15 calendar days (10 CCR 2695.5(e))</td>
            </tr>
            <tr className="bg-gray-50">
              <td className={`${td} font-medium`}>Accept or deny</td>
              <td className={td}>
                30 working days after properly executed proofs of loss (NAC 686A.675(1))
              </td>
              <td className={td}>40 days after proof of claim (10 CCR 2695.7(b))</td>
            </tr>
            <tr>
              <td className={`${td} font-medium`}>Letters while more time is needed</td>
              <td className={td}>Every 30 days (NAC 686A.675(3))</td>
              <td className={td}>Every 30 days (10 CCR 2695.7(c)(1))</td>
            </tr>
            <tr className="bg-gray-50">
              <td className={`${td} font-medium`}>Pay an accepted claim</td>
              <td className={td}>30 days after acceptance (NAC 686A.675(1))</td>
              <td className={td}>30 days after acceptance (10 CCR 2695.7(h))</td>
            </tr>
            <tr>
              <td className={`${td} font-medium`}>Private lawsuit for listed unfair claims practices</td>
              <td className={td}>Yes, against the insurance company (NRS 686A.310(2))</td>
              <td className={td}>
                No (<em>Moradi-Shalal</em>, 1988)
              </td>
            </tr>
            <tr className="bg-gray-50">
              <td className={`${td} font-medium`}>Pause of the policy&apos;s suit deadline</td>
              <td className={td}>
                <em>Clark</em> (1979): from notice of loss until formal denial
              </td>
              <td className={td}>
                <em>Prudential-LMI</em> (1990): from notice until formal written denial
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  )
}
