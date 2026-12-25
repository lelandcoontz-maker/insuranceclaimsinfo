import Link from 'next/link'
import { CalloutBox } from '@/components/content/CalloutBox'

export const meta = {
  title:
    "Who Should Send the Contractor's Estimate to the Insurance Company?",
  seoTitle:
    "Who Should Send the Contractor's Estimate to Insurance?",
  description:
    "In California, a contractor can send an estimate straight to the adjuster. Here is what changes when the homeowner sends the same document.",
  summary:
    "A contractor's estimate can count as proof of claim no matter who sends it, and that puts duties on the insurance company. Some California rules, including the 15-day response and the higher-estimate rule, are written for the claimant. That is why it can help for the homeowner to forward the same estimate, even when a contractor or Public Adjuster has already sent it.",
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

      <p className="text-gray-700 leading-relaxed mb-4">
        A contractor finishes an estimate and emails it straight to the insurance adjuster. Contractors do this every day, and it works. The estimate goes in the claim file, and the insurance company has to deal with it.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        In California, though, some of the insurance company&rsquo;s duties are owed to the <em>claimant</em>, and a contractor is not a claimant. When the homeowner sends the same estimate, those duties apply too. That is why it can be worth having the homeowner forward the exact same document, even after the contractor has already sent it.
      </p>
      <CalloutBox variant="tip" title="The Short Version">
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Good:</strong>{' '}the contractor sends the estimate to the adjuster.</li>
          <li><strong>Better:</strong>{' '}the homeowner, or the homeowner&rsquo;s Public Adjuster, sends that same estimate and says the repairs will cost more than the insurance company&rsquo;s number.</li>
          <li><strong>Cleanest record:</strong>{' '}when there is a Public Adjuster, the Public Adjuster submits it and the homeowner forwards it too.</li>
        </ul>
      </CalloutBox>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">What Happens When the Contractor Sends It</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        California&rsquo;s Fair Claims Settlement Practices Regulations use the term &ldquo;proof of claim.&rdquo; It does not mean a special form. The definition, at 10 CCR &sect; 2695.2(s), is broad:
      </p>
      <blockquote className="border-l-4 border-gray-300 pl-4 my-4 text-gray-700 italic">
        &ldquo;any evidence or documentation in the possession of the insurer, whether as a result of its having been submitted by the claimant or obtained by the insurer in the course of its investigation, that provides any evidence of the claim and that reasonably supports the magnitude or the amount of the claimed loss.&rdquo;
      </blockquote>
      <p className="text-gray-700 leading-relaxed mb-4">
        The question is what the insurance company has in its possession. A detailed estimate can be proof of claim whether it came from the homeowner, the contractor, or the insurance company&rsquo;s own adjuster. Once the insurance company has proof of claim, these duties follow:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
        <li><strong>A decision within 40 calendar days.</strong>{' '}The insurance company must accept or deny the claim, in whole or in part. 10 CCR &sect; 2695.7(b). If it needs more time, it must say so in writing, explain why, and send an update every 30 calendar days. &sect; 2695.7(c)(1).</li>
        <li><strong>A fair investigation.</strong>{' '}It must be &ldquo;thorough, fair and objective.&rdquo; &sect; 2695.7(d). An estimate sitting in the file is part of what there is to investigate.</li>
        <li><strong>A dated record.</strong>{' '}The claim file has to show when each material document was received. &sect; 2695.3(b)(2).</li>
      </ul>
      <p className="text-gray-700 leading-relaxed mb-4">
        So a contractor who emails an estimate to the adjuster has done something useful for the homeowner.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">What Changes When the Homeowner Sends It</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        The regulations define who counts as a &ldquo;claimant&rdquo; at 10 CCR &sect; 2695.2(c). The list includes the insured, an attorney, and, when the insured designates them in writing, an insurance adjuster, a Public Adjuster, or a family member. Contractors are not on the list. Three rules turn on that word.
      </p>
      <h3 className="text-xl font-bold text-[#1F3964] mb-3">1. The 15-day response</h3>
      <p className="text-gray-700 leading-relaxed mb-4">
        When a <em>claimant</em>{' '}sends a communication that reasonably suggests a response is expected, the insurance company has 15 calendar days to give a complete response based on the facts it has. 10 CCR &sect; 2695.5(b). An adjuster may well answer a contractor&rsquo;s email, but this rule is written for the claimant. When the homeowner forwards the estimate and asks for a response, the 15-day rule applies.
      </p>
      <h3 className="text-xl font-bold text-[#1F3964] mb-3">2. The higher-estimate rule</h3>
      <p className="text-gray-700 leading-relaxed mb-4">
        This is the big one for contractors. Suppose the insurance company has written its own estimate and the contractor&rsquo;s is higher. Under 10 CCR &sect; 2695.9(d), if &ldquo;the claimant subsequently contends, based upon a written estimate which the claimant obtains,&rdquo; that necessary repairs will cost more, the insurance company must do one of three things:
      </p>
      <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
        <li>pay the difference;</li>
        <li>if the claimant asks, promptly name at least one repair company that will do the work for the insurance company&rsquo;s price, with the property restored to no less than its condition before the loss; or</li>
        <li>reasonably adjust the estimate from the repair company the homeowner chose, and give the homeowner a copy of the adjusted version.</li>
      </ol>
      <p className="text-gray-700 leading-relaxed mb-4">
        The rule has two parts: a written estimate, and a claimant who <em>says</em>{' '}the repairs will cost more. The contractor supplies the first part. The homeowner supplies the second, and one sentence in an email is enough to say it. The rule applies when the claim is being settled on the insurance company&rsquo;s own estimate, which is the usual situation.
      </p>
      <h3 className="text-xl font-bold text-[#1F3964] mb-3">3. The low-offer factors</h3>
      <p className="text-gray-700 leading-relaxed mb-4">
        Insurance companies may not make settlement offers that are unreasonably low. 10 CCR &sect; 2695.7(g). The first factor the Insurance Commissioner looks at is how far the insurance company considered evidence &ldquo;submitted by the claimant.&rdquo; An estimate the homeowner sent fits those words exactly.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">Side by Side</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full text-sm text-left text-gray-700 border border-gray-200">
          <thead className="bg-gray-50 text-[#1F3964]">
            <tr>
              <th scope="col" className="p-3 border-b border-gray-200">What the rules provide</th>
              <th scope="col" className="p-3 border-b border-gray-200">Contractor sends it</th>
              <th scope="col" className="p-3 border-b border-gray-200">Homeowner or Public Adjuster sends it</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-200">
              <th scope="row" className="p-3 font-semibold">Can be proof of claim</th>
              <td className="p-3">Yes</td>
              <td className="p-3">Yes</td>
            </tr>
            <tr className="border-b border-gray-200">
              <th scope="row" className="p-3 font-semibold">40-day decision period</th>
              <td className="p-3">Yes, once it is proof of claim</td>
              <td className="p-3">Yes, once it is proof of claim</td>
            </tr>
            <tr className="border-b border-gray-200">
              <th scope="row" className="p-3 font-semibold">Thorough, fair investigation</th>
              <td className="p-3">Yes</td>
              <td className="p-3">Yes</td>
            </tr>
            <tr className="border-b border-gray-200">
              <th scope="row" className="p-3 font-semibold">15-day right to a response</th>
              <td className="p-3">Not written for contractors</td>
              <td className="p-3">Yes, when a response is expected</td>
            </tr>
            <tr className="border-b border-gray-200">
              <th scope="row" className="p-3 font-semibold">Pay, name a repair company, or adjust</th>
              <td className="p-3">Homeowner should be the one saying repairs cost more</td>
              <td className="p-3">Yes, when the homeowner says repairs cost more</td>
            </tr>
            <tr className="border-b border-gray-200">
              <th scope="row" className="p-3 font-semibold">&ldquo;Evidence submitted by the claimant&rdquo;</th>
              <td className="p-3">Not by itself</td>
              <td className="p-3">Yes</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">When a Public Adjuster Sends It</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        A Public Adjuster is hired by the homeowner to handle the claim on the homeowner&rsquo;s behalf, and the regulations treat the two the same way for these purposes. Section 2695.2(c) names a Public Adjuster in the definition of &ldquo;claimant.&rdquo; The designation has to be in writing, signed and dated by the homeowner, and sent to the insurance company. &sect; 2695.5(c). Once that is done, an estimate from the Public Adjuster is an estimate from the claimant.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Not everyone who works on a claim knows this. An adjuster may treat the Public Adjuster&rsquo;s email as if it came from an outside vendor, or say they are waiting to hear from the homeowner. The regulation answers that, but arguing about it takes time. When the homeowner also forwards the same estimate, there is nothing left to argue about. A one-line email is enough: &ldquo;I am also submitting the attached estimate, which my Public Adjuster sent you on March 3.&rdquo;
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">Proof of Claim Is Not Proof of Loss</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        These two terms sound alike and get mixed up constantly, sometimes by adjusters.
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
        <li><strong>Proof of claim</strong>{' '}is any evidence that supports the claim and its amount, such as estimates, photos, invoices, and reports. It starts the 40-day period.</li>
        <li><strong>Proof of loss</strong>{' '}is a formal statement of the loss, signed and sworn to by the insured. It is in California&rsquo;s standard fire policy, Insurance Code &sect; 2071, and in most property policies.</li>
      </ul>
      <p className="text-gray-700 leading-relaxed mb-4">
        A contractor cannot sign the proof of loss for the homeowner, and an estimate does not replace it. But a missing proof of loss does not, by itself, give the insurance company a valid reason to deny the claim. In <em>Henderson v. Farmers Group, Inc.</em>{' '}(2012) 210 Cal.App.4th 459, homeowners with smoke claims had reported their losses and let the insurance company inspect and test their homes. They never turned in sworn proofs of loss, and their claims were denied for that reason. The Court of Appeal reversed the ruling for the insurance company. It held that the insurance company had to show it suffered <em>substantial prejudice</em>, meaning real harm to its ability to handle the claim, and it had not shown that.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        An earlier case explains the thinking. <em>McCormick v. Sentinel Life Ins. Co.</em>{' '}(1984) 153 Cal.App.3d 1030 involved a disability claim with an incomplete form. The court wrote:
      </p>
      <blockquote className="border-l-4 border-gray-300 pl-4 my-4 text-gray-700 italic">
        &ldquo;An insurance company has a duty to pay a claim when it has acquired, through one means or another, sufficient evidence to establish the validity of that claim. It does not have the right to insist the claim be proved only through certain types of evidence.&rdquo;
      </blockquote>
      <p className="text-gray-700 leading-relaxed mb-4">
        One case involved an estimate directly. In <em>Elliano v. Assurance Co. of America</em>{' '}(1970)
        3 Cal.App.3d 446, a homeowner had a fire. The adjuster asked for a written estimate and a list of
        damaged belongings, and the homeowner sent both in his own handwriting. The adjuster accepted
        them, negotiated the claim, and never asked for a formal proof of loss. The court held that the
        insurance company had waived it.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        The Insurance Code supports this too. When a policy requires proof of loss, it is enough for the
        insured &ldquo;to give the best evidence in his power at the time.&rdquo; &sect; 552. If something is
        missing that the insured could fix, the insurance company has to say so without unnecessary
        delay, or the objection is waived. &sect; 553.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Good estimates in the file make it much harder for an insurance company to say it was harmed by a missing form.
      </p>
      <CalloutBox variant="warning" title="It Is Still Usually Smart to Turn One In">
        <p>
          Being right about <em>Henderson</em>{' '}may mean proving it in a lawsuit. When the
          insurance company asks for a proof of loss, sending one, or asking in writing for more
          time, takes away a possible reason to deny the claim. See <Link href="/resources/proof-of-loss" className="text-blue-700 underline hover:text-blue-900">Proof of Loss: What It Is and How to Complete It</Link>.
        </p>
      </CalloutBox>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">How This Can Work in Practice</h2>
      <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
        <li>The contractor prepares a detailed, dated estimate on company letterhead.</li>
        <li>The contractor emails it to the adjuster, if the homeowner wants that, and copies the homeowner.</li>
        <li>The homeowner forwards the <em>exact same document</em>{' '}to the adjuster. Two different versions create confusion about which one counts.</li>
        <li>The homeowner says two things in the email: the necessary repairs will cost more than the insurance company&rsquo;s estimate, and a response is requested.</li>
        <li>If there is a Public Adjuster, the Public Adjuster submits it with the claim number, and the homeowner forwards it as well.</li>
        <li>Everyone keeps the sent emails, because the dates matter.</li>
      </ol>
      <CalloutBox variant="info" title="Sample Email From the Homeowner">
        <p>Subject: Claim No. [number] &mdash; Repair estimate</p>
        <p className="mt-3">Dear [adjuster&rsquo;s name],</p>
        <p className="mt-3">
          Attached is the repair estimate from [contractor], dated [date], for $[amount]. I am
          submitting it in support of my claim. The necessary repairs will cost more than the
          amount in your estimate dated [date].
        </p>
        <p className="mt-3">
          Please let me know in writing whether you will pay the difference. If you will not,
          please send me the name of a repair company that will do the work for your price, or a
          copy of this estimate with your adjustments.
        </p>
        <p className="mt-3">Thank you,<br />[homeowner&rsquo;s name]</p>
      </CalloutBox>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">Where the Contractor&rsquo;s Role Stops</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Contractors can write estimates, send them, and explain their scope and prices to an adjuster. Negotiating the insurance claim itself for the homeowner, for pay, is work that requires a Public Adjuster license or a law license in California. Insurance Code &sect;&sect; 15006&ndash;15008. Having the homeowner submit the estimate also helps keep those roles clear: the contractor speaks to the cost of the work, and the homeowner makes the claim.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">What to Expect</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Citing a regulation does not make an insurance company write a check. What a clean submission often does is get a real answer: a revised estimate, a reinspection, or a written explanation of what they left out and why. Any of those moves the claim forward. If the dispute ever does reach a lawyer or a courtroom, the record shows who sent the estimate, when, and what the insurance company did next.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Related reading: <Link href="/resources/estimate-bid-invoice-xactimate" className="text-blue-700 underline hover:text-blue-900">estimate, bid, or invoice</Link>, <Link href="/resources/california-claim-deadlines" className="text-blue-700 underline hover:text-blue-900">California claim deadlines</Link>, and <Link href="/resources/insurer-not-responding" className="text-blue-700 underline hover:text-blue-900">what to do when the insurance company is not responding</Link>.
      </p>

      <hr className="my-8 border-gray-300" />
      <p className="text-sm text-gray-500 italic">
        This article is for informational purposes only and does not constitute legal advice. It
        discusses California law. Policies differ, and a licensed California attorney can advise on
        a specific situation.
      </p>
      <p className="text-sm text-gray-500 mt-4 italic">
        Written by Leland Coontz III, Licensed Public Adjuster, CA License #2B53445.
      </p>
    </>
  )
}
