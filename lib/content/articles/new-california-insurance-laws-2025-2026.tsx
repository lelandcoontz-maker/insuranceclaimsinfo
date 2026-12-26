import Link from 'next/link'
import { CalloutBox } from '@/components/content/CalloutBox'

export const meta = {
  title: "New California Insurance Laws for 2025 and 2026",
  description:
    "California insurance laws signed in 2025 and 2026: SB 495, SB 547, AB 226, SB 876, AB 1795, AB 1680, and SB 1301, plus the bills that were vetoed.",
  summary:
    'California enacted major insurance laws in 2025-2026, including SB 495 (contents), SB 547 (non-renewal), AB 226 and AB 1680 (FAIR Plan), AB 1795 (smoke damage), SB 876 (disaster claims) and SB 1301 (nonrenewal notices). SB 877 and SB 878 were vetoed. Know the ones that affect your claim.',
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
        The California Legislature responded to the state&rsquo;s worsening insurance crisis with a
        wave of new legislation in 2025 and 2026. These laws touch virtually every aspect of property
        insurance &mdash; from how quickly disaster victims get paid, to who can be non-renewed, to
        how much building code upgrade coverage a policy must carry. Some of these laws took effect
        immediately; others phase in over the next year. Taken together, they represent the most
        significant expansion of policyholder protections in California in a generation.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        This article explains each major bill, what it does, and &mdash; most importantly &mdash;
        what it means in practical terms for California property owners navigating the insurance
        market.
      </p>

      {/* ====== SB 495 ====== */}
      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        SB 495: The Eliminate The List Act &mdash; Faster Contents Payments After Disasters
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Senate Bill 495, known as the &ldquo;Eliminate The List Act,&rdquo; is one of the most
        impactful policyholder protections in recent memory. After a total loss in a state-declared
        disaster, insurers must now automatically pay <strong>60% of the personal property
        (contents) coverage limit &mdash; up to $350,000</strong> &mdash; without requiring the
        policyholder to produce a detailed room-by-room inventory. The previous law required only
        30%, capped at $250,000.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Equally important, SB 495 establishes a <strong>minimum 100-day proof-of-loss
        period</strong>. Insurers cannot demand a sworn proof of loss or a detailed contents
        inventory for at least 100 days after the loss. This gives disaster victims time to focus on
        immediate survival needs &mdash; finding temporary housing, replacing essential items, and
        stabilizing their families &mdash; before having to begin the exhausting process of
        cataloging every possession that was destroyed.
      </p>

      <CalloutBox variant="tip" title="Why This Matters">
        <p>
          Before SB 495, insurers could demand detailed inventories almost immediately, creating an
          impossible burden for families who had just lost everything. The 100-day minimum and 60%
          automatic payment mean real money reaches policyholders when they need it most &mdash; not
          months later after a paperwork marathon.
        </p>
      </CalloutBox>

      <p className="text-gray-700 leading-relaxed mb-4">
        For a detailed breakdown of how this law works in practice, including how it interacts with
        depreciation and recoverable holdback, see the full article on{' '}
        <Link href="/resources/sb495-contents-rule" className="text-[#2E74B5] underline">
          SB 495 and the contents payment rule
        </Link>.
      </p>

      {/* ====== SB 547 ====== */}
      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        SB 547: Non-Renewal Protections Extended to Commercial, HOA, Condo, and Nonprofit Policies
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        California already had protections requiring insurers to give advance notice before
        non-renewing residential homeowner policies, particularly after a declared disaster. However,
        those protections had a significant gap: they applied primarily to personal lines residential
        policies, leaving commercial properties, homeowners associations (HOAs), condominium
        associations, and nonprofit organizations without equivalent safeguards.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Senate Bill 547 closes that gap. The bill extends the same non-renewal protections to
        commercial policies, HOA and condominium association master policies, and nonprofit
        organization policies. This means:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          <strong>Advance notice requirements.</strong> Insurers must provide adequate advance
          notice before non-renewing these policy types, giving policyholders time to find
          replacement coverage.
        </li>
        <li>
          <strong>Post-disaster non-renewal moratoriums.</strong> The same disaster-related
          non-renewal restrictions that apply to homeowner policies now extend to these
          categories, preventing insurers from mass non-renewing commercial and association
          policies in wildfire-affected areas immediately after a disaster.
        </li>
        <li>
          <strong>Disclosure obligations.</strong> Insurers must provide a written explanation for
          the non-renewal, which is essential for policyholders seeking alternative coverage or
          challenging the decision.
        </li>
      </ul>
      <p className="text-gray-700 leading-relaxed mb-4">
        This is particularly significant for HOAs and condominium associations, where a
        non-renewal of the master insurance policy can affect dozens or hundreds of unit owners
        simultaneously. For more on non-renewal rights generally, see the guide to{' '}
        <Link href="/resources/nonrenewal-cancellation" className="text-[#2E74B5] underline">
          non-renewal and cancellation protections in California
        </Link>.
      </p>

      {/* ====== AB 226 ====== */}
      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        AB 226: FAIR Plan Bonding Authority
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        The California FAIR Plan &mdash; the insurer of last resort for property owners who cannot
        obtain coverage through the private market &mdash; has grown dramatically. As of early 2026,
        it covers well over 400,000 policies with aggregate exposure exceeding $300 billion. The FAIR
        Plan&rsquo;s financial stability is critical: if it cannot pay claims after a major disaster,
        the shortfall would be assessed against every admitted insurer in California, which could
        destabilize the entire market.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Assembly Bill 226 addresses this by expanding the FAIR Plan&rsquo;s bonding authority. The
        bill authorizes the FAIR Plan to issue revenue bonds and other debt instruments to raise
        capital, providing it with additional financial tools to ensure claim-paying capacity after
        catastrophic events. This is not a blank check &mdash; the bonds must be structured to be
        repaid from FAIR Plan premiums and assessments &mdash; but it gives the Plan access to
        capital markets rather than relying solely on after-the-fact assessments on other insurers.
      </p>

      <CalloutBox variant="info" title="What This Means for FAIR Plan Policyholders">
        <p>
          AB 226 does not change FAIR Plan coverage or premiums directly. Its significance is
          structural: it strengthens the FAIR Plan&rsquo;s ability to pay claims after large-scale
          disasters. For policyholders on the FAIR Plan, this is an important backstop &mdash; it
          reduces the risk that the Plan would be unable to pay claims in a catastrophic event
          scenario. For more on the FAIR Plan&rsquo;s coverage and limitations, see the full guide to
          the{' '}
          <Link href="/resources/california-fair-plan" className="text-[#2E74B5] underline">
            California FAIR Plan
          </Link>.
        </p>
      </CalloutBox>

      {/* ====== AB 888 ====== */}
      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        AB 888: The California Safe Homes Act &mdash; Grants for Fire-Safe Roofs
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        One of the most cost-effective ways to protect a home from wildfire is to install a
        fire-resistant roof. Class A fire-rated roofing materials can dramatically reduce the
        likelihood of a structure igniting from airborne embers &mdash; the primary cause of home
        loss during wildfires. However, a full roof replacement costs tens of thousands of dollars,
        putting it out of reach for many homeowners, particularly in lower-income communities that
        are often the most fire-vulnerable.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Assembly Bill 888, the California Safe Homes Act, establishes a grant program to help
        homeowners install fire-safe roofing. The program provides direct financial assistance
        to qualified homeowners for the cost of replacing existing roofs with Class A fire-rated
        materials. Key features include:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          <strong>Income-based eligibility.</strong> The program prioritizes homeowners who
          demonstrate financial need, ensuring that the grants reach those who cannot otherwise
          afford the upgrade.
        </li>
        <li>
          <strong>Geographic targeting.</strong> Homes in high and very high fire hazard severity
          zones receive priority, directing resources where the risk &mdash; and the potential
          benefit &mdash; is greatest.
        </li>
        <li>
          <strong>Community-level impact.</strong> By hardening individual homes, the program
          reduces risk for entire neighborhoods. A single un-hardened structure in an otherwise
          fire-resistant neighborhood can serve as an ignition point for surrounding homes.
        </li>
      </ul>
      <p className="text-gray-700 leading-relaxed mb-4">
        For homeowners who have been non-renewed due to wildfire risk, investing in fire-safe
        roofing and other mitigation measures can be a pathway back to the voluntary insurance
        market. Some carriers now offer premium discounts or restored eligibility for homes that
        meet specific wildfire hardening standards.
      </p>

      {/* ====== Building Code Upgrade Coverage Minimum ====== */}
      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        Building Code Upgrade Coverage: New 10% Minimum
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Starting with policies issued or renewed after July 1, 2026, California law requires every
        homeowner insurance policy to include <strong>building code upgrade coverage of at least
        10% of the dwelling limit</strong>. This is a mandatory minimum &mdash; insurers may offer
        more, but they cannot offer less.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Building code upgrade coverage (also called &ldquo;ordinance or law&rdquo; coverage) pays
        the additional cost of bringing a damaged home into compliance with current building codes
        when those codes have changed since the home was originally built. This is critically
        important because building codes in California have become significantly more stringent over
        time, particularly regarding:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          <strong>Seismic requirements.</strong> Updated foundation, framing, and structural
          connection standards.
        </li>
        <li>
          <strong>Wildfire hardening.</strong> Fire-resistant roofing, ember-resistant vents,
          tempered glass, and defensible space requirements under Chapter 7A of the California
          Building Code.
        </li>
        <li>
          <strong>Energy efficiency.</strong> Title 24 energy code requirements including
          insulation, HVAC, and in many cases solar panel mandates for new construction.
        </li>
        <li>
          <strong>ADA and accessibility.</strong> Updated accessibility standards that may apply
          when substantial reconstruction triggers compliance requirements.
        </li>
      </ul>
      <p className="text-gray-700 leading-relaxed mb-4">
        Without adequate code upgrade coverage, a policyholder can receive the full dwelling limit
        and still face a significant shortfall because code-compliant reconstruction costs more than
        simply replacing what was there before. For a home insured at $500,000, the new minimum
        guarantees at least $50,000 in code upgrade coverage. Whether that is sufficient depends on
        the age of the home and the specific code changes in the local jurisdiction.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        For a deeper analysis of how building code upgrade coverage works and common disputes, see
        the full article on{' '}
        <Link href="/resources/code-upgrade-coverage" className="text-[#2E74B5] underline">
          building code upgrade coverage
        </Link>.
      </p>

      {/* ====== Signed and vetoed in 2026 ====== */}
      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        The 2026 Bills: What Was Signed and What Was Vetoed
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        The Governor acted on the major 2026 insurance bills in September 2026. Four of the
        bills covered here were signed: AB 1795, SB 876, AB 1680, and SB 1301. Two were vetoed:
        SB 877 and SB 878. Several of the signed bills were narrowed before they passed, and
        two of them do not take effect until January 1, 2028.
      </p>

      {/* ====== AB 1795 ====== */}
      <h3 className="text-xl font-bold text-[#1F3964] mb-3">
        AB 1795: The Smoke Damage Recovery Act (Signed)
      </h3>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong>Author:</strong> Assembly Member Mike Gipson
        <br />
        <strong>Status:</strong> Signed September 15, 2026 (Stats. 2026, ch. 240). Effective
        January 1, 2027. Read the{' '}
        <a href="https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1795" target="_blank" rel="noopener noreferrer" className="text-[#2E74B5] underline">
          bill text
        </a>.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        For homes in a wildfire impact zone, this law presumes that smoke damage came from the
        wildfire if smoke, soot, ash or char is present in a home still standing after the fire.
        It also makes the insurance company responsible for the cost of necessary sampling and
        testing, subject to the policy, and sets 30-day deadlines for inspections and undisputed
        payments. The testing, inspection and payment rules apply only to claims that occur on
        or after the effective date. For more, see the full article on{' '}
        <Link href="/resources/smoke-damage-claims" className="text-[#2E74B5] underline">
          smoke damage claims
        </Link>.
      </p>

      {/* ====== SB 876 ====== */}
      <h3 className="text-xl font-bold text-[#1F3964] mb-3">
        SB 876: Disaster Claims and Homeowners Coverage (Signed)
      </h3>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong>Author:</strong> Senator Steve Padilla
        <br />
        <strong>Status:</strong> Signed September 27, 2026 (Stats. 2026, ch. 656). The changes
        described below start January 1, 2028. Read the{' '}
        <a href="https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB876" target="_blank" rel="noopener noreferrer" className="text-[#2E74B5] underline">
          bill text
        </a>.
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          <strong>Extended replacement cost.</strong> Insurance companies must offer extended
          replacement cost coverage of at least 50% above the dwelling limit when the home is
          eligible for replacement cost coverage. It is an offer, with its own premium. You
          decide whether to buy it.
        </li>
        <li>
          <strong>Additional living expense.</strong> If the policy has a dollar limit for
          additional living expense, the insurance company must offer at least 50% more. Coverage
          is defined to include all reasonable additional expenses needed to maintain a
          comparable standard of living.
        </li>
        <li>
          <strong>One point of contact.</strong> On a residential claim from a state of emergency,
          the insurance company must assign a primary point of contact within 30 calendar days
          after notice of the claim. If that person changes, a written report is due within 15
          calendar days.
        </li>
        <li>
          <strong>Payment when you sign a contract.</strong> The undisputed replacement cost of
          the structure is due within 30 days after you have a signed contract with a licensed
          contractor to rebuild, or a contract or escrow to buy a replacement home. The actual cash
          value must already have been paid, and the insurance company must have adequate proof
          of loss and documentation of the amount. Late payment accrues interest.
        </li>
        <li>
          <strong>Disaster response plans.</strong> Residential insurance companies must file a
          disaster response plan with the Department of Insurance before April 1, 2028 and
          update it every two years. The plans are confidential.
        </li>
        <li>
          <strong>Higher penalties in emergencies.</strong> For unfair practices relating to a
          state of emergency, the penalty range is $5,000 to $10,000 for each act, and $10,000 to
          $20,000 if willful. That doubles the usual maximums of $5,000 and $10,000. These
          penalties are paid to the state, not to you.
        </li>
        <li>
          <strong>Restitution.</strong> The Commissioner may also order an insurance company to
          repay an individual claimant for direct financial loss caused by an unfair claims
          practice.
        </li>
      </ul>

      {/* ====== AB 1680 ====== */}
      <h3 className="text-xl font-bold text-[#1F3964] mb-3">
        AB 1680: FAIR Plan Oversight (Signed)
      </h3>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong>Author:</strong> Assembly Member Lisa Calderon
        <br />
        <strong>Status:</strong> Signed September 27, 2026 (Stats. 2026, ch. 540). Read the{' '}
        <a href="https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1680" target="_blank" rel="noopener noreferrer" className="text-[#2E74B5] underline">
          bill text
        </a>.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        An earlier version of this bill was described as requiring the FAIR Plan to offer full
        homeowner&rsquo;s coverage. The version that was signed is narrower. It requires the FAIR
        Plan to correct violations found in the Department of Insurance&rsquo;s examinations, with a
        penalty of up to $20,000 for each failure to do so on time. It also allows the
        Commissioner to require the FAIR Plan to change its policy limits and to offer more fair
        rental value coverage in its renters&rsquo; program.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        If you have a FAIR Plan policy, you might still need a separate &ldquo;difference in
        conditions&rdquo; (DIC) policy for water damage, theft, and liability. For more on what the
        FAIR Plan covers, see the full article on{' '}
        <Link href="/resources/california-fair-plan" className="text-[#2E74B5] underline">
          FAIR Plan claims
        </Link>.
      </p>

      {/* ====== SB 1301 ====== */}
      <h3 className="text-xl font-bold text-[#1F3964] mb-3">
        SB 1301: Nonrenewal Notices and Reasons (Signed)
      </h3>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong>Author:</strong> Senator Ben Allen
        <br />
        <strong>Status:</strong> Signed September 27, 2026 (Stats. 2026, ch. 693). The changes
        below start January 1, 2028. Read the{' '}
        <a href="https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB1301" target="_blank" rel="noopener noreferrer" className="text-[#2E74B5] underline">
          bill text
        </a>.
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          <strong>90 days&rsquo; notice.</strong> Notice of nonrenewal goes from 75 days to 90
          days before the policy expires. An earlier version of the bill called for 180 days.
        </li>
        <li>
          <strong>A plain-language explanation</strong> of the reasons, with the non-aerial
          photos the insurance company relied on. You can also request the inspection findings and
          reports, which are due within 15 days.
        </li>
        <li>
          <strong>Time to fix the problem.</strong> If the reason is a condition you can fix, the
          insurance company must give you at least 90 days to fix it or provide more information.
        </li>
        <li>
          <strong>A right to dispute wrong information.</strong> The insurance company must
          acknowledge your dispute within 10 days and give you a written decision within 30 days
          after that. If the dispute is about the condition of the property, you can request an
          in-person inspection.
        </li>
        <li>
          <strong>No nonrenewal for asking questions.</strong> An insurance company cannot refuse
          to renew because you asked about your coverage. It also cannot refuse to renew solely
          because of certain claims, such as a claim that was not paid or was within your
          deductible. An exception applies to unpaid and within-deductible claims if there were at
          least three claims about the same condition in three years.
        </li>
        <li>
          <strong>Roof age.</strong> An insurance company cannot refuse to renew solely because of
          the age of the roof if an independent inspection that you pay for confirms at least five
          years of useful life remaining.
        </li>
      </ul>
      <p className="text-gray-700 leading-relaxed mb-4">
        Until January 1, 2028, the 75-day notice rule still applies. For more on your rights
        when your insurance company drops you, see the full article on{' '}
        <Link href="/resources/nonrenewal-cancellation" className="text-[#2E74B5] underline">
          non-renewal and cancellation
        </Link>.
      </p>

      {/* ====== SB 877 and SB 878 ====== */}
      <h3 className="text-xl font-bold text-[#1F3964] mb-3">
        SB 877 and SB 878 (Vetoed)
      </h3>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong>Author:</strong> Senator Sasha Ren&eacute;e P&eacute;rez
        <br />
        <strong>Status:</strong> Both passed the Legislature and were vetoed by the Governor on
        September 27, 2026. <strong>Neither one is law.</strong> Read{' '}
        <a href="https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB877" target="_blank" rel="noopener noreferrer" className="text-[#2E74B5] underline">
          SB 877
        </a>{' '}
        and{' '}
        <a href="https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB878" target="_blank" rel="noopener noreferrer" className="text-[#2E74B5] underline">
          SB 878
        </a>.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        SB 877 was about loss estimate transparency. It was meant to show policyholders how
        the insurance company&rsquo;s estimate changed from one version to the next. SB 878 would
        have added financial consequences for insurance companies that miss payment deadlines.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        The existing rules still apply. Under Insurance Code &sect; 2071, you can request copies
        of claim-related documents, and the insurance company has 15 calendar days to provide
        them. The Fair Claims Settlement Practices Regulations still set the deadlines: 15 days to
        acknowledge a claim, 40 days after proof of claim to accept or deny it, and 30 days to pay
        undisputed amounts after acceptance.
      </p>

      {/* ====== SB 1076 ====== */}
      <h3 className="text-xl font-bold text-[#1F3964] mb-3">
        SB 1076: Insurance Coverage for Fire-Safe Homes Act (Failed)
      </h3>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong>Author:</strong> Senator Sasha Renee Perez
        <br />
        <strong>Co-sponsors:</strong> Eaton Fire Survivors Network, Consumer Watchdog
        <br />
        <strong>Status:</strong> Died in Senate Insurance Committee, April 23, 2026 &mdash; one vote short
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        SB 1076 would have prohibited admitted insurers from refusing to offer, sell, or renew
        residential property insurance for homes meeting minimum home hardening and wildfire mitigation
        standards. Violators would have faced a five-year ban from both home and auto insurance markets
        in California.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        This was the <strong>fourth time since 2020</strong> that legislation requiring insurers to cover
        fire-hardened homes has failed. The concept represents the most direct legislative approach to
        the availability crisis &mdash; if you harden your home, you get coverage. Period. Its repeated
        failure, despite overwhelming public support, illustrates the limits of legislative reform when
        industry opposition is concentrated and sustained. The concept will return.
      </p>

      {/* ====== AB 597 ====== */}
      <h3 className="text-xl font-bold text-[#1F3964] mb-3">
        AB 597: Public Adjuster Fee Caps During Disasters
      </h3>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong>Author:</strong> Assembly Member John Harabedian
        <br />
        <strong>Status:</strong> Not enacted. Held in the Senate Appropriations Committee on August 29,
        2025, and the two-year session ended without it passing.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        AB 597 would have capped Public Adjuster fees at 15% of insurance payouts for claims arising from
        declared disasters and prohibited Public Adjuster solicitation while emergency conditions are
        present. It also included a right to rescind contracts solicited during prohibited periods.
        For more on this bill, see the full article on{' '}
        <Link href="/resources/ab-597-public-adjuster-regulations" className="text-[#2E74B5] underline">
          AB 597 and Public Adjuster regulations
        </Link>.
      </p>

      {/* ====== Regulatory Actions ====== */}
      <h3 className="text-xl font-bold text-[#1F3964] mb-3">
        Regulatory Actions (Not Legislation)
      </h3>
      <p className="text-gray-700 leading-relaxed mb-4">
        Legislation is only part of the picture. CDI&rsquo;s regulatory actions are reshaping the market
        in parallel:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          <strong>Forward-looking catastrophe models:</strong> CDI completed evaluation of the first
          forward-looking wildfire catastrophe models, allowing insurers to factor in climate change
          when setting rates &mdash; but requiring them to also credit mitigation efforts.
        </li>
        <li>
          <strong>Proposition 103 intervenor process reforms:</strong> CDI announced reforms to enhance
          transparency and accountability in rate reviews.
        </li>
        <li>
          <strong>Public catastrophe model:</strong> SB 429 funds the development of the nation&rsquo;s
          first publicly available wildfire catastrophe model, giving consumers and regulators an
          independent baseline for challenging rate increases.
        </li>
      </ul>

      {/* ====== Big Picture ====== */}
      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        The Bigger Picture: What This Legislative Wave Means
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        These laws did not emerge in a vacuum. They are a direct response to the unprecedented
        challenges facing California property owners: the withdrawal of major carriers from the
        state, the explosive growth of the FAIR Plan, skyrocketing premiums, and the devastating
        wildfire seasons that have made California the most difficult property insurance market in
        the country.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        The legislative strategy has multiple prongs:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          <strong>Immediate relief.</strong> SB 495 puts money in disaster victims&rsquo; hands
          faster, and the code upgrade coverage minimum ensures policies carry a meaningful floor
          of protection.
        </li>
        <li>
          <strong>Market stability.</strong> AB 226 strengthens the FAIR Plan&rsquo;s financial
          structure, while SB 547 prevents the kind of mass non-renewals that destabilize
          communities.
        </li>
        <li>
          <strong>Prevention.</strong> AB 888 funds the physical hardening of homes, which
          reduces future losses and improves insurability.
        </li>
        <li>
          <strong>Accountability.</strong> Starting in 2028, SB 876 requires disaster response
          plans and doubles the maximum penalties for unfair practices in an emergency.
        </li>
      </ul>
      <p className="text-gray-700 leading-relaxed mb-4">
        The question that remains is whether these legislative protections, combined with the
        California Department of Insurance&rsquo;s{' '}
        <Link href="/resources/california-insurance-crisis" className="text-[#2E74B5] underline">
          Sustainable Insurance Strategy
        </Link>{' '}
        on the regulatory side, will be enough to stabilize the market and bring carriers back to
        California in meaningful numbers.
      </p>

      {/* ====== Key Takeaways ====== */}
      <h2 className="text-2xl font-bold text-[#1F3964] mb-4">
        Key Takeaways
      </h2>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          <strong>SB 495</strong> requires 60% of contents coverage (up to $350,000) paid
          automatically after a disaster total loss, with at least 100 days before an inventory
          can be required.
        </li>
        <li>
          <strong>SB 547</strong> extends non-renewal protections to commercial, HOA, condo, and
          nonprofit policies &mdash; categories that were previously unprotected.
        </li>
        <li>
          <strong>AB 226</strong> gives the FAIR Plan new bonding authority to strengthen its
          ability to pay claims after catastrophic events.
        </li>
        <li>
          <strong>AB 888</strong> creates a grant program for fire-safe roofs, prioritizing
          high-risk areas and lower-income homeowners.
        </li>
        <li>
          <strong>SB 876</strong> (starting January 1, 2028) requires larger coverage offers, a
          primary point of contact on disaster claims, and higher penalties in emergencies.
        </li>
        <li>
          <strong>Building code upgrade coverage</strong> of at least 10% of the dwelling limit
          is mandatory on all homeowner policies issued or renewed after July 1, 2026.
        </li>
        <li>
          <strong>AB 1795</strong> (starting January 1, 2027) presumes that smoke damage in a
          wildfire impact zone came from the wildfire, and covers necessary testing.
        </li>
        <li>
          <strong>AB 1680</strong> requires the FAIR Plan to correct violations found in state
          examinations. It does not require full homeowner&rsquo;s coverage.
        </li>
        <li>
          <strong>SB 1301</strong> (starting January 1, 2028) extends nonrenewal notice to 90 days
          and requires a detailed explanation.
        </li>
        <li>
          <strong>SB 877 and SB 878</strong> were vetoed and are not law.
        </li>
        <li>
          Policyholders should review their current policies to understand how these laws affect
          their existing coverage and what changes to expect at renewal.
        </li>
      </ul>

      <CalloutBox variant="legal" title="Legal Disclaimer">
        <p>
          This article is for educational purposes only and does not constitute legal advice.
          Insurance law is complex and fact-specific. While every effort has been made to
          accurately describe these statutes, the official text of each bill &mdash; available
          through the California Legislature&rsquo;s website at leginfo.legislature.ca.gov &mdash;
          is the authoritative source. Consult a licensed California attorney or insurance
          professional for advice specific to your situation.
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
