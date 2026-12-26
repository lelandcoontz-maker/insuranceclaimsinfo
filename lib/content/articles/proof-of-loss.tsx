import Link from 'next/link'
import { CalloutBox } from '@/components/content/CalloutBox'

export const meta = {
  title: 'Proof of Loss: What It Is and How to Complete It',
  description:
    'Everything you need to know about the sworn proof of loss form, including when it is required, how to fill it out, and important California-specific nuances.',
  summary:
    'A proof of loss is a sworn statement of your claim that insurers can require, with strict deadlines. Complete it accurately and fully, and understand California-specific nuances, because errors or omissions can limit what you recover.',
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
        If you have filed an insurance claim, there is a chance your insurer will ask you to submit a
        &ldquo;sworn proof of loss.&rdquo; This is a formal document that many policyholders find
        intimidating, but it does not need to be. Understanding what it is, why it matters, and how
        to complete it correctly will help you navigate this step with confidence.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        What Is a Sworn Proof of Loss?
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        A sworn proof of loss is a formal, signed statement you provide to your insurance company
        detailing the facts of your loss and the amount you are claiming. It typically includes the
        date and cause of the loss, a description of the damaged property, the estimated value of the
        damage, and any other insurance that may cover the same property. Because it is sworn, you
        are signing it under penalty of perjury, which means the information must be truthful and
        accurate to the best of your knowledge.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        When Is It Required?
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Usually, when the insurance company asks for it. Many California property policies tie the
        requirement to a request. The California FAIR Plan dwelling policy (CFP 00 01, 07/2017) says to
        submit it &ldquo;within 60 days after we request,&rdquo; and the standard ISO homeowners form
        (HO 00 03 05 11) says &ldquo;within 60 days after our request.&rdquo; Under that wording, if the
        insurance company never asks, the 60 days never start.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        An insured can also submit a proof of loss without being asked. That is a different situation.
        No request is being answered, and the question becomes what the insurance company has to do once
        it receives the document. See{' '}
        <Link href="/resources/strategic-proof-of-loss" className="text-[#2E74B5] hover:underline">
          Strategic Proof of Loss
        </Link>{' '}
        for how that works, what it does not do, and the risks.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        Deadlines
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        The proof of loss deadline depends on your specific policy language and the applicable
        law. The California Standard Fire Policy (Insurance Code &sect; 2071) calls for a signed
        and sworn proof of loss &ldquo;within 60 days after the loss, unless the time is extended
        in writing by this company.&rdquo; The &ldquo;after our request&rdquo; wording
        described above is more favorable to the insured, which the law allows. Insurance Code
        &sect; 2070.
        Always check your specific policy language.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        For a loss related to a declared state of emergency, the insurance company may not require
        proof of loss less than 100 days after the loss, and it must give additional three-month
        extensions for good cause when an insured who is acting in good faith and with reasonable
        diligence runs into a delay beyond the insured&rsquo;s control. Insurance
        Code &sect; 2051.5(b)(3).
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        In practice, California courts apply a <strong>material-breach-plus-prejudice</strong>{' '}
        framework to cooperation-clause defenses, including failures to submit a timely proof
        of loss. To deny a claim on that basis, an insurer must generally show both that the
        insured&rsquo;s late or missing proof was a <em>material</em>{' '}breach of the policy
        condition and that the insurer was <em>actually prejudiced</em>{' '}by the breach. Either
        element alone is not enough. A short delay that did not impede the insurer&rsquo;s
        investigation typically will not support a denial, but the precise application is
        fact-specific, and proving no prejudice in litigation requires time and expense.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        A proof of loss is not always technically required, but ignoring a written request is
        rarely wise. An insured generally should comply with a proper proof-of-loss request,
        request an extension in writing before the deadline passes if more time is needed,
        and get the extension confirmed in writing. There is, however, a timing consideration
        worth flagging. Under 10 CCR &sect; 2695.7(b), the insurer&rsquo;s 40-day window to
        accept or deny the claim runs from receipt of &ldquo;proof of claim,&rdquo; a broader
        regulatory term defined at 10 CCR &sect; 2695.2(s) that can include but does not
        require a formal sworn proof of loss. In many property losses, a completed sworn proof
        of loss will function as the proof of claim that starts that 40-day clock; submitting
        a sworn proof of loss while the claim is still being developed therefore tends to
        force the insurer&rsquo;s hand, which can cut both ways. A Public Adjuster or
        attorney can help evaluate the timing in a specific situation.
      </p>

      <CalloutBox variant="warning" title="Do Not Ignore the Request">
        <p>
          Even though California law limits the insurer&rsquo;s ability to deny a claim solely
          for failure to submit a proof of loss, ignoring the request creates unnecessary
          friction. Treat it as an important step in the process and complete it promptly.
        </p>
        <p className="mt-3">
          <strong>Legally correct is not always practically wise.</strong>{' '}Knowing that the
          prejudice rule may protect the insured is not the same as a license to skip the
          proof-of-loss request. If the insurer denies on procedural grounds, vindicating the
          insured&rsquo;s position usually means litigation &mdash; expensive, slow, and not
          assured of success. The safer path is to comply on time (or request an extension in
          writing before the deadline) and let the prejudice analysis be raised only if the
          insurer actually relies on the timing for denial. The specific deadline and procedural
          requirements are policy-dependent &mdash; read the actual policy in addition to the
          &sect; 2071 statutory floor.
        </p>
      </CalloutBox>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        How to Fill One Out Correctly
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        The proof of loss form typically requires the following information:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          <strong>Policy information:</strong>{' '}Your policy number, the name of the insured, and the
          property address.
        </li>
        <li>
          <strong>Date and cause of loss:</strong>{' '}When the loss occurred and what caused it (fire,
          water, wind, etc.).
        </li>
        <li>
          <strong>Description of damage:</strong>{' '}A summary of the damage to the dwelling, other
          structures, personal property, and any additional living expenses incurred.
        </li>
        <li>
          <strong>Amount claimed:</strong>{' '}The dollar amount you are claiming for each coverage
          category. This is the total amount of your loss, not the amount after the deductible.
        </li>
        <li>
          <strong>Other insurance:</strong>{' '}Whether any other insurance policy covers the same
          property.
        </li>
        <li>
          <strong>Signature and notarization:</strong>{' '}The form must be signed and, in most cases,
          notarized. The signature is made under oath.
        </li>
      </ul>

      <CalloutBox variant="tip" title="Be Accurate, Not Conservative">
        <p>
          State the full amount of your claimed loss. Do not lowball yourself because you think the
          insurance company will negotiate. The proof of loss records what you are claiming at that time.
          If you discover additional damage later, you can submit a supplemental proof of loss, but
          it is easier to get it right the first time.
        </p>
      </CalloutBox>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        Does a Proof of Loss Have to Be Notarized?
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        The standard form fire policy does not just ask for a signature. Under California
        Insurance Code &sect; 2071, the insured is required to render a proof of loss
        &ldquo;signed and sworn to by the insured.&rdquo; The word <em>sworn</em>{' '}is what
        elevates the document above an ordinary form. To swear to a statement means to
        execute it under oath, and in practice that oath is administered by a notary public,
        who then completes the jurat &mdash; the notarial certificate confirming that the
        signer appeared and swore the statement was true. That is why almost every proof of
        loss form includes a notary block at the bottom. In most cases, then, the form is
        both signed and notarized.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        It helps to understand what the notarization does and does not do. The notary is not
        vouching for the accuracy of your numbers or the merits of your claim. The
        notarization goes to the <em>swearing</em>{' '}&mdash; it certifies that you personally
        appeared and took the oath, not that the contents are correct. What you are actually
        swearing is that the statement is true to the best of your knowledge and belief.
        Because the document is sworn, accuracy genuinely matters: a knowingly false sworn
        statement can carry consequences well beyond a disputed claim number, a concern that
        overlaps with the concealment and misrepresentation provisions insurers rely on. If
        you want to understand that exposure before you sign, the companion article on{' '}
        <Link href="/resources/material-misrepresentation-nondisclosure" className="text-[#2E74B5] hover:underline">
          material misrepresentation and nondisclosure
        </Link>{' '}
        covers it in depth.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        A common point of friction is a carrier returning a proof of loss as &ldquo;not
        properly sworn&rdquo; &mdash; usually because the notary block was left blank, the
        jurat was incomplete, or the form was signed but never notarized. In most situations
        the fix is straightforward: re-execute a clean copy before a notary and resubmit. It
        would be an overstatement to suggest that a technical defect in the jurat, standing
        alone, voids a claim or forfeits coverage, and this article does not make that
        claim &mdash; California&rsquo;s prejudice framework, discussed above, still applies
        to procedural shortcomings. But a rejected form does mean delay, and delay is the
        thing most policyholders can least afford in the middle of a loss.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        The practical takeaway is simple: get the execution right the first time. Sign the
        proof of loss in front of a notary public, confirm the jurat is fully completed and
        dated, and keep a copy of the notarized document for your records before you submit
        it. Handling the swearing correctly on the first pass is the surest way to avoid a
        bounced-back form and the days it costs you.
      </p>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        The California Nuance
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Here is something many policyholders do not know: in California, a missing proof of loss is
        not enough, by itself, to defeat a claim that was reported and that the insurance company
        was able to investigate, even if the policy says a proof of loss is required. In{' '}
        <em>Henderson v. Farmers Group, Inc.</em>{' '}(2012) 210 Cal.App.4th 459, the Court of Appeal
        held that the insurance company must show it suffered <em>substantial prejudice</em>{' '}from
        the missing proof of loss.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        The Insurance Code points the same way. The insured is not held to courtroom standards of
        proof; it is enough &ldquo;to give the best evidence in his power at the time.&rdquo;
        &sect; 552. Defects the insured could fix are waived if the insurance company does not point
        them out without unnecessary delay. &sect; 553. Delay is waived if the insurance company
        caused it or does not object promptly and specifically. &sect; 554. In{' '}
        <em>Elliano v. Assurance Co. of America</em>{' '}(1970) 3 Cal.App.3d 446, the adjuster asked for
        a written estimate and a list of damaged belongings, accepted the homeowner&rsquo;s
        handwritten versions, negotiated the claim, and never asked for a formal proof of loss. The
        court held that the formal proof of loss had been waived.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        That said, you should still submit one when asked. Completing the proof of loss demonstrates
        good faith, creates a formal record of your claimed amount, and removes one potential
        argument the insurer could use to delay or complicate your claim. Think of it as protecting
        yourself rather than satisfying a technicality.
      </p>

      <CalloutBox variant="legal" title="California Insurance Code">
        <p>
          California courts have held that policy conditions requiring a proof of loss are subject to
          the &ldquo;notice-prejudice&rdquo; rule. This means the insurer cannot use your failure to
          submit a proof of loss as a basis for denial unless they can demonstrate actual prejudice
          from the failure. Submit it anyway to keep your claim clean and defensible.
        </p>
      </CalloutBox>

      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        Going Deeper
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Two companion articles cover the proof of loss from different angles:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          <Link href="/resources/proof-of-loss-signing-strategy" className="text-[#2E74B5] hover:underline">
            The Proof of Loss: What You Are Really Signing and How to Protect Yourself
          </Link>{' '}
          &mdash; when the carrier sends a pre-filled form: the trap, the partial proof of loss,
          state-by-state variation, and the NFIP flood policy.
        </li>
        <li>
          <Link href="/resources/strategic-proof-of-loss" className="text-[#2E74B5] hover:underline">
            The Strategic Proof of Loss
          </Link>{' '}
          &mdash; submitting a proof of loss when the insurance company has not asked: what it
          triggers in California, what it does not, and why it is more popular in other states.
        </li>
      </ul>

      <p className="text-gray-700 leading-relaxed mb-4">
        If you are unsure how to complete a proof of loss or what amounts to claim, a licensed
        Public Adjuster can help you prepare the document and gather the support for the full scope of
        your loss.
      </p>

      <CalloutBox variant="legal" title="Important Notice">
        <p>
          This article is provided for general educational purposes only and does not constitute
          legal advice. Insurance policies, regulations, and case law can vary significantly based
          on individual circumstances. Consult a licensed attorney for advice about your specific
          situation. If you need a referral to an attorney experienced in insurance coverage disputes,
          a licensed Public Adjuster may be able to assist.
        </p>
      </CalloutBox>
      <p className="text-sm text-gray-500 mt-4 italic">
        Written by Leland Coontz III, Licensed Public Adjuster, CA License #2B53445.
      </p>
    </>
  )
}
