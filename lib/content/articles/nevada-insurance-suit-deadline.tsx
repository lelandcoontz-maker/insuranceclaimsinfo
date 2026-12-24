import Link from 'next/link'
import { CalloutBox } from '@/components/content/CalloutBox'

export const meta = {
  title: "How Long to Sue an Insurance Company in Nevada: Suit Clauses and the Clark Rule",
  seoTitle: "How Long to Sue an Insurance Company in Nevada",
  description:
    "Nevada has three different time limits for suing an insurance company, and many property policies add a shorter suit clause. How Nevada courts pause that clause until a formal denial, and what counts as one.",
  seoDescription:
    "Nevada's time limits for suing an insurance company, how courts pause a policy's suit clause until a formal denial, and what letters have counted as one.",
  summary:
    "Nevada law gives six years to sue on a written contract, but many property policies shorten that with their own suit clause. In Clark (1979), the Nevada Supreme Court paused a fire policy's suit clause from the day the insurance company got notice of the loss until it formally denied the claim. Later cases apply that rule letter by letter: a letter denying part of a claim, or closing the file, may count as a formal denial for that part, and reopening the claim may pause the clock again.",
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
          advice. The deadline on a specific claim depends on the policy, the letters and the dates,
          and is a question for a licensed Nevada attorney.
        </p>
      </CalloutBox>

      <h2 className={h2}>Three different time limits</h2>
      <p className={p}>
        A lawsuit against an insurance company over a property claim can include more than one kind
        of claim, and each has its own period under NRS 11.190:
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
        <li>
          <strong>Breach of the policy (contract):</strong> six years, for &ldquo;An action upon a
          contract, obligation or liability founded upon an instrument in writing&rdquo; (NRS
          11.190(1)(b)). A suit clause in the policy often shortens this.
        </li>
        <li>
          <strong>Bad faith (tort):</strong> some federal decisions applying Nevada law have used
          four years, under NRS 11.190(2)(c) (&ldquo;An action upon a contract, obligation or
          liability not founded upon an instrument in writing&rdquo;). See{' '}
          <Link href="/resources/nevada-insurance-bad-faith" className={link}>
            Insurance Bad Faith in Nevada
          </Link>
          .
        </li>
        <li>
          <strong>Unfair claims practices under NRS 686A.310:</strong> the same federal decisions
          have used three years, under NRS 11.190(3)(a) (&ldquo;An action upon a liability created by
          statute, other than a penalty or forfeiture&rdquo;). See{' '}
          <Link href="/resources/nevada-unfair-claims-practices-686a-310" className={link}>
            Suing an Insurance Company in Nevada for Unfair Claims Practices
          </Link>
          .
        </li>
      </ul>
      <p className={p}>
        Two federal decisions applied the four- and three-year periods:{' '}
        <em>Williams v. Travelers Home &amp; Marine Insurance Co.</em>, 740 F. App&apos;x 134 (9th
        Cir. 2018), an unpublished decision, and{' '}
        <em>Schumacher v. State Farm Fire &amp; Casualty Co.</em>, 467 F. Supp. 2d 1090 (D. Nev.
        2006). We found no Nevada Supreme Court opinion deciding them. Whether a policy&apos;s
        shorter suit clause also cuts off the bad-faith and statutory claims has not been decided
        either. In <em>Roash v. Automobile Insurance Co. of Hartford</em> (D. Nev. 2020), a federal
        court expressly left that question open.
      </p>

      <h2 className={h2}>The policy&apos;s own suit clause</h2>
      <p className={p}>
        Nevada has no standard fire policy written into statute, so the suit clause is whatever the
        policy says. It is usually in the conditions section, under a heading such as &ldquo;Suit
        Against Us.&rdquo;
      </p>
      <p className={p}>
        The wording matters. In <em>Schumacher</em>, State Farm&apos;s clause gave two years, then
        added: &ldquo;But if the law of the state in which this policy is issued allows more than two
        years to bring legal action against us, that longer period of time will apply.&rdquo;
        Because the clause itself deferred to longer state periods, the court applied Nevada&apos;s
        six years to the contract claim, four years to bad faith and three years to the NRS 686A.310
        claim. That result turned on that policy&apos;s wording.
      </p>

      <h2 className={h2}>
        The <em>Clark</em> rule: the clause is paused until a formal denial
      </h2>
      <p className={p}>
        The Nevada Supreme Court addressed a 12-month suit clause on a fire claim in{' '}
        <em>Clark v. Truck Insurance Exchange</em>, 95 Nev. 544 (1979):
      </p>
      <blockquote className={quote}>
        &ldquo;We construe the clause to allow the period of limitations to run from the date of the
        casualty, but the period will be tolled from the time appellant gave notice of the loss until
        respondent formally denies liability.&rdquo;
      </blockquote>
      <p className={p}>
        The court&apos;s reason was that, otherwise, the whole period &ldquo;could &hellip; be
        consumed by the built-in delays of the policy and by the time in which the parties attempt to
        negotiate the claim.&rdquo;
      </p>
      <p className={p}>
        Two years later, in <em>Davenport v. Republic Insurance Co.</em>, 97 Nev. 152 (1981), a
        homeowner burglary claim, the insurance company &ldquo;has never formally denied its
        liability,&rdquo; and a suit filed two years after the loss was not barred. The court added
        that the <em>Clark</em> rule &ldquo;is not limited to circumstances in which there has been a
        formal, sworn &lsquo;proof of loss&rsquo; statement.&rdquo; The pause runs from notice of the
        loss.
      </p>

      <h2 className={h2}>What counts as a formal denial</h2>
      <p className={p}>
        The cases below turn on whether and when the insurance company formally denied the claim, and
        they point in both directions.
      </p>
      <p className={p}>
        <strong>A partial denial can count.</strong> In{' '}
        <em>Walker v. American Bankers Insurance Group</em>, 108 Nev. 533 (1992), a homeowner fire,
        the insurance company paid the dwelling and living expenses. The adjuster then wrote that he
        was declining the personal property claim and closing his file. The court held:{' '}
        <em>&ldquo;These statements constitute a formal denial of liability on the part of respondent.&rdquo;</em>
      </p>
      <p className={p}>
        <strong>But reopening the claim can pause the clock again.</strong> In the same case, the
        insurance company later wrote that it was reconsidering and reopening its file. The court held
        that &ldquo;the parties continued to negotiate&rdquo; until the insurance company filed its
        own lawsuit asking the court to decide coverage, and that the one-year period was
        &ldquo;tolled until December 10, 1990,&rdquo; the date of that lawsuit.
      </p>
      <p className={p}>
        <strong>A &ldquo;closing the file&rdquo; letter counted in one case, even without the word
        &ldquo;denied.&rdquo;</strong> In <em>Williams</em> (9th Cir. 2018, unpublished), a Las Vegas
        homeowner water claim, the insurance company wrote that it was closing the claim file because
        the homeowners had not responded to its two earlier requests to inspect the property and for
        more information. The letter pointed to the policy&apos;s suit clause. The court treated that
        letter, in that context, as the formal denial and wrote, &ldquo;No magic words are
        necessary.&rdquo; The suit, filed more than four years later, was barred. The decision is
        unpublished and turned on that letter.
      </p>
      <p className={p}>
        <strong>
          A letter that denies some items and accepts others may start the clock only for the denied
          items.
        </strong>{' '}
        In <em>Roash</em> (D. Nev. 2020), a Henderson water-heater loss, the insurance company&apos;s
        letter denied the plumbing repair, personal property and living expenses, said the covered
        structural damage would be addressed &ldquo;under separate cover,&rdquo; and pointed to the
        &ldquo;Suit Against Us&rdquo; provision. The court treated the letter as the insurance
        company&apos;s &ldquo;formal, final denial of coverage&rdquo; for the denied parts. It noted
        that the language accepting the structural damage &ldquo;appears to extend the limitations
        period&rdquo; for that part. The homeowner was allowed to amend the complaint to allege that
        the insurance company kept reassessing coverage afterward, which the court said
        &ldquo;slightly resemble[s]&rdquo; the facts in <em>Walker</em>.
      </p>
      <p className={p}>
        <strong>A payment labeled partial, with talks continuing, may never start it.</strong> In{' '}
        <em>Saronic Investments v. Navigators Group</em> (D. Nev. 2026), a Reno motel fire, the
        insurance company made a payment it called partial, pending resolution of the amount, and the
        parties &ldquo;continued to have discussions.&rdquo; Ruling at an early stage and taking the
        policyholder&apos;s allegations as true, the court wrote: &ldquo;Nothing in the complaint
        suggests that there was a formal denial at any point.&rdquo; And: &ldquo;If there was never a
        formal denial, the time limitation in the insurance contract never began to run.&rdquo;
      </p>
      <p className={p}>
        Courts decide these questions letter by letter. The same claim can have different deadlines
        for different parts.
      </p>

      <h2 className={h2}>The 60-day warning rule</h2>
      <p className={p}>
        Nevada&apos;s claim regulations add a protection for policyholders who are negotiating
        directly with the insurance company. NAC 686A.675(5):
      </p>
      <blockquote className={quote}>
        &ldquo;Insurers may not delay settlement of a claim directly with a claimant who is not an
        attorney or represented by an attorney by extending negotiations until the claimant&apos;s
        rights may be affected by a statute of limitations or a time limit which is part of an
        insurance contract or policy, without giving the claimant written notice that the time limit
        may be expiring and may affect the claimant&apos;s rights. Notice must be given 60 days before
        the date on which a time limit may expire.&rdquo;
      </blockquote>
      <p className={p}>
        The regulation puts a notice duty on the insurance company and is enforced by the Nevada
        Division of Insurance. Whether a missing notice affects the deadline on a particular claim
        depends on the facts and is a question for a Nevada attorney. The other Nevada claim
        deadlines are in{' '}
        <Link href="/resources/nevada-insurance-claim-deadlines" className={link}>
          Nevada Insurance Claim Deadlines
        </Link>
        .
      </p>

      <h2 className={h2}>Keeping track of the dates</h2>
      <p className={p}>
        Many policyholders keep every letter from the insurance company and note the date each one
        arrived. The dates that tend to matter are:
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
        <li>the date of loss;</li>
        <li>the date the insurance company was first notified;</li>
        <li>
          the date of any letter that denies all or part of the claim, says the file is closed, or
          refers to the suit clause;
        </li>
        <li>the dates of any later letters that reopen, reconsider or continue to discuss the claim.</li>
      </ul>
      <p className={p}>
        Those records, with the policy&apos;s suit clause, help a Nevada attorney assess the
        deadlines and how the claim&apos;s history may affect them.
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
              <td className={`${td} font-medium`}>Source of the suit clause</td>
              <td className={td}>The policy&apos;s own wording; no statutory standard form</td>
              <td className={td}>Standard form in Ins. Code 2071: 12 months</td>
            </tr>
            <tr className="bg-gray-50">
              <td className={`${td} font-medium`}>Pause of the suit clause</td>
              <td className={td}>
                <em>Clark</em> (1979): from notice of loss until formal denial
              </td>
              <td className={td}>
                <em>Prudential-LMI</em> (1990): from notice until unconditional written denial
              </td>
            </tr>
            <tr>
              <td className={`${td} font-medium`}>Written warning before a time limit expires</td>
              <td className={td}>
                60 days before, for a policyholder without an attorney (NAC 686A.675(5))
              </td>
              <td className={td}>
                60 days before, on any claim not settled by payment (10 CCR 2695.7(f)); time limits
                must also be disclosed (10 CCR 2695.4(a))
              </td>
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
