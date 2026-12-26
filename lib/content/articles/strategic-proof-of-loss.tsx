import Link from 'next/link'
import { CalloutBox } from '@/components/content/CalloutBox'

export const meta = {
  title: "Strategic Proof of Loss: An Underused California Tactic",
  description:
    "What a voluntary proof of loss does and does not trigger in California, how it differs from one the insurance company requests, and when the strategy fits.",
  summary:
    'An insured can submit a sworn proof of loss before the insurance company asks for one. In California it can put a sworn number on file, support the 40-day decision deadline, and satisfy one of the conditions for payment. It does not force payment by itself.',
}

export default function Content() {
  return (
    <>
      <p className="text-gray-700 leading-relaxed mb-4">
        Most California policyholders never file a proof of loss. That is because most California
        insurers never ask for one. Many homeowner policies call for a proof of loss only after the
        insurer requests it &mdash; and the majority of carriers simply skip this step, relying instead on their own estimates and settlement offers
        to control the claim. As a result, a tool that can help on the right claim usually goes unused.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        This article is a companion to our{' '}
        <Link href="/resources/proof-of-loss" className="text-blue-700 underline hover:text-blue-900">
          general guide to the proof of loss
        </Link>, which covers the basics of what a proof of loss is and how to fill one out. Here,
        we cover a more advanced technique: filing a proof of loss voluntarily, as a strategic move,
        to put a sworn number in front of the insurance company and the duties that follow from it.
      </p>

      <CalloutBox variant="legal" title="Educational Information Only">
        <p>
          This article is provided for general educational purposes and does not constitute legal
          advice. The strategic use of a proof of loss involves nuances specific to your policy
          language, your claim circumstances, and California law. Consult with a licensed attorney
          before making decisions that could affect your legal rights.
        </p>
      </CalloutBox>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        Is a Proof of Loss Required If the Insurance Company Never Asks?
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Start with the policy. Many California property policies tie the proof of loss to a request
        from the insurance company. The California FAIR Plan dwelling policy (CFP 00 01, 07/2017)
        tells the insured to:
      </p>
      <p className="text-gray-700 leading-relaxed mb-4 italic border-l-4 border-gray-300 pl-4">
        &ldquo;submit to us, within 60 days after we request, your signed, sworn proof of loss&rdquo;
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        The standard ISO homeowners form (HO 00 03 05 11) says &ldquo;within 60 days after our
        request.&rdquo; Under that wording, the 60 days run from the request. If the insurance company
        never makes one, the 60 days never start, and there is no proof of loss for the insured to be
        late with.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        We have not found a California decision on that exact point. An Illinois appellate court
        looking at the same wording, where neither insurance company had requested a proof of loss,
        described the phrase as a &ldquo;condition precedent to the companies&rsquo; requirement that a
        proof of loss be filed.&rdquo;{' '}
        <em>Trinity Bible Baptist Church v. Federal Kemper Insurance Co.</em>{' '}(1991) 219 Ill.App.3d
        156, 159&ndash;160. The case was about a different question, whether a proof of loss that was
        never requested could still pause the deadline to sue. The court said it could, if it was in the
        form the policy required.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Not every policy says that. California&rsquo;s standard form fire policy, Insurance Code
        &sect; 2071, calls for a proof of loss &ldquo;within 60 days after the loss, unless the time is
        extended in writing by this company.&rdquo; A policy may be more favorable to the insured than
        the standard form (&sect; 2070), and the &ldquo;after our request&rdquo; wording is one example.
        It is worth checking which wording is in the policy.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Even under the &sect; 2071 wording, the insured has protection when the insurance company stays
        quiet. Delay in providing a proof of loss is waived if the insurance company &ldquo;omits to make
        objection promptly and specifically upon that ground.&rdquo; Insurance Code &sect; 554. In{' '}
        <em>Elliano v. Assurance Co. of America</em>{' '}(1970) 3 Cal.App.3d 446, the adjuster accepted a
        homeowner&rsquo;s handwritten estimate and inventory, negotiated the claim, and never asked for
        a formal proof of loss. The court held that the requirement had been waived. And in{' '}
        <em>Henderson v. Farmers Group, Inc.</em>{' '}(2012) 210 Cal.App.4th 459, where the insurance
        company did ask, the court held that it still had to show substantial prejudice before relying
        on the missing proof of loss.
      </p>

      <p className="text-gray-700 leading-relaxed mb-4">
        In practice, this means that most California homeowner claims proceed without
        a formal proof of loss ever being filed. The insurer sends its adjuster, prepares its own
        estimate, and makes a settlement offer. The policyholder either accepts, negotiates, or
        disputes the amount. The entire process happens without the policyholder ever submitting a
        formal, sworn statement of the loss amount.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Anecdotally: in more than twenty years handling California property claims &mdash; first
        as a company adjuster, then as a licensed Public Adjuster &mdash; I have seen a
        carrier actually demand a proof of loss maybe twice. Carriers know that the cooperation-
        breach framework in California is unforgiving for them, that California courts require a
        showing of both material breach and prejudice to deny on cooperation grounds, and that an
        aggressive proof-of-loss demand on a thinly-supported record is not a fight they are
        eager to pick. That is why the demand almost never comes &mdash; and why the strategic
        proof of loss exists primarily as an option for the policyholder to invoke, not as a
        carrier-driven mechanism.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        Requested and Voluntary Are Two Different Situations
      </h2>
      <ul className="list-disc pl-6 space-y-3 text-gray-700 mb-6">
        <li>
          <strong>The insurance company requests it.</strong>{' '}The insured now has a duty under the
          policy, usually with a 60-day deadline. The question is whether the insured responded in time.
          Our{' '}
          <Link href="/resources/proof-of-loss" className="text-blue-700 underline hover:text-blue-900">
            general guide
          </Link>{' '}
          covers that situation.
        </li>
        <li>
          <strong>The insured submits it without being asked.</strong>{' '}Under &ldquo;after our
          request&rdquo; wording, the insured is not answering a deadline. The insured chooses the
          timing and what to include with it. The question becomes what the insurance
          company has to do after receiving it.
        </li>
      </ul>
      <p className="text-gray-700 leading-relaxed mb-4">
        The rest of this article is about the second situation.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        What a Voluntary Proof of Loss Triggers in California
      </h2>
      <ul className="list-disc pl-6 space-y-3 text-gray-700 mb-6">
        <li>
          <strong>The 40-day decision deadline, if it has not already started.</strong>{' '}The
          insurance company must accept or deny the claim, in whole or in part, no more than 40 calendar
          days after receiving &ldquo;proof of claim.&rdquo; 10 CCR &sect; 2695.7(b). Proof of claim is
          evidence of the claim that &ldquo;reasonably supports the magnitude or the amount of the
          claimed loss.&rdquo; &sect; 2695.2(s). A sworn proof of loss with an estimate and inventory
          attached fits that description well. So can an estimate alone, which means the 40 days may
          already be running. A later proof of loss does not have to be treated as a new starting date,
          and the cover letter can say so.
        </li>
        <li>
          <strong>A written explanation if more time is needed.</strong>{' '}If the insurance company
          cannot decide within the 40 days, it must say so in writing, specify any additional information
          it needs, and give its reasons. Until it decides or is served with legal action, it must keep
          sending written updates every 30 calendar days. &sect; 2695.7(c)(1).
        </li>
        <li>
          <strong>Payment of what it accepts.</strong>{' '}Once the insurance company accepts the claim
          in whole or in part, it generally must tender the accepted amount within 30 calendar days.
          &sect; 2695.7(h). That deadline runs from acceptance (and from receipt of a properly executed
          release, when one is necessary), not from the proof of loss.
        </li>
        <li>
          <strong>Speaking up about defects.</strong>{' '}If something is wrong with the proof of loss
          that the insured could fix, the insurance company waives the defect if it does not point it out
          without unnecessary delay. Insurance Code &sect; 553.
        </li>
        <li>
          <strong>One of the two conditions for payment under the policy.</strong>{' '}This one is often
          misunderstood, so it gets its own section below.
        </li>
      </ul>
      <p className="text-gray-700 leading-relaxed mb-4">
        The Fair Claims regulations do not give a sworn proof of loss its own separate decision
        deadline. The practical value in California is that a sworn, supported number is hard
        to describe as incomplete.
      </p>

      <CalloutBox variant="important" title="It Does Not Force Payment by Itself">
        <p>
          The insurance company can still investigate, disagree with the amount, ask for more
          information, or request an examination under oath. What changes is the record: there is now a
          dated, sworn statement of what the insured is claiming and why.
        </p>
      </CalloutBox>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        When the Strategic Proof of Loss Fits the Claim &mdash; and When It Doesn&rsquo;t
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        The strategic proof of loss is a real tool, but it is not a one-size-fits-all
        technique, and this is an area where reasonable Public Adjusters disagree. Some
        of my colleagues take an aggressive approach: file early on most claims, force
        the clock, and put the insurer on the defensive. That approach has merit on
        relatively self-contained losses where the scope is visible and the dollar amount
        is reasonably settled &mdash; think a hail-damaged asphalt composition roof, a
        clean-cut tree-through-the-roof loss, or a contained kitchen fire where the
        boundaries of damage are clear from day one.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Most of the work I handle does not look like that. The bulk of my caseload is
        complex interior losses &mdash; water damage that keeps surfacing as walls come
        out, smoke and char contamination that needs IH testing before the real number
        can be calculated, contents claims with thousands of small items, mold or
        microbial growth that develops weeks into the project. In losses like these, the
        scope and the supportable dollar amount are still moving when the carrier first
        asks the question. A proof of loss filed early on a moving target locks in a
        number you cannot fully support, and the 40-day decision clock under 10 CCR
        &sect; 2695.7(b) starts running on that number. The risk is a denial or partial
        denial issued against a record that was not yet complete &mdash; and now the
        insured is litigating against a formal carrier position rather than negotiating
        an open file.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        The honest assessment, then, is this: the strategic proof of loss is most useful
        when (a) the scope is fully documented, (b) the dollar amounts are supportable
        with finalized estimates, expert reports, and inventories, and (c) the carrier
        is either stalling or has gone quiet. On those facts, it is a powerful offensive
        tool. On a still-developing complex interior loss, it can be the wrong move
        &mdash; and a competent Public Adjuster or attorney should be evaluating that
        timing call on each file rather than applying a uniform rule.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        The Policy&rsquo;s Payment Clause Has Two Parts
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Look in the &ldquo;Conditions&rdquo; section of the policy under &ldquo;Loss Payment.&rdquo; The
        FAIR Plan dwelling policy and ISO&rsquo;s California endorsement to the homeowners form
        (HO 01 04) use nearly the same wording. The FAIR Plan version says:
      </p>
      <p className="text-gray-700 leading-relaxed mb-4 italic border-l-4 border-gray-300 pl-4">
        &ldquo;Your loss will be payable 30 days after we receive proof of loss and: a. reach an
        agreement with you; b. there is an entry of a final judgment; or c. there is a filing of an
        appraisal award with us.&rdquo;
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        The word <em>and</em>{' '}matters. Under this wording, a proof of loss alone does not make the
        claim payable in 30 days. There also has to be an agreement, a judgment, or an appraisal award.
        The &sect; 2071 standard form is similar, with 60 days instead of 30.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        A voluntary proof of loss still helps here. It takes care of the first part ahead of time. When
        the agreement or appraisal award arrives, the insurance company has less room to say that payment
        is not due because it never received a proof of loss. Some policies use different wording, so you
        might consider reading this clause before deciding what a proof of loss will accomplish.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        How This Technique Works in Practice
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        The strategic proof of loss is not complicated, but it requires careful preparation. Here
        is how to execute it:
      </p>
      <ol className="list-decimal pl-6 space-y-3 text-gray-700 mb-6">
        <li>
          <strong>Prepare a thorough, documented proof of loss.</strong>{' '}Include the full amount
          you are claiming, broken down by coverage category (dwelling, other structures, personal
          property, additional living expenses). Attach supporting documentation: your contractor&rsquo;s
          estimate, your contents inventory, receipts for living expenses, and any other evidence
          supporting your claimed amounts.
        </li>
        <li>
          <strong>Have it notarized.</strong>{' '}A proof of loss is a sworn statement. The notarization
          makes it a formal, legal document. Most banks, UPS stores, and shipping centers offer
          notary services.
        </li>
        <li>
          <strong>Submit it formally via certified mail with return receipt requested.</strong>{' '}You
          want proof of when the insurer received it. The return receipt (green card) creates an
          undeniable record of the delivery date. You may also send a copy via email for
          convenience, but the certified mail is your proof.
        </li>
        <li>
          <strong>Document everything.</strong>{' '}Keep copies of the proof of loss, the certified mail
          receipt, the return receipt, and any email confirmation. Note the date it was mailed and
          the date it was received.
        </li>
        <li>
          <strong>Track the dates.</strong>{' '}Note the 40th calendar day after the insurance company
          received the proof of loss, or after it received the earlier estimate if that came first. If
          there is no decision and no written request for more time by then, you have a documented basis
          for a follow-up{' '}
          <Link href="/resources/claim-negotiation-letters" className="text-blue-700 underline hover:text-blue-900">
            demand letter
          </Link>{' '}
          citing 10 CCR &sect; 2695.7.
        </li>
      </ol>

      <CalloutBox variant="tip" title="Include a Cover Letter">
        <p>
          You might consider a short cover letter that identifies the proof of loss as proof of claim
          under 10 CCR &sect; 2695.2(s), lists the attachments, notes the date any earlier estimate was
          sent, and asks the insurance company to identify in writing anything it believes is missing or
          defective.
        </p>
      </CalloutBox>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        Why This Strategy Is More Popular Outside California
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        In a number of other states, the claim-handling rules use the words &ldquo;proof of loss&rdquo;
        where California uses the broader &ldquo;proof of claim.&rdquo; In those states, a voluntary
        proof of loss can do more, because the deadline is written around that document:
      </p>
      <ul className="list-disc pl-6 space-y-3 text-gray-700 mb-6">
        <li>
          <strong>Arizona and Pennsylvania:</strong>{' '}accept or deny within 15 working days after
          receiving &ldquo;properly executed proofs of loss.&rdquo; Ariz. Admin. Code &sect; R20-6-801(G);
          31 Pa. Code &sect; 146.7.
        </li>
        <li>
          <strong>Nevada:</strong>{' '}the same rule with 30 working days. NAC 686A.675.
        </li>
        <li>
          <strong>New York:</strong>{' '}accept or reject within 15 business days after receiving a
          properly executed proof of loss and everything else the insurance company requested. 11 NYCRR
          &sect; 216.6(c).
        </li>
        <li>
          <strong>Louisiana:</strong>{' '}payment is generally due within 30 days after
          &ldquo;satisfactory proofs of loss,&rdquo; with penalties when the failure to pay is arbitrary,
          capricious, or without probable cause. Different rules apply to some catastrophe claims. La.
          R.S. 22:1892.
        </li>
        <li>
          <strong>Florida:</strong>{' '}receiving a proof of loss starts deadlines to begin investigating
          (7 days) and to complete any physical inspection (30 days). The 60-day deadline to pay or deny
          runs from notice of the claim, not from the proof of loss. Fla. Stat. &sect; 627.70131.
        </li>
      </ul>
      <p className="text-gray-700 leading-relaxed mb-4">
        Most of these rules let the insurance company take more time if it gives written reasons. They
        can also change, and this article is about California claims, so check the current rule in the
        state where the property is located.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        California&rsquo;s rule works differently, and in one way it is better for the insured. The 40
        days do not wait for a sworn form. An estimate, an inventory, photographs, or the insurance
        company&rsquo;s own inspection may be enough. That is a large part of why California claims so
        often move forward without a proof of loss.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        Risks and Considerations
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        The strategic proof of loss is a useful tool, but it has risks. You should
        understand these before deciding to use it.
      </p>
      <ul className="list-disc pl-6 space-y-3 text-gray-700 mb-6">
        <li>
          <strong>It is a sworn statement.</strong>{' '}A proof of loss is signed under oath. The amounts you claim must be accurate and supportable. Overstating your claim
          on a sworn document can create serious problems, including potential claim denial for
          fraud or misrepresentation. Be thorough, be accurate, and be prepared to support every
          number.
        </li>
        <li>
          <strong>Filing too early can lock you in.</strong>{' '}If you file a proof of loss before you
          fully understand the scope of the damage, you risk committing to a number that is too low.
          Once you have sworn to a specific amount, the insurer may argue that you are bound by it.
          You can file supplemental proofs of loss as additional damage is discovered, but it is far
          better to wait until you have a complete picture before filing the initial one.
        </li>
        <li>
          <strong>The insurer may use it as a basis for an{' '}
          <Link href="/resources/examination-under-oath" className="text-blue-700 underline hover:text-blue-900">
            Examination Under Oath
          </Link>.</strong>{' '}When you submit a formal proof of loss, the insurer may respond by
          requesting a formal examination of the amounts you claimed. This is within their
          contractual rights. An EUO is not inherently problematic, but it does escalate the
          formality of the process and should be handled with legal counsel.
        </li>
        <li>
          <strong>Timing matters.</strong>{' '}The strategic proof of loss is most effective when you
          have a complete, well-documented estimate and are ready to demand payment. Filing it
          during the early investigation phase &mdash; before the damage has been fully assessed &mdash;
          undermines its purpose. The goal is to present a number that is ready to be decided.
        </li>
        <li>
          <strong>Supplemental proofs of loss are available.</strong>{' '}If you discover additional
          damage after filing your initial proof of loss, you can and should file a supplemental
          proof of loss covering the newly discovered items. This is standard practice and does
          not undermine your original filing.
        </li>
      </ul>

      <CalloutBox variant="warning" title="Accuracy Is Non-Negotiable">
        <p>
          Because a proof of loss is a sworn statement, every dollar amount must be supportable
          with documentation. Do not inflate numbers, do not guess, and do not include amounts
          you cannot substantiate. An inaccurate proof of loss does not just weaken your claim
          &mdash; it can be used against you.
        </p>
      </CalloutBox>

      <CalloutBox variant="important" title="Legally Permitted Is Not Always Tactically Sound">
        <p>
          Nothing in California law prevents a policyholder from voluntarily filing a proof of
          loss. But &ldquo;legally permitted&rdquo; is
          not the same as &ldquo;tactically sound for this specific claim.&rdquo; Voluntarily
          filing a sworn proof of loss before the claim is fully developed can lock in a
          number, trigger the 40-day decision clock against an incomplete record, prompt an
          EUO demand, or invite a procedural denial that requires litigation to overturn. The
          right move depends on the specific policy language (which payment-deadline trigger
          applies), the maturity of the claim record, and the carrier&rsquo;s posture. A
          Public Adjuster or attorney evaluating the file in real time is the right judge of
          whether and when to file &mdash; not a uniform &ldquo;always do this&rdquo; rule.
        </p>
      </CalloutBox>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        The Connection to Bad Faith
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        In a{' '}
        <Link href="/resources/bad-faith" className="text-blue-700 underline hover:text-blue-900">
          bad faith claim
        </Link>, one common dispute is what the insurance company knew and when it knew it. A documented
        proof of loss helps answer that question:
      </p>
      <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          The insured submitted a sworn, supported statement of the loss, and the insurance company
          received it on a documented date.
        </li>
        <li>
          The insurance company did not identify anything missing or defective.
        </li>
        <li>
          Forty calendar days passed without a decision and without a written explanation of why more
          time was needed.
        </li>
      </ol>
      <p className="text-gray-700 leading-relaxed mb-4">
        A missed deadline under the{' '}
        <Link href="/resources/california-fair-claims" className="text-blue-700 underline hover:text-blue-900">
          California Fair Claims Settlement Practices Regulations
        </Link>{' '}
        is not automatically bad faith. It can be evidence of unreasonable delay, and a clear paper
        record makes that evidence easier to follow. For the other deadlines that apply, see our guide
        to{' '}
        <Link href="/resources/california-claim-deadlines" className="text-blue-700 underline hover:text-blue-900">
          California insurance claim deadlines
        </Link>.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        When to Use This Technique
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        The strategic proof of loss is not appropriate for every claim. It is most effective in
        the following situations:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          The insurer has been delaying the claim without explanation, and you want to force a
          response within a defined timeframe.
        </li>
        <li>
          You have a complete estimate and are ready to demand payment, but the insurer has not
          made an offer or has made an unreasonably low offer.
        </li>
        <li>
          You anticipate that the claim may eventually involve a bad faith dispute, and you want
          to build a clean record of what the insurance company had and when it had it.
        </li>
        <li>
          The insurer has been communicating informally and you want to shift the dynamic to a
          more formal, documented process.
        </li>
      </ul>
      <p className="text-gray-700 leading-relaxed mb-4">
        It is generally <em>not</em>{' '}the right move when you are still in the early stages of the
        claim, when you do not yet have a reliable estimate of the damage, or when you are
        actively negotiating in good faith and making progress. The strategic proof of loss is a
        tool for claims that have stalled, been unreasonably delayed, or where the insurer is
        not engaging meaningfully with your documented losses.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        Working With a Public Adjuster
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        A licensed Public Adjuster can prepare a proof of loss for the insured to review and
        sign, and can gather the estimates, inventories, and other documents that support it. Public Adjusters routinely prepare proofs of
        loss as part of their claim management services and understand how to present the document
        in a way that creates the strongest possible record.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        If you are considering filing a strategic proof of loss on a claim of significant value,
        consulting with both a Public Adjuster and an attorney experienced in insurance coverage
        disputes is the most effective approach. The Public Adjuster can support the numbers. The attorney
        can advise on the legal strategy.
      </p>

      <CalloutBox variant="legal" title="Important Notice">
        <p>
          This article is provided for general educational purposes only and does not constitute
          legal advice. Insurance policies, regulations, and case law can vary significantly based
          on individual circumstances. Consult a licensed attorney for advice about your specific
          situation. If you need a referral to an attorney experienced in insurance coverage
          disputes, a licensed Public Adjuster may be able to assist.
        </p>
      </CalloutBox>

      <p className="text-gray-700 leading-relaxed mb-4 italic">
        Written by Leland Coontz III, Licensed Public Adjuster, CA License #2B53445.
      </p>
    </>
  )
}
