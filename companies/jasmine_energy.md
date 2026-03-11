# Jasmine Energy

| Field | Value |
|------|------|
| Batch | Summer 2022 |
| Status | inactive |
| Industry | None |

---

## Overview

Jasmine Energy was a Washington, DC-based climate tech startup founded in 2022 and accepted into Y Combinator's Summer 2022 batch. The company set out to modernize the Renewable Energy Certificate (REC) market — a $5–10 billion segment of the clean energy economy where solar owners earn tradeable credits for the electricity they generate. Over three years, Jasmine executed two distinct product pivots: first building a blockchain-based DeFi marketplace for RECs, then rebuilding as an AI-powered compliance automation platform targeting residential and commercial solar owners who were missing out on REC income due to manual, utility-centric registration processes.

Jasmine failed to achieve product-market fit across either iteration. The blockchain product attracted crypto-native partners rather than energy-industry customers; the AI pivot addressed a genuine pain point but targeted a fragmented, low-urgency customer base that had never been successfully aggregated at scale. The company likely exhausted its ~$2.5–3M in seed funding before the AI product could generate meaningful commercial traction.

YC lists Jasmine as "Inactive" with no acquisition, shutdown announcement, or founder post-mortem on record. The website remained live as of mid-2025, and the founders launched on both Hacker News and Product Hunt in April 2025 — suggesting a gradual wind-down rather than a clean shutdown event. No follow-on funding was found beyond the 2022 seed round.

## Founding Story

Jasmine Energy was founded in 2022 by three co-founders with complementary but unconventional backgrounds for an energy compliance startup: Nathalie Capati (Co-Founder & CEO), T. Dalton Combs (Co-Founder & CPO), and Matt Mayberry (Co-Founder).[1]

Capati brought hardware engineering credentials. A Forbes 30 Under 30 honoree in the Energy category and a former Apple engineer on special projects, she had worked as a primary inventor on highly modular energy storage systems.[2] Her background gave Jasmine early PR credibility and a genuine understanding of the physical energy infrastructure layer — though her expertise was in hardware storage, not REC market operations or regulatory compliance software.

Combs brought repeat-founder credibility and an unusual academic pedigree. He holds a PhD in NeuroEconomics from the University of Southern California and previously co-founded Boundless Mind, a persuasion AI company that was acquired in 2019.[3] His background in behavioral AI and prior exit gave investors a signal of execution capability, though his domain expertise was similarly distant from energy markets. Focal VC, one of the seed investors, described both Combs and Mayberry as "repeat founders" when announcing the investment in January 2023.[4] Matt Mayberry's specific background and role within the company are not publicly documented.

The founding insight was structural: the REC market, despite representing billions of dollars in annual transactions, ran on infrastructure that hadn't meaningfully evolved since the early 2000s. Registration took weeks. Trading took days. The process was designed for utilities, not for the growing population of residential and commercial solar owners who were generating RECs but couldn't easily claim or monetize them. The founders framed this as a market frozen in a "dot com time capsule" — a genuine inefficiency that created a clear wedge opportunity.[5]

The initial vision was ambitious and crypto-native: build a decentralized, blockchain-based marketplace that would bring DeFi-style liquidity and accessibility to climate assets. The founders believed that modernizing the REC market required not just better software but a new market structure — one that included speculative trading as a mechanism for price discovery and liquidity. As Capati put it in July 2023: *"If we want to replace oil, we need to operate like oil, which means including speculative markets."*[6]

That vision would prove difficult to execute in a regulated, institutional market. The company's subsequent pivot — from blockchain trading infrastructure to AI-powered compliance automation — represented a significant narrowing of ambition, from reshaping market structure to automating paperwork. Whether that narrowing came too late is the central question of Jasmine's story.

The team remained small throughout — 5 to 6 employees — limiting execution capacity across multiple product iterations.[7]

## Timeline

- **2022** — Jasmine Energy founded by Nathalie Capati, T. Dalton Combs, and Matt Mayberry; accepted into Y Combinator S22 batch; headquartered in Washington, DC.[[8]](https://www.ycombinator.com/companies/jasmine-energy)

- **2022** — YC launch: Jasmine debuts as a decentralized blockchain/DeFi market for Renewable Energy Certificates, describing the $10B REC market as "stuck in a dot com time capsule."[[5]](https://www.ycombinator.com/launches/H6v-jasmine-decentralized-market-for-climate-assets)



- **September 2022** — Jasmine closes a $2.5M seed round at a $22M valuation during YC Demo Day. Investors include Cerulean Ventures, Collaborative Fund, Climate Capital, GSR, Focal VC, and UpHonest Capital.[[9]](https://www.axios.com/pro/climate-deals/2023/07/31/jasmine-energy-trading-app)

- **January 26, 2023** — Focal VC publicly announces its investment in Jasmine Energy, describing Combs and Mayberry as "repeat founders" and referencing a Polygon blockchain launch.[[4]](https://si.linkedin.com/posts/tdaltonc_jasmine-is-launching-on-polygon-activity-7024460843228545024-w2aQ)

- **July 31, 2023** — Jasmine launches a "Robinhood-like" blockchain-backed energy trading app and marketplace, with approximately 5,000 pre-launch members including institutional investors and Fortune 500 companies.[[10]](https://www.axios.com/pro/climate-deals/2023/07/31/jasmine-energy-trading-app)



- **September 23, 2024** — Cerulean Ventures closes Fund I; CEO Capati is quoted praising Cerulean as "one of the first believers" in Jasmine's vision. No new funding for Jasmine is announced.[[11]](https://www.globenewswire.com/news-release/2024/09/23/2951373/0/en/Climate-Tech-VC-Cerulean-Ventures-Closes-Fund-I-at-Climate-Week-NYC-2024.html)

- **April 16, 2025** — Jasmine launches on Hacker News as "Automating REC compliance and payouts for solar," presenting its AI-powered product iteration despite YC "Inactive" status.[[12]](https://news.ycombinator.com/item?id=43705065)

- **April 23, 2025** — Jasmine launches on Product Hunt with "Claim solar incentives with AI" positioning.[[13]](https://www.producthunt.com/posts/jasmine-energy-2)

- **2025** — YC lists Jasmine Energy as "Inactive." No shutdown announcement, post-mortem, or acquisition found. Website remains live.[[14]](https://www.ycombinator.com/companies/jasmine-energy)

## What They Built

### Version 1: Blockchain REC Marketplace (2022–2023)

Jasmine's original product was a decentralized marketplace for Renewable Energy Certificates built on blockchain infrastructure, initially launching on the Polygon network.[4] The core premise was that RECs — the certificates that prove a unit of electricity was generated from a renewable source — were illiquid, slow to register, and inaccessible to anyone outside the utility-scale energy industry.

In the traditional REC market, a solar generator registers with a regional tracking system (such as PJM-GATS or WREGIS), waits weeks for approval, then sells RECs through brokers or bilateral contracts. The process was designed for utilities transacting in bulk, not for homeowners or small commercial operators.

Jasmine proposed to tokenize RECs on-chain, enabling near-instant trading, fractional ownership, and DeFi-style composability. The company partnered with blockchain-native entities to build early liquidity: the SEI Foundation used Jasmine-platform RECs to guarantee renewable energy use for the Sei blockchain network;[15] Dione Protocol used Jasmine RECs to certify renewable power for its own network;[16] Solid World partnered on climate finance innovation;[17] and Jasmine RECs were listed as the first asset on the Neutral Exchange.[18]

The customer base during this phase was almost entirely crypto-native — blockchain networks seeking renewable energy credentialing, not energy industry participants seeking better REC management tools.

### Version 2: AI-Powered REC Compliance Platform (2023–2025)

By late 2023, Jasmine had repositioned around a fundamentally different product: an end-to-end REC management platform using AI to automate the compliance workflows that solar owners found too complex to navigate.[19]

The core technical capability was document intelligence. Jasmine's AI could read unstructured data — CRM notes, PDFs, images, scanned documents — and use that information to automatically complete webforms and regulatory filing documents across multiple regional REC tracking systems.[20] This was a genuine workflow automation problem: each regional tracking system had its own registration requirements, data formats, and compliance timelines, and navigating them manually required specialized knowledge that most solar owners and even many solar installers lacked.

The product covered the full REC lifecycle: generator registration, compliance management, generation data management, REC brokering, Green-e aggregation, and PPA disbursement.[21] The company described itself as "the first end-to-end REC management platform built for residential and commercial solar."[22]

The user experience was designed to abstract away the complexity entirely. A solar owner would connect their system data; Jasmine's AI would handle registration, track generation, file compliance documents, and broker the resulting RECs — depositing proceeds directly to the owner. The company's GitHub organization described the focus as "automating permitting, incentives, and tracking for the solar energy industry."[23]

What distinguished Jasmine from traditional REC brokers was the automation layer. Incumbent brokers handled compliance manually and typically focused on utility-scale or commercial accounts where transaction sizes justified the labor cost. Jasmine's AI-driven approach theoretically made it economical to serve residential accounts — systems too small for traditional brokers to touch profitably.

The July 2023 trading app launch — described by Axios as "Robinhood-like" — suggests the company was still straddling its blockchain trading origins and its new compliance automation positioning at that point, a hybrid that may have created messaging confusion for both customer segments.[10]

## Market Position

### Target Customers

Jasmine's final product targeted three distinct customer segments with meaningfully different needs and economics.[24]

**Homeowners with rooftop solar** were the broadest segment — the 1.7 million homes the company cited as missing out on REC income due to process complexity.[25] These customers had small systems (typically under 25 kW), generated small numbers of RECs annually, and had essentially no existing relationship with REC markets. Reaching them required consumer-grade marketing and education at scale.

**Third-party owners (TPOs)** — companies that own solar systems installed on residential or commercial rooftops — represented a more concentrated segment. A single TPO might manage hundreds or thousands of small systems, creating an aggregation opportunity: Jasmine could register and manage RECs across an entire portfolio rather than system by system.

**Utility-scale independent power producers (IPPs)** were the most sophisticated segment, with existing REC management processes and relationships. For IPPs, Jasmine's value proposition was efficiency and cost reduction, not access — a harder sell against entrenched workflows.

The breadth of this segmentation was itself a risk. Homeowners, TPOs, and IPPs have different sales cycles, different willingness to pay, different technical integration requirements, and different urgency around REC compliance. A 5–6 person team attempting to serve all three simultaneously was unlikely to achieve deep product-market fit with any single segment.

### Market Size

The company cited a $5B+ annual REC market with 5 million-plus U.S. solar systems eligible for REC sales.[26] The broader voluntary and compliance REC market has historically been estimated at $5–10 billion annually, though the residential segment specifically — Jasmine's primary focus — represents a small fraction of that total. Most REC market volume flows through utility-scale and large commercial generators, where transaction sizes are large enough to support traditional brokerage economics.

The residential REC opportunity is real but structurally thin. A typical residential solar system (5–10 kW) generates 5–10 RECs per year. At prevailing voluntary REC prices of $1–5 per REC in most markets, the annual REC value for a homeowner is $5–50 — a modest incentive that may not drive urgent action even when the process is simplified.

### Competition

Jasmine competed in a market with several structural disadvantages for a new entrant.

**Incumbent REC brokers and registrars** — firms like 3Degrees, RECs International, and regional tracking system administrators — had existing relationships with generators, utilities, and corporate buyers. They lacked automation but had distribution. For utility-scale and commercial customers, switching costs were low in theory but high in practice: existing workflows, counterparty relationships, and compliance histories created inertia.

**The platform shift risk** was significant. Regional tracking systems (WREGIS, PJM-GATS, M-RETS, and others) are operated by grid operators and non-profits that could, in principle, build their own simplified registration interfaces for small generators — eliminating the workflow problem Jasmine was solving without requiring a third-party intermediary. Several states have also moved toward automatic REC registration for net-metered systems, which would reduce the addressable market for compliance automation.

**The blockchain phase** created a different competitive problem: Jasmine was competing for crypto-native REC buyers against other tokenized carbon and energy credit platforms (Toucan Protocol, KlimaDAO, Solid World) that had larger communities and more liquidity. The company's blockchain partnerships were with small networks rather than established energy market participants, limiting the credibility transfer to the energy industry.

The most structurally challenging competitive dynamic was the **feature absorption risk**: the core value proposition of Jasmine's AI product — automating REC registration webforms — was a workflow automation task that could theoretically be replicated by a general-purpose AI agent, a solar installer's CRM, or a utility program administrator. The moat required either proprietary data (generation records, compliance histories across thousands of systems) or deep integration with tracking systems — neither of which Jasmine had time to build before its runway expired.

## Business Model

Jasmine operated a commission-based revenue model in its final iteration. The fee structure was tiered by customer segment: 30% of REC value brokered for homeowners (systems up to 25 kW), 25% for third-party owners (minimum 1 MW aggregate), and 20% for utility-scale producers (minimum 1 MW site capacity).[24]

The company never disclosed revenue figures publicly. The absence of any revenue data — across press coverage, investor announcements, and the founders' own public communications — is itself a signal that commercial traction was limited.

The commission model created a structural revenue ceiling problem at the residential scale. A homeowner generating 8 RECs per year at $3 per REC earns $24 annually from REC sales. Jasmine's 30% commission on that transaction is $7.20 per customer per year. Even at 10,000 residential customers — a scale that would require significant marketing spend to acquire — annual revenue would be approximately $72,000. Reaching meaningful revenue at the residential tier required either very high volume (hundreds of thousands of customers) or a shift toward larger commercial and utility accounts where per-transaction values are higher.

The TPO and IPP tiers offered better unit economics — a 1 MW solar portfolio generates roughly 1,000–1,500 RECs annually, and at 25% commission on $3/REC, a single TPO account could generate $750–$1,125 per year. But selling to TPOs and IPPs requires enterprise sales cycles, integration work, and compliance credibility that a 5–6 person team would struggle to execute simultaneously with a consumer product.

*Estimated burn rate inference*: With $2.5–3M raised and a team of 5–6 employees in Washington, DC, Jasmine likely spent $100,000–$150,000 per month on salaries, infrastructure, and operations — implying 18–24 months of runway from the September 2022 close, or a natural funding cliff around mid-to-late 2024. This is an inference based on headcount and location, not disclosed financials.

## Traction

At the time of the July 2023 trading app launch, Jasmine reported approximately 5,000 pre-launch members, including institutional investors and some Fortune 500 companies.[10] No conversion data — how many of these members became active traders or paying customers — was disclosed.

The company's blockchain-phase partnerships (SEI Foundation, Dione Protocol, Solid World, Neutral Exchange) demonstrated the ability to sign agreements with crypto-native entities, but no transaction volumes, REC quantities traded, or revenue figures from these partnerships were made public.[15][16][17][18]

Crunchbase's description of Jasmine's impact — helping "solar developers, IPPs, TPOs and homeowners generate thousands of dollars in missed revenue, save weeks of manual work" — reads as marketing language rather than a disclosed metric, and no specific customer counts or revenue figures back it up.[27]

The April 2025 Hacker News and Product Hunt launches suggest the team was still in customer acquisition mode nearly three years after founding — a timeline inconsistent with meaningful commercial traction having been achieved.

## Post-Mortem

### Primary Cause: Wrong Customer Segment for the Blockchain Product

Jasmine's blockchain/DeFi REC marketplace launched into a market where the natural buyers were institutional energy companies — utilities, corporate sustainability teams, large commercial generators — none of whom were crypto-native. The company's early partnerships were almost exclusively with blockchain networks (SEI, Dione, Neutral Exchange, Solid World), which needed RECs for their own sustainability credentialing, not for trading at scale.[15][16]

This created a fundamental mismatch: the DeFi product required crypto-native customers to generate liquidity, but the REC market's natural participants were energy industry professionals who had no reason to interact with blockchain infrastructure. The company attempted to bridge this gap by framing RECs as a speculative asset class — Capati's "operate like oil" quote reflects this — but the REC market is a compliance instrument, not a commodity with natural speculative demand from retail traders.[6]

The 2022 crypto market collapse accelerated the problem. By late 2022, DeFi trading volumes had collapsed across the board, and the institutional appetite for blockchain-based financial infrastructure had sharply contracted. The company's seed investors — including GSR (a crypto market maker) and Focal VC — reflected the blockchain thesis that had attracted capital in 2021–2022 but became a liability in the post-FTX funding environment. No evidence of a pivot explanation from founders or investors was found, but the timing of the Polygon launch (January 2023, per Focal VC's announcement) and the subsequent "Robinhood-like" trading app launch (July 2023) suggests the team spent at least 12 months iterating on the blockchain product before the pivot to AI compliance became the primary positioning.

### Secondary Cause: Structurally Insufficient Revenue at the Residential Scale

The AI compliance pivot correctly identified a real pain point — 1.7 million homes missing REC income due to process complexity — but the commission-based revenue model created a ceiling that was difficult to escape at the residential tier.[25]

At 30% commission on residential REC sales, the per-customer annual revenue was likely in the range of $5–$30 for a typical homeowner system. Reaching $1M in annual revenue at that rate would require approximately 33,000–200,000 active residential customers — a consumer acquisition challenge that would require marketing spend far exceeding the company's available capital. The company's commission structure for larger accounts (25% for TPOs, 20% for IPPs) offered better unit economics, but selling to those segments required enterprise sales capabilities that a 5–6 person team couldn't simultaneously build alongside a consumer product.[24]

The team attempted to address this by targeting TPOs as an aggregation play — one TPO account could represent hundreds of residential systems — but no evidence of signed TPO customers or portfolio-level deployments was found in public sources.

### Tertiary Cause: Fragmented, Low-Urgency Customer Base

The residential solar owner segment has a structural property that makes it difficult to aggregate: the pain point (missing REC income) is real but low-urgency. A homeowner who doesn't know they're missing $20–$50 per year in REC income has no pressing reason to seek out a solution. Unlike a compliance deadline or a regulatory penalty, the absence of REC income is invisible — it requires education before it creates urgency.

This is a category-level problem, not a company-specific execution failure. No incumbent had successfully aggregated residential solar owners for REC monetization at scale before Jasmine, and the structural reasons are clear: the customer acquisition cost to educate and convert a homeowner likely exceeded the lifetime value of their REC commissions at prevailing market prices.

Jasmine's April 2025 Hacker News launch — nearly three years after founding — drew attention to this dynamic. The product was technically capable and the problem was real, but the company was still in discovery mode on customer acquisition, suggesting the conversion funnel was not working at the economics required for growth.[12]

### Structural Factor: Platform Risk and Feature Absorption

The core technical capability of Jasmine's AI product — reading unstructured documents and completing regulatory webforms — is a general-purpose AI workflow task. As large language models improved through 2023–2024, the barrier to replicating this capability dropped significantly. A solar installer's CRM, a utility program administrator, or a general-purpose AI agent could theoretically perform the same registration automation without Jasmine's intermediation.

The company's moat would have required either proprietary data (a large corpus of REC registration histories, generation data, and compliance outcomes across thousands of systems) or deep API integrations with regional tracking systems that competitors couldn't easily replicate. With a small team and limited runway, building either form of defensibility before the funding cliff was unlikely.

Several states have also moved toward streamlined or automatic REC registration for net-metered systems — a platform-level change that reduces the addressable market for compliance automation intermediaries. If the registration process becomes simple enough that homeowners can complete it without assistance, the workflow pain point Jasmine was solving disappears.

### Proximate Cause: Failure to Raise Follow-On Capital

The most likely immediate cause of Jasmine's wind-down was the inability to raise a Series A or bridge round. The company raised $2.5–3M in September 2022 at a $22M valuation.[9][28] No follow-on funding was found in any public database. The post-2022 funding environment for climate tech startups — particularly those with blockchain origins — was significantly more demanding, requiring demonstrated revenue and clear unit economics rather than the market-size narratives that had attracted seed capital in 2021–2022.

The September 2024 Cerulean Ventures fund close quote from Capati — praising Cerulean as "one of the first believers" in Jasmine's vision — reads as a founder maintaining investor relationships rather than announcing new capital.[11] The April 2025 public launches on Hacker News and Product Hunt — typically used to generate user signups and press attention — are consistent with a team attempting to demonstrate traction to potential investors or acquirers before runway ran out entirely.

The company filed one patent, per CB Insights, but no acquisition was found — ruling out an acqui-hire as an exit.[29] The quiet failure — no announcement, no post-mortem, no press coverage of a wind-down — is consistent with a company that ran out of money before achieving the traction needed to tell a public story.

## Key Lessons

- **Blockchain infrastructure requires blockchain-native customers, and REC buyers are not blockchain-native.** Jasmine spent at least 12 months building a DeFi marketplace for a market whose natural participants — utilities, corporate sustainability teams, energy brokers — had no reason to interact with on-chain infrastructure. The company's early partnerships were with crypto networks seeking renewable energy credentialing, not energy industry participants seeking better trading tools. The lesson is not that blockchain is wrong for energy markets in principle, but that distribution precedes technology: Jasmine had no path to the institutional energy buyers who drive REC market volume, and the crypto-native buyers it could reach were too small to generate meaningful liquidity.

- **Commission-based models on small residential transactions create revenue ceilings that require consumer scale to escape.** At 30% commission on $3/REC for a 5–10 kW residential system, Jasmine's per-customer annual revenue was likely under $30. Reaching $1M ARR at that rate required tens of thousands of active residential customers — a consumer acquisition challenge that exceeded the company's capital and team size. Jasmine would have needed to either charge a flat subscription fee (decoupling revenue from low REC prices), focus exclusively on TPO aggregation accounts (where one customer represents hundreds of systems), or raise significantly more capital to fund consumer acquisition at scale. The commission structure that aligned incentives with customers also capped the business's growth ceiling.

- **A two-pivot startup with a three-year runway and no follow-on funding is a pattern, not a coincidence.** Jasmine executed a major product pivot — from blockchain trading infrastructure to AI compliance automation — without raising additional capital to fund the new go-to-market strategy. The pivot was directionally correct (the AI compliance product addressed a more tractable problem than DeFi REC trading), but it consumed runway that had been raised for a different product thesis. By the time the AI product was ready for commercial launch (April 2025), the company had been operating for nearly three years on seed-stage capital, leaving no margin for the extended sales cycles that enterprise and TPO customers require. Startups that pivot without raising fresh capital are betting that the new product will generate traction faster than the old one consumed runway — a bet Jasmine lost.

- **Low-urgency pain points in fragmented consumer markets require either a regulatory trigger or a distribution partner to aggregate at scale.** The 1.7 million homeowners missing REC income had no deadline, no penalty, and no existing relationship with REC markets — making organic customer acquisition slow and expensive. Jasmine's most viable path to residential scale would have been partnering with solar installers or utilities who already had relationships with homeowners and could bundle REC management into the installation or billing process. No evidence of such distribution partnerships was found in public sources, suggesting the company was attempting direct consumer acquisition in a market where the customer education cost likely exceeded the lifetime value of the commission.

- **The absence of a public post-mortem is itself a data point.** Jasmine's quiet wind-down — no shutdown announcement, no founder reflection, no investor statement — is consistent with a company that ran out of money before achieving the traction needed to frame the outcome as a learning experience. Founders who achieve meaningful traction, even in failed companies, typically have a story to tell. The silence here suggests the commercial results were insufficient to generate a narrative, which is consistent with the structural revenue challenges described above.

## Sources

1. [Y Combinator — Jasmine Energy company profile](https://www.ycombinator.com/companies/jasmine-energy)
2. [YC Companies Database — Jasmine Energy](https://www.ycombinatorcompanies.com/company/jasmine-energy)
3. [Nathalie Capati — Medium author profile](https://medium.com/@nathaliecapati/about)
4. [Focal VC / T. Dalton Combs LinkedIn — Jasmine launching on Polygon](https://si.linkedin.com/posts/tdaltonc_jasmine-is-launching-on-polygon-activity-7024460843228545024-w2aQ)
5. [YC Launch: Jasmine — Decentralized market for climate assets](https://www.ycombinator.com/launches/H6v-jasmine-decentralized-market-for-climate-assets)
6. [Axios Pro Climate Deals — Jasmine Energy trading app launch, July 31, 2023](https://www.axios.com/pro/climate-deals/2023/07/31/jasmine-energy-trading-app)
7. [RocketReach — T. Dalton Combs PhD profile](https://rocketreach.co/t-dalton-combs-phd-email_27621382)
8. [YC Launch: Jasmine Energy — Realtime climate asset trading](https://www.ycombinator.com/launches/JEd-jasmine-energy-realtime-climate-asset-trading)
9. [Tracxn — Jasmine Energy funding profile](https://tracxn.com/d/companies/jasmine/__TAQyLAQTPats-wXpPhq8omNSlUPZvJB073wya6XMBRI)
10. [CB Insights — Jasmine company profile](https://www.cbinsights.com/company/jasmine)
11. [Crunchbase — Jasmine Energy organization profile](https://www.crunchbase.com/organization/jasmine-energy)
12. [GlobeNewswire — Cerulean Ventures closes Fund I, September 23, 2024](https://www.globenewswire.com/news-release/2024/09/23/2951373/0/en/Climate-Tech-VC-Cerulean-Ventures-Closes-Fund-I-at-Climate-Week-NYC-2024.html)
13. [Hacker News — Launch HN: Jasmine (YC S22) – Automating REC compliance and payouts for solar, April 16, 2025](https://news.ycombinator.com/item?id=43705065)
14. [Product Hunt — Jasmine Energy 2, April 23, 2025](https://www.producthunt.com/posts/jasmine-energy-2)
15. [Jasmine Energy LinkedIn — SEI Foundation partnership](https://www.linkedin.com/company/jasmine-energy)
16. [Extruct AI — Jasmine Energy funding and product details](https://www.extruct.ai/hub/jasmine-energy-funding/)
17. [GitHub — Jasmine Energy organization](https://github.com/Jasmine-Energy)
18. [Jasmine Energy — Official website](https://www.jasmine.energy/)
