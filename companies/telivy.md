# Telivy

| Field | Value |
|------|------|
| Batch | Summer 2021 |
| Status | acquired |
| Industry | None |

---

## Overview

Telivy was a San Francisco-based cybersecurity startup founded in 2021 by Naren Sathiya, Ben Grosser, and Venkata Vijay Ventrapragada. The company participated in Y Combinator's Summer 2021 batch and set out to automate cybersecurity risk assessments for small and medium-sized businesses, initially wrapping that capability inside an embedded cyber insurance distribution platform. It raised approximately $2.6M in total funding across its roughly three-and-a-half-year life.[1]

Telivy failed to achieve independent scale because its original embedded-insurance wedge required too many partnership layers to generate revenue at SMB scale, and its subsequent pivot to MSP security tooling arrived too late and with too little capital to compete in a market rapidly consolidating around larger platform vendors.

On January 14, 2025, Cytracom — a McKinney, Texas-based MSP infrastructure software provider — acquired Telivy for undisclosed terms.[2] CEO Naren Sathiya joined Cytracom to lead its new Security and Risk Management product category. The fates of co-founders Ben Grosser and Vijay Ventrapragada post-acquisition are unknown, and no financial terms were released — signals consistent with a modest exit.

## Founding Story

Naren Sathiya's path to Telivy ran directly through Hippo Insurance. As an early engineer at Hippo, Sathiya built and led the company's embedded distribution channel — a program that placed homeowners insurance inside the workflows of homebuilders. That channel grew to represent more than 20% of Hippo's revenue within 18 months.[3] The lesson Sathiya drew was specific: insurance is most effectively sold when it is embedded at the moment of a relevant transaction, not when a customer has to seek it out independently.

Before Hippo, Sathiya had co-founded a company called Trusu, though no public record of what Trusu built or why it ended is available.[4] He studied Computer Science and Business Administration at UC Irvine — a combination that positioned him at the intersection of technical product development and commercial distribution, the exact skill set the Telivy thesis required.

The founding insight was a direct application of the Hippo playbook to a different insurance line. Cyber insurance for SMBs was a structurally underserved market: small businesses faced real and growing cyber risk, but the traditional broker channel was slow, paper-heavy, and designed for enterprise customers. Sathiya's bet was that an ML-based risk assessment platform, embedded inside SaaS tools and insurance agencies that SMBs already used, could unlock a distribution channel that legacy brokers could not replicate.

Ben Grosser joined as Co-Founder and Chief Insurance Officer, bringing insurance domain expertise to complement Sathiya's engineering and distribution background.[5] Venkata Vijay Ventrapragada rounded out the founding team as a technical co-founder. The broader early team drew from Google, At-Bay (a cyber-native insurer), Hippo Insurance, Willis Towers Watson, IBM, and TikTok — a roster that covered insurance underwriting, security engineering, and machine learning.[6]

The company was incorporated as Telivy, Inc. but also operated under the name SalusWall — a dual-brand structure that, in retrospect, may have signaled an early hedge toward pure security tooling even before the formal pivot.[7]

Y Combinator accepted Telivy into its Summer 2021 batch, investing $125K on September 2, 2021.[8] TechCrunch's Demo Day coverage captured the pitch in a single sentence: "SMBs need cyber insurance, and Telivy wants to give it to them." That framing — insurance-first, security-second — would not survive the company's first year intact.

## Timeline

- **2021** — Telivy, Inc. founded by Naren Sathiya, Ben Grosser, and Venkata Vijay Ventrapragada; also operated under the name SalusWall.[[9]](https://tracxn.com/d/companies/telivy/__KJtsFFEGLamz9xi3ZKov3KFw50u3HVUWP2VPj68909s/founders-and-board-of-directors)

- **September 2, 2021** — Y Combinator invests $125K seed round; Telivy presents at YC S21 Demo Day. TechCrunch covers the pitch.[[8]](https://tracxn.com/d/companies/telivy/__KJtsFFEGLamz9xi3ZKov3KFw50u3HVUWP2VPj68909s/funding-and-investors)

- **September 2021** — Coverager publishes early press coverage describing Telivy as an embedded multi-carrier cyber insurance solution licensed in 48 US states.[[6]](https://coverager.com/telivy-is-a-new-cyber-insurance-player/)

- **December 2021** — Telivy selected for Financial Venture Studio Fall 2021 Cohort of Early-Stage FinTech Startups.[[10]](https://www.cbinsights.com/company/telivy)

- **Early 2022 (approx.)** — Within first 5 months of operation, Telivy reports assessing 100+ companies and 1,100+ endpoints.[[11]](https://www.workatastartup.com/companies/telivy)

- **2022 (exact date unknown)** — Telivy pivots primary customer focus from SMBs and insurance agencies to Managed Service Providers (MSPs); reframes core value proposition around automated cybersecurity risk assessments.[[12]](https://www.telivy.com/resource-center-events/telivy-msp-office-hours)

- **2023 (exact date unknown)** — Telivy participates in ConnectWise PitchIT Acceleration Program, signaling active pursuit of MSP ecosystem partnerships.[[13]](https://pitchbook.com/profiles/company/471928-96)

- **2024** — Telivy's G2 profile goes unmanaged for over a year prior to acquisition, suggesting reduced marketing activity and possible runway pressure.[[14]](https://www.g2.com/products/telivy/reviews)

- **January 14, 2025** — Cytracom acquires Telivy for undisclosed terms. Naren Sathiya joins Cytracom to lead new Security and Risk Management product category.[[2]](https://www.cytracom.com/post/cytracom-acquires-telivy-announces-plans-to-deliver-advanced-security-risk-management-capabilities-for-msps)

- **January 18, 2025** — Dallas Innovates covers the acquisition; confirms no financial terms disclosed.[[15]](https://dallasinnovates.com/mckinneys-cytracom-acquires-san-francisco-cybersecurity-co-telivy/)

## What They Built

### Phase 1: Embedded Cyber Insurance Platform

Telivy's original product was a white-labeled, ML-powered risk assessment and insurance distribution platform aimed at SMBs. The workflow was designed to be fast and frictionless: a business owner would answer approximately 20 dynamically generated questions — the system skipped irrelevant questions based on prior answers — and complete the application in under 10 minutes.[16] The platform's ML model then assessed the company's insurability, identified coverage gaps, and generated quotes from A+ rated carriers.

The distribution model was B2B2B: Telivy did not sell directly to SMBs. Instead, it white-labeled its application for SaaS platforms and insurance agencies, which then offered cyber insurance to their own small business customers.[17] This mirrored the embedded distribution logic Sathiya had used at Hippo — the insurance product appears inside a workflow the customer already trusts, rather than requiring the customer to seek out a broker independently.

Telivy obtained insurance licenses in 48 US states before its public launch, a significant regulatory undertaking for a seed-stage company.[17] This groundwork suggested the team was serious about the insurance distribution business, not just using insurance as a marketing hook.

Running alongside the insurance platform was SalusWall — a subsidiary that provided monthly automated security scans, alerting users to vulnerabilities in their online presence.[18] SalusWall was accessible at a separate domain (saluswall.com) and functioned as a distinct product brand.[19] Its existence from the earliest days suggests the founding team was hedging: if the insurance distribution model proved difficult, the security scanning product could stand alone.

### Phase 2: MSP Security Assessment Platform

At some point in 2022, Telivy reoriented its primary customer from SMBs and insurance agencies to Managed Service Providers. MSPs are IT service companies that manage technology infrastructure for dozens or hundreds of small business clients simultaneously. For an MSP, the value proposition was different and more operationally concrete: Telivy claimed to reduce cybersecurity risk assessment time from 7–8 days of manual work to under 5 hours of automated analysis.[12]

The platform evolved to include two enterprise-grade security capabilities. Attack Surface Management (ASM) continuously monitored an organization's externally visible digital assets — domains, IP addresses, cloud services — for vulnerabilities and exposure. Data Security Posture Management (DSPM) scanned internal environments to identify where sensitive data, including personally identifiable information (PII), was stored and whether it was adequately protected.[20]

Thomvest Ventures, one of Telivy's investors, described the platform as enabling MSPs to "reduce over 80% of SecOps workload" for their clients.[21] Named MSP customers — Holt Data Solutions, Triada Networks, and Level 5 Management — left five-star reviews, suggesting genuine product satisfaction among early adopters.[22]

One known technical limitation: G2 reviewers flagged that Telivy's PII scanning tool produced a significant number of false positives, an issue the company acknowledged but had not fully resolved before the acquisition.[23] For MSPs managing compliance-sensitive client environments, false positives create operational noise and erode trust — a meaningful product quality gap in a market where accuracy is table stakes.

## Market Position

### Target Customers

Telivy's target customer shifted twice. At founding, the end customer was the SMB owner who needed cyber insurance but found the traditional broker process too slow and opaque. The channel customer was the SaaS platform or insurance agency that would embed Telivy's white-labeled product. After the pivot, the primary customer became the MSP — a technology service provider managing IT for 10 to 500 small business clients — who needed to automate security assessments across its entire client base.

The MSP customer profile was more operationally motivated than the SMB owner. An MSP had a direct financial incentive to reduce assessment time: fewer hours spent on manual security reviews meant more margin per client. This made the MSP a more natural buyer than the SMB owner, who often lacked awareness of cyber risk until after an incident.

### Market Size

The US cyber insurance market was growing rapidly during Telivy's operating years. SMB cyber insurance premiums were expanding as ransomware incidents increased and carriers began requiring more rigorous underwriting data. The MSP market — estimated at over $300 billion globally by the mid-2020s — was simultaneously consolidating around platform vendors that could offer integrated security, compliance, and management tooling.

Telivy was operating at the intersection of two large markets, but that intersection also meant competing on two fronts simultaneously: against insurtech players on the distribution side, and against security tooling vendors on the MSP side.

### Competition

The competitive landscape Telivy faced was structurally unfavorable on both sides of its pivot.

**In cyber insurance distribution**, Telivy competed against At-Bay, Coalition, and Corvus — well-capitalized cyber-native insurers that combined underwriting with security monitoring and had raised hundreds of millions of dollars. These companies had a natural advantage: they owned the carrier relationship, which gave them both underwriting data and the ability to price risk more accurately than a pure distributor. Telivy, as a broker rather than a carrier, was dependent on third-party carriers for pricing and capacity. When the cyber insurance market hardened in 2022–2023 and carriers tightened underwriting standards, brokers without proprietary risk data were squeezed.

**In MSP security tooling**, Telivy competed against a different set of incumbents. Platforms like ConnectWise (which ran the PitchIT program Telivy participated in), Datto, Kaseya, and N-able were already deeply embedded in MSP workflows and were actively acquiring or building security capabilities. Point-solution vendors like Axonius (asset management), Orca Security (cloud security posture), and BitSight (security ratings) had raised large rounds and were expanding into adjacent MSP use cases. Telivy's ASM and DSPM capabilities were real, but they were features that larger platforms could — and did — absorb.

The structural dynamic that made Telivy's position most precarious was distribution dependency. In the insurance phase, Telivy needed SaaS platforms and agencies to embed its product — partners who had no urgency to prioritize a seed-stage vendor. In the MSP phase, Telivy needed to win shelf space in MSP toolkits already crowded with ConnectWise, Datto, and Kaseya integrations. Neither phase gave Telivy a distribution advantage; both required it to convince gatekeepers who had alternatives.

## Business Model

Telivy's initial revenue model was insurance commission-based: as a licensed broker in 48 states, it earned a percentage of premiums on policies placed through its platform.[17] This model has a structural challenge at SMB scale — cyber insurance premiums for small businesses are relatively low (often $500–$2,000 annually), and broker commissions typically run 10–20%, yielding $50–$400 per policy per year. Achieving meaningful revenue required either very high policy volume or a move upmarket.

After the MSP pivot, the revenue model likely shifted to SaaS subscription pricing — MSPs typically pay per-seat or per-client fees for security tooling. No pricing data was ever disclosed publicly, and the company never announced revenue figures. The absence of any revenue disclosure across a three-and-a-half-year operating life is itself a signal: companies that achieve meaningful ARR typically announce it, at minimum to support fundraising.

**Inferred unit economics (estimates only):** With a peak headcount of approximately 9 employees[24] and total funding of ~$2.6M,[1] a rough annual burn rate of $600K–$900K (assuming $70K–$100K fully-loaded cost per employee) would imply a runway of approximately 3–4 years from total capital raised — consistent with the company's actual lifespan. This suggests Telivy was operating at extreme capital efficiency, likely by keeping headcount very small, rather than by generating substantial revenue to offset burn. These are inferences from public data, not disclosed figures.

Participation in the ConnectWise PitchIT Acceleration Program suggests Telivy was also pursuing non-dilutive or strategic capital from ecosystem partners, consistent with a company that could not close a traditional Series A.[13]

## Traction

Within the first five months of operation, Telivy reported assessing more than 100 companies and 1,100+ endpoints.[11] This was a credible early signal — roughly 20 companies per month, with an average of 11 endpoints each, suggesting the initial SMB customer profile was micro-businesses rather than mid-market firms.

On the MSP side, at least three named customers — Holt Data Solutions, Triada Networks, and Level 5 Management — provided five-star reviews and public testimonials.[22] The total number of MSP customers at the time of acquisition was never disclosed.

Telivy's G2 profile went unmanaged for over a year before the acquisition, with no new reviews or vendor responses in that period.[14] For a company actively selling to MSPs — a market where G2 reviews are a meaningful part of the buying process — this inactivity suggests either a deliberate decision to stop investing in growth marketing or a team too constrained by runway to maintain it. Neither interpretation is favorable.

No ARR, revenue, or customer count figures were ever publicly disclosed by the company.

## Post-Mortem

### Primary Cause: The Embedded Insurance Wedge Required Too Many Partners to Generate Revenue

Telivy's founding thesis was elegant in theory: embed cyber insurance inside SaaS platforms and insurance agencies that SMBs already used, replicating the distribution logic that had made Sathiya's Hippo channel successful. The problem was that the Hippo playbook worked because homebuilders had a direct financial incentive to offer insurance — it reduced buyer friction and accelerated home sales. SaaS platforms and insurance agencies offering cyber insurance to their SMB customers had a much weaker incentive structure.

For a SaaS platform to embed Telivy's white-labeled product, it needed to integrate the API, train its customer success team, and promote the offering to its user base — all for a commission split on policies that might generate $50–$400 per year per customer. The economics did not create urgency. Insurance agencies had more incentive, but they also had existing carrier relationships and were skeptical of ceding the customer relationship to a technology intermediary.

No public data exists on how many SaaS platform or agency partners Telivy signed. The absence of any partnership announcement — which companies typically publicize to signal distribution momentum — suggests the channel did not scale as planned. The pivot to MSPs, which appears to have begun in 2022, is the clearest evidence that the original distribution model was not working.

### Secondary Cause: Undercapitalization Relative to the Competitive Landscape

Telivy raised approximately $2.6M in total across its entire operating life.[1] Its eight investors — Y Combinator, Thomvest Ventures, Global Founders Capital, MGV, and others[13] — provided broad but shallow support. No Series A was ever announced.

The companies Telivy was competing against in cyber insurance distribution — At-Bay, Coalition, Corvus — had raised $100M+ rounds by 2022. In MSP security tooling, ConnectWise had acquired multiple companies and was investing hundreds of millions in platform development. Kaseya acquired Datto for $6.2 billion in 2022. Telivy was attempting to win shelf space in a market where the incumbents were consolidating through acquisition, not organic competition.

At $2.6M total raised, Telivy could not afford the sales team, integration engineering, and marketing investment required to build a meaningful MSP distribution channel. The ConnectWise PitchIT participation — a program designed for early-stage MSP vendors seeking ecosystem validation — suggests the team recognized this constraint and was trying to use partnership as a substitute for capital. That strategy did not produce a Series A.

### Tertiary Cause: The MSP Pivot Was Structurally Correct but Arrived Too Late

The MSP pivot was directionally right. MSPs had a clear operational pain point (manual security assessments taking 7–8 days), a willingness to pay for tooling that reduced that burden, and a multiplier effect — one MSP customer represented dozens of SMB end clients. The three named customer testimonials and the 80% SecOps workload reduction claim suggest genuine product-market fit with early adopters.[21]

But the pivot appears to have happened in 2022, roughly one year after founding, leaving Telivy approximately two years to build an MSP customer base before the acquisition in January 2025. Two years was not enough time, at Telivy's capital level, to reach the scale needed to raise a Series A in a market where investors were increasingly skeptical of point-solution security vendors.

The false-positive problem in Telivy's PII scanning tool compounded this challenge.[23] MSPs managing compliance-sensitive environments — healthcare, legal, financial services — cannot afford tools that generate noise. A known accuracy gap in a core feature likely slowed enterprise MSP adoption and required customer success resources the company could not fully staff.

### Structural Factor: The MSP Security Stack Was Consolidating Around Platforms, Not Point Solutions

The deepest structural problem Telivy faced was not a company-specific failure but a market dynamic. The MSP security tooling market was consolidating rapidly around integrated platforms — ConnectWise, Datto/Kaseya, N-able — that could offer security, monitoring, backup, and compliance in a single pane of glass. MSPs have limited tolerance for managing multiple vendor relationships; they prefer fewer, deeper platform integrations.

Telivy's ASM and DSPM capabilities were real and differentiated, but they were features that a platform vendor could acquire or build. Cytracom's acquisition of Telivy on January 14, 2025 validated this dynamic precisely: the technology was valuable enough to absorb, but not defensible enough to sustain as a standalone company.[2] Sathiya's post-acquisition statement — "I founded Telivy with a vision to drive innovation in cybersecurity risk management, making it more accessible and actionable for service providers"[25] — framed the outcome as mission continuation, but the structure of the deal (undisclosed price, only one confirmed founder joining) is more consistent with a soft landing than a strategic win.

### The G2 Signal: A Company That Had Stopped Growing

Telivy's G2 profile went unmanaged for over a year before the acquisition.[14] For a B2B SaaS company selling to MSPs — a buyer segment that actively uses G2 for vendor evaluation — this is a meaningful signal. Companies that are growing actively manage their review profiles, respond to customer feedback, and solicit new reviews as part of their sales motion. The absence of this activity in 2024 suggests Telivy had either entered acquisition discussions, exhausted its growth marketing budget, or both. The timeline is consistent with a company that had recognized by mid-2024 that an independent path was no longer viable.

## Key Lessons

- **Replicating a distribution playbook requires replicating the incentive structure, not just the mechanics.** Sathiya's Hippo embedded-distribution model worked because homebuilders had a direct financial incentive to reduce buyer friction. When Telivy applied the same logic to SaaS platforms and insurance agencies, those partners lacked an equivalent incentive — cyber insurance was a nice-to-have add-on, not a transaction accelerator. The playbook was derivative of a real insight, but the insight did not transfer to the new context.

- **In markets consolidating around platforms, point-solution vendors need either a defensible data moat or a distribution advantage to survive independently.** Telivy's ASM and DSPM capabilities were real, but they were features that ConnectWise, Kaseya, and Cytracom could absorb. Without proprietary risk data (which a carrier relationship would have provided) or a distribution channel that incumbents could not replicate, Telivy was building toward an acquisition outcome from the moment it entered the MSP market.

- **A dual-brand structure at founding (Telivy / SalusWall) can signal strategic optionality or strategic confusion — and the distinction matters for fundraising.** Telivy's parallel operation of an insurance distribution brand and a security scanning brand may have made it harder to tell a clean story to Series A investors. Insurtech investors saw a security company; security investors saw an insurance broker. The $2.6M total raise across eight investors — broad but shallow — is consistent with a company that could not convince any single investor category to lead a large round.

- **The MSP market rewards operational efficiency claims, but only when the underlying product accuracy is high enough to trust.** Telivy's 80% SecOps workload reduction claim was compelling, but the acknowledged false-positive problem in its PII scanning tool undermined the accuracy premise that MSPs require before deploying a tool across their entire client base. Telivy's early MSP adopters were enthusiastic, but the false-positive issue likely created a ceiling on enterprise MSP adoption that the company never resolved before running out of runway.

- **Undisclosed acquisition terms after ~$2.6M raised and 3.5 years of operation, with only one of three founders confirmed joining the acquirer, is the exit profile of a company that ran out of independent options.** This is not a judgment on the team's effort or talent — the founding team had genuine pedigree and built a real product. It is a structural observation: at $2.6M total capital in a market where competitors were raising hundreds of millions, the outcome space for Telivy was always narrow.

## Sources

1. [Tracxn – Telivy Funding and Investors](https://tracxn.com/d/companies/telivy/__KJtsFFEGLamz9xi3ZKov3KFw50u3HVUWP2VPj68909s/funding-and-investors)
2. [Cytracom – Cytracom Acquires Telivy Press Release](https://www.cytracom.com/post/cytracom-acquires-telivy-announces-plans-to-deliver-advanced-security-risk-management-capabilities-for-msps)
3. [Y Combinator – Telivy Company Profile](https://www.ycombinator.com/companies/telivy)
4. [Crunchbase – Naren Sathiya Person Profile](https://www.crunchbase.com/person/naren-sathiya)
5. [Crunchbase – Telivy People](https://www.crunchbase.com/organization/telivy/people)
6. [Coverager – Telivy Is a New Cyber Insurance Player](https://coverager.com/telivy-is-a-new-cyber-insurance-player/)
7. [Crunchbase – Telivy Organization Profile](https://www.crunchbase.com/organization/telivy)
8. [Tracxn – Telivy Founders and Board](https://tracxn.com/d/companies/telivy/__KJtsFFEGLamz9xi3ZKov3KFw50u3HVUWP2VPj68909s/founders-and-board-of-directors)
9. [TechCrunch – YC S21 Demo Day Day 2 Coverage](https://techcrunch.com/2021/09/01/here-are-all-the-companies-from-day-two-of-y-combinators-summer-2021-demo-day/)
10. [CBInsights – Telivy Company Profile](https://www.cbinsights.com/company/telivy)
11. [Work at a Startup – Telivy](https://www.workatastartup.com/companies/telivy)
12. [Telivy – MSP Office Hours Resource](https://www.telivy.com/resource-center-events/telivy-msp-office-hours)
13. [PitchBook – Telivy Company Profile](https://pitchbook.com/profiles/company/471928-96)
14. [G2 – Telivy Reviews](https://www.g2.com/products/telivy/reviews)
15. [Dallas Innovates – Cytracom Acquires Telivy](https://dallasinnovates.com/mckinneys-cytracom-acquires-san-francisco-cybersecurity-co-telivy/)
16. [PR Newswire – Cytracom Acquires Telivy](https://www.prnewswire.com/news-releases/cytracom-acquires-telivy-announces-plans-to-deliver-advanced-security-risk-management-capabilities-for-msps-302350998.html)
17. [Thomvest Ventures – Telivy Portfolio Page](https://www.thomvest.com/portfolio/telivy)
18. [Telivy – Introducing the Telivy Stripe App](https://www.telivy.com/post/introducing-the-telivy-stripe-app)
19. [ZoomInfo – Telivy Company Profile](https://www.zoominfo.com/c/telivy/564475560)
20. [Crunchbase – Telivy Financials](https://www.crunchbase.com/organization/telivy/company_financials)
