# ZeroStorefront

| Field | Value |
|------|------|
| Batch | Winter 2019 |
| Status | acquired |
| Industry | None |

---

## Overview

ZeroStorefront (legal entity: Eatgeek Inc.) was a restaurant data and marketing automation platform founded around 2018–2019 by two former Grubhub insiders, Collin Wallace and Ashutosh Joshi. The company emerged from Y Combinator's Winter 2019 batch with a clear thesis: restaurants were being kept data-blind by the third-party delivery platforms they depended on, and a unified data layer connecting their fragmented software stack could restore their ability to know and market directly to their own customers.

The company never raised enough capital to build a defensible, standalone business. With total disclosed funding between $225K and $450K across four rounds, ZeroStorefront remained a seven-person team for its entire independent life — too small to build the integrations, customer base, or proprietary data moat that would have made it difficult to replicate or bundle. When Thanx, a restaurant loyalty platform that was already an investor, acquired the company in April 2022, the deal validated the core insight while confirming that ZeroStorefront could not scale it alone.

Thanx's acquisition — its first in eleven years of operation — was framed as a strategic move to advance its "Loyalty 3.0" vision. Both founders joined Thanx post-close, with Wallace as VP of Insights and Joshi as Director of Engineering. Wallace departed roughly five months later to become Managing Director of Techstars, a transition that suggests the deal was structured more as an acqui-hire than a deep product integration.

## Founding Story

Collin Wallace and Ashutosh Joshi did not meet at a hackathon or through a mutual investor. They met inside Grubhub, where both spent years building the infrastructure that powers third-party food delivery — and where both developed a firsthand understanding of its most consequential structural flaw.

Wallace arrived at Grubhub through acquisition. In 2011, when he was 25, Grubhub bought FanGo, his food-ordering technology startup. [1] He stayed on as Head of Innovation, where he led the rollout of the tablet ordering systems that restaurants use to receive and process incoming delivery orders. [2] That role gave him an unusual vantage point: he was simultaneously building tools that made restaurants more dependent on Grubhub while watching those same restaurants lose visibility into who their customers actually were. Joshi, meanwhile, led engineering for restaurant-facing technology at Grubhub — the systems on the other side of the same interface. [3]

The insight that animated ZeroStorefront was not abstract. Wallace described it plainly: "The little-known secret is that the most valuable part of the delivery business is access to customer information, and that third-party operators had historically not been sharing that information with restaurant partners." [4] From inside Grubhub, he had watched this dynamic operate at scale. Restaurants were processing thousands of orders through Grubhub's tablets, but the customer identity data — names, contact information, order history, preferences — stayed with Grubhub. The restaurant knew the food left the kitchen. It did not know who ate it.

Wallace was not a first-time founder when he started ZeroStorefront. By his own account, he had built four companies, with three acquired — by Grubhub, EAT Club, and AmCoBi. [5] He was also a Techstars alumnus before going through Y Combinator, and later joined the Stanford GSB faculty to co-teach the Startup Garage class. [6] That track record gave the founding team unusual credibility in restaurant tech circles and likely helped them secure a diverse early investor base.

The company was incorporated as Eatgeek Inc. and later rebranded to ZeroStorefront. The reason for the rebrand is not documented in any public source, but the timing — likely 2019 or 2020 — suggests either a product pivot or a deliberate repositioning away from a consumer-facing name toward a B2B identity. The "Zero Storefront" framing pointed directly at the core problem: restaurants were building their businesses on platforms that gave them zero ownership of their customer relationships.

ZeroStorefront entered Y Combinator's Winter 2019 batch, receiving the standard YC seed investment and accelerator support. [7] The company remained small throughout its independent life, never growing beyond seven employees. [8]

## Timeline

- **2011** — Collin Wallace's prior company FanGo acquired by Grubhub; Wallace joins as Head of Innovation. [[1]](https://www.zerostorefront.com/press/collin-wallace-sold-food-ordering-tech-to-grubhub/)
- **2011–2018** — Wallace leads innovation at Grubhub; Joshi leads restaurant-facing engineering at Grubhub. Both develop firsthand knowledge of the data-withholding dynamic in third-party delivery. [[2]](https://www.ycombinator.com/companies/zerostorefront)
- **2018** — ZeroStorefront (as Eatgeek Inc.) founded by Wallace and Joshi. Founding year disputed across sources (some list 2019). [[9]](https://pitchbook.com/profiles/company/234087-22)
- **January 2019** — Accepted into Y Combinator Winter 2019 (W19) batch; receives initial seed funding. [[7]](https://www.ycombinator.com/companies/zerostorefront)
- **2020** — During the COVID-19 pandemic, DoorDash, Uber Eats, and Grubhub begin offering free e-commerce tools to restaurants, commoditizing the lower end of ZeroStorefront's value proposition. [[10]](https://www.zerostorefront.com/press/collin-wallace-sold-food-ordering-tech-to-grubhub/)
- **July 29, 2020** — Wallace appears on the HBCU VC podcast discussing ZeroStorefront, accelerators, and lessons from multiple acquisitions — suggesting an active fundraising and PR push. [[11]](https://creators.spotify.com/pod/profile/hbcuvc/episodes/Building-Sustainable-Startups-and-Making-Exits-w-Collin-Wallace--CEO-of-ZeroStoreFront-formerly-EatGeek-ehcg15)
- **August 24, 2020** — ZeroStorefront receives $100K non-equity assistance from Google for Startups Accelerator: Black Founders — the last disclosed funding event. [[12]](https://www.linkedin.com/company/eatgeek)
- **April 5, 2022** — Thanx acquires ZeroStorefront (Eatgeek Inc.) in Thanx's first-ever acquisition. Terms undisclosed. Both founders join Thanx. [[13]](https://www.crunchbase.com/acquisition/thanx-acquires-eatgeek--558c8984)
- **April 6, 2022** — Acquisition announced publicly; Wallace and Thanx CEO Zach Goldstein quoted on the strategic rationale around restaurant data and "Loyalty 3.0." [[14]](https://foodondemand.com/04062022/thanx-to-acquire-marketing-automator-zerostorefront/)
- **September 2022** — Wallace departs Thanx and becomes Managing Director of Techstars, approximately five months post-acquisition. [[15]](https://www.crunchbase.com/person/collin-wallace)

## What They Built

ZeroStorefront's core product addressed a structural problem in how restaurants manage customer data. The typical restaurant in 2019 ran its business across more than two dozen disconnected applications: a point-of-sale system, one or more third-party delivery platforms, review aggregators like Yelp and Google, SMS and email tools, and social media channels. [16] Each of these systems held a fragment of the customer picture. None of them talked to each other in a way that gave the restaurant a unified view of who its customers were, where they came from, or how much they were worth.

ZeroStorefront built the aggregation layer that connected these inputs. The platform ingested data from POS systems, delivery platforms, review sites, chat, and phone, then unified it into a single customer record. [17] From that unified record, it could do three things: attribute customer behavior to specific marketing channels (so a restaurant could see that a particular Instagram campaign drove $X in first-time orders), segment customers by behavior and value, and automate outbound communications across email, SMS, Google, Instagram, and Facebook. [18]

The attribution capability was the most differentiated feature. Wallace's pitch was direct: for most restaurants, more than half of their marketing spend is wasted, and they have no way to know which half. [19] ZeroStorefront's platform was designed to answer that question — tracking customer acquisition cost and lifetime value across channels so restaurants could reallocate spend toward what was actually working. [20]

The SMS direct marketing capability was a secondary but strategically important feature. By enabling restaurants to collect customer contact information and communicate directly — bypassing the delivery platforms entirely — ZeroStorefront gave restaurants a channel that the platforms could not intermediate or monetize. [21]

The platform also supported longer-horizon strategic decisions. Restaurant operators could use the aggregated data to evaluate potential new store locations or identify which customer segments were most likely to support a new market. [22] This positioned ZeroStorefront not just as a marketing tool but as a business intelligence layer — a broader ambition that may have complicated the sales pitch to operators focused on near-term revenue.

What made ZeroStorefront different from generic marketing automation tools was the restaurant-specific data model. The founders' Grubhub experience meant they understood the specific data formats, API structures, and operational workflows of the restaurant industry. They knew which platforms were likely to share data and which were not, and they built the product around those constraints. The platform was not a horizontal CRM adapted for restaurants — it was purpose-built for the restaurant data environment, including the deliberate opacity of the major delivery platforms.

No archived product screenshots or detailed feature documentation are publicly available, which limits any assessment of UX quality or product depth. The technical architecture — whether integrations were built through direct API partnerships, middleware, or other methods — is also undocumented, making it impossible to assess how fragile those integrations were in practice.

## Market Position

### Target Customers

ZeroStorefront's primary customers were restaurant brands that had meaningful delivery volume and were large enough to have a marketing function but small enough to lack enterprise-grade data infrastructure. Known customers included Frank Pepe's (a regional pizza chain) and Halal Guys (a fast-casual chain with national presence). [23] This suggests the company was targeting established multi-location operators rather than single-unit independents — a segment with enough marketing spend to justify the product's cost but without the internal data teams that larger chains would have.

The sales motion for this segment is inherently difficult. Restaurant operators are operationally focused, margin-constrained, and historically skeptical of technology vendors. Wallace acknowledged this directly: "There has been a popular misconception that restaurants are bad businesses with poor margins and high failure rates, but a lot of technology companies are realizing that restaurants are not bad businesses, they just have bad tools and poor access to data." [24] The challenge was not just building the product — it was convincing restaurant operators to see themselves as data businesses in the first place.

### Market Size

The U.S. restaurant industry generates over $1 trillion in annual revenue. [25] The addressable market for restaurant marketing technology is a fraction of that figure, but it is large enough to support multiple well-funded competitors. The more relevant constraint for ZeroStorefront was not market size but market readiness: as Thanx CEO Zach Goldstein observed at the time of acquisition, "Data analytics and insights is not something that's currently heavily in demand." [26] The total addressable market was large in theory; the immediately addressable market — restaurants willing to pay for data sophistication in 2019–2022 — was considerably smaller.

### Competition

ZeroStorefront competed in a market where the most important competitive dimension was not product quality but data access. The company's core value proposition depended on aggregating data from third-party delivery platforms — the same platforms that had a direct financial incentive to withhold that data. DoorDash, Uber Eats, and Grubhub controlled the customer identity data that ZeroStorefront needed to build its unified customer view, and none of them had a structural reason to make that data freely available to a startup that was explicitly trying to help restaurants reduce their dependence on those platforms.

This created a fundamental asymmetry. ZeroStorefront was competing on a dimension — customer data aggregation — where the most important data sources were controlled by incumbents with opposing interests. The company's ability to deliver its core value proposition was contingent on the cooperation, or at least the passive non-interference, of the very platforms it was positioning against.

The pandemic accelerated the competitive pressure from a different direction. In 2020, DoorDash and Uber Eats began offering free e-commerce tools to restaurants, and Grubhub launched Grubhub Direct, a commission-free online ordering tool for independent restaurants. [10] Wallace argued these moves were not sincere competitive offerings: "They are giving this technology away because it is not valuable by itself, and won't actually help restaurants be more competitive." [27] His argument was that the free tools were a strategy to deepen platform lock-in without sharing the truly valuable asset — customer data. That analysis may be correct, but the effect on ZeroStorefront's sales motion was the same regardless of intent: restaurants now had a free alternative for the lower-end functionality ZeroStorefront offered, which raised the bar for what ZeroStorefront had to demonstrate to justify its price.

The broader competitive landscape included established restaurant loyalty and CRM platforms — Thanx itself, Punchh (acquired by PAR Technology), Olo, and Fishbowl — all of which had more capital, more customers, and more established sales channels. ZeroStorefront's differentiation was its data aggregation depth and attribution capability, but those features were more useful as components of a full loyalty suite than as standalone products. That structural reality — that ZeroStorefront's product was more valuable inside a platform than beside one — ultimately defined its exit path.

## Business Model

ZeroStorefront's revenue model is not documented in any public source. The company never disclosed revenue figures, ARR, or pricing. The absence of revenue data is itself a signal: companies that are growing meaningfully tend to surface those numbers in fundraising materials, press coverage, or investor updates. ZeroStorefront's public record contains none of this.

Based on the product description — a SaaS platform for restaurant operators — the most likely model was a monthly or annual subscription fee per restaurant location, potentially tiered by feature access or data volume. The SMS marketing capability may have carried a usage-based component on top of a base subscription. This is an inference, not a documented fact.

The unit economics are difficult to reconstruct with confidence. Total disclosed funding was between $225K and $450K across four rounds. [28] With seven employees at acquisition, and assuming a Bay Area-weighted average fully-loaded cost of roughly $150K–$200K per employee per year, the company's annual burn rate was likely in the range of $1M–$1.4M. At that burn rate, the $100K Google for Startups grant received in August 2020 represented less than two months of runway. These figures imply the company was either generating meaningful revenue to offset burn, operating on dramatically reduced salaries, or both. No data is available to resolve this ambiguity.

What is clear is that ZeroStorefront never raised the growth capital that would have allowed it to scale its customer base, deepen its integrations, or build the proprietary data moat that would have made it defensible. The funding trajectory — four small rounds culminating in a $100K non-equity grant — is the financial signature of a company that could not convince institutional investors to write a meaningful check.

## Traction

The only named customers in the public record are Frank Pepe's and Halal Guys. [23] No total customer count, revenue figure, or growth rate was ever disclosed. The company's YC profile describes the product as helping restaurants track marketing efficiency and customer lifetime value, but provides no metrics to indicate how many restaurants were using it or at what scale.

The 18-month gap between the last disclosed funding event (August 2020) and the acquisition (April 2022) with no intervening press coverage, fundraising announcements, or customer milestones is consistent with a company that had reached a plateau — enough revenue or runway to continue operating, but not enough growth to attract new capital or generate press interest. Whether ZeroStorefront had 10 restaurant customers or 100 at the time of acquisition is unknown.

## Post-Mortem

### Primary Cause: The Data Aggregation Layer Was More Valuable as a Feature Than as a Product

ZeroStorefront's core product was a data aggregation and attribution layer for restaurants. That capability was genuinely useful — but it was most useful as a component of a broader loyalty and CRM platform, not as a standalone product that restaurants would buy separately.

This is the classic aggregation trap in B2B software. A company builds a valuable middleware layer that solves a real integration problem. Early customers adopt it because no one else has built it. But as the market matures, the larger platforms that serve those same customers recognize the value of the capability and either build it themselves or acquire the company that built it. The standalone product becomes a feature. ZeroStorefront's exit to Thanx followed this pattern precisely: Thanx acquired ZeroStorefront not to enter a new market but to add a capability — attribution and segmentation — that its existing loyalty platform lacked. [29]

The company attempted to address this structural vulnerability by broadening the product's scope — adding strategic use cases like new store location selection alongside the core marketing automation features. [22] But broadening the product without the capital to build and support those features likely diluted the core value proposition rather than strengthening it. A seven-person team cannot simultaneously deepen integrations, expand the customer base, and build a business intelligence layer.

### Secondary Cause: Structural Data Hostility from Platform Incumbents

ZeroStorefront's value proposition was contingent on aggregating data from third-party delivery platforms. Those platforms — DoorDash, Uber Eats, Grubhub — had a direct financial incentive to withhold the customer identity data that ZeroStorefront needed. Wallace identified this dynamic explicitly: the most valuable asset in the delivery economy is customer information, and the platforms were not sharing it. [4]

This created a ceiling on ZeroStorefront's product quality. If the major delivery platforms declined to share customer data — or shared only partial data — then ZeroStorefront's "unified customer view" was incomplete by definition. A restaurant that processed 60% of its orders through DoorDash and Uber Eats would have a significant gap in its ZeroStorefront data if those platforms withheld customer identity information. The product's core promise — knowing your customers across all channels — was structurally undermined by the platforms that controlled the most important data.

The pandemic-era moves by DoorDash, Uber Eats, and Grubhub to offer free e-commerce tools to restaurants compounded this problem. [10] Even if those tools were, as Wallace argued, designed to deepen lock-in rather than genuinely empower restaurants, they raised the perceived cost of paying for ZeroStorefront's services. A restaurant operator evaluating ZeroStorefront's pitch now had a free alternative for the basic functionality, even if that alternative was strategically inferior.

ZeroStorefront's response — arguing that the free tools were not sincere and that the real value was in the data ZeroStorefront could unlock — was analytically correct but commercially difficult. Convincing a margin-constrained restaurant operator to pay for a product when a free alternative exists requires either a demonstrably superior outcome or a very short sales cycle. With a seven-person team and limited capital for sales and marketing, ZeroStorefront had neither the resources to run a long enterprise sales motion nor the brand recognition to shorten it.

### Tertiary Cause: Severe Capital Constraints Prevented Scale Before Bundling

ZeroStorefront raised between $225K and $450K in total disclosed funding. [28] That figure is strikingly small for a company attempting to build a multi-integration data platform in a market dominated by well-funded incumbents. Thanx, the acquirer, had raised $31.5M by the time of the acquisition. Punchh had raised over $30M before its acquisition by PAR Technology. Olo went public in 2021 at a valuation exceeding $3B.

The failure to raise a meaningful growth round is the most significant undocumented gap in ZeroStorefront's story. The investor list — YC, 500 Global, Kapor Capital, Ulu Ventures, Cathexis, OVO Fund, Google for Startups, and Thanx itself — is well-networked and credible. [30] The fact that none of these investors led a larger follow-on round, and that no new institutional investor entered between August 2020 and the April 2022 acquisition, strongly implies the company could not demonstrate the growth metrics required for a Series A. Whether that was because the market was not yet ready to pay for data sophistication (as Goldstein suggested), because the product had integration limitations that capped its value, or because the sales motion was too slow for the capital available is not documented.

Notably, Thanx was listed as an investor before becoming the acquirer. [30] This relationship likely shaped the acquisition outcome: rather than a competitive M&A process, the deal appears to have been a negotiated outcome between an existing investor and a capital-constrained portfolio company. That dynamic typically produces a lower acquisition price and less leverage for the founders — though the undisclosed terms make this inference impossible to confirm.

### Market Timing: Restaurants Were Not Yet Ready to Be Data Businesses

Thanx CEO Zach Goldstein's comment at the time of acquisition is worth examining carefully: "Data analytics and insights is not something that's currently heavily in demand. We believe in the near future it's going to be a major differentiator." [26] This statement, made by the acquirer at the moment of acquisition, is an implicit acknowledgment that ZeroStorefront's market had not yet materialized at the scale required to sustain an independent company.

Restaurant operators in 2019–2022 were not, as a category, willing to pay for data sophistication. The industry's self-perception — operationally focused, margin-constrained, skeptical of technology overhead — created structural sales friction that ZeroStorefront's small team could not overcome at scale. The product was solving a real problem, but the customer base had not yet internalized that the problem was worth paying to solve. This is not a failure of execution; it is a market timing constraint that no amount of product improvement would have resolved in the near term.

## Key Lessons

- **Building a data aggregation layer on top of platforms with opposing incentives creates a structural ceiling on product quality.** ZeroStorefront's unified customer view was only as complete as the data the delivery platforms chose to share. DoorDash, Uber Eats, and Grubhub had direct financial incentives to withhold customer identity data — the most valuable input to ZeroStorefront's product. Any company building a data layer that depends on the cooperation of incumbents who benefit from opacity faces this same ceiling. The lesson is not that data aggregation is a bad business, but that the defensibility of the aggregation layer depends entirely on whether the data sources have an incentive to participate.

- **When your acquirer is already your investor, the M&A process is not competitive.** Thanx was listed as a ZeroStorefront investor before the acquisition. [30] This relationship likely gave Thanx information advantages and negotiating leverage that an arm's-length acquirer would not have had. For founders raising from strategic investors, ZeroStorefront's outcome illustrates the trade-off: strategic investors bring domain credibility and potential partnership value, but they also gain visibility into your financials, customer base, and runway — information that shapes acquisition negotiations if the company does not achieve independent scale.

- **A product that is more valuable inside a platform than beside one will eventually be acquired at platform terms, not standalone terms.** ZeroStorefront's attribution and segmentation capabilities were genuinely useful, but they were most useful as features inside a loyalty suite that restaurants were already paying for. The company's exit to Thanx confirmed this: Thanx acquired ZeroStorefront to add a capability to its existing product, not to enter a new market. Founders building middleware or aggregation layers should stress-test whether their product can sustain a standalone sales motion or whether it is structurally dependent on a larger platform for distribution.

- **Capital constraints in a market that requires deep integrations are compounding, not linear.** ZeroStorefront's total disclosed funding was between $225K and $450K. [28] In a market where the competitive moat is built through proprietary integrations, a large customer base, and a growing data asset, insufficient capital does not just slow growth — it prevents the company from reaching the scale at which the moat becomes defensible. By the time ZeroStorefront reached seven employees, better-funded competitors had already built the distribution and customer relationships that would have been required to make ZeroStorefront's data layer proprietary rather than replicable.

- **Market readiness is a harder constraint than product quality when the customer must first accept a new identity.** ZeroStorefront's sales motion required restaurant operators to accept that they were in the data business — a self-conception that most operators in 2019–2022 had not yet adopted. Goldstein's post-acquisition comment that data analytics was "not currently heavily in demand" confirms this. [26] ZeroStorefront was not selling a better version of something restaurants already bought; it was selling a category that restaurants had not yet decided they needed. That sales motion requires either a very long runway or a distribution partner — and ZeroStorefront had neither.

## Sources

1. [ZeroStorefront press: Collin Wallace sold food-ordering tech to Grubhub](https://www.zerostorefront.com/press/collin-wallace-sold-food-ordering-tech-to-grubhub/)
2. [Y Combinator: ZeroStorefront company profile](https://www.ycombinator.com/companies/zerostorefront)
3. [QSR Magazine: Thanx acquires marketing and data platform ZeroStorefront](https://www.qsrmagazine.com/news/thanx-acquires-marketing-and-data-platform-zerostorefront/)
4. [Food On Demand: Thanx to acquire marketing automator ZeroStorefront](https://foodondemand.com/04062022/thanx-to-acquire-marketing-automator-zerostorefront/)
5. [Stanford GSB: Collin Wallace faculty profile](https://www.gsb.stanford.edu/faculty-research/faculty/collin-wallace)
6. [Lobby VC: Collin Wallace profile](https://lobby.vc/people/collin-wallace/)
7. [Y Combinator: ZeroStorefront W19 batch listing](https://www.ycombinator.com/companies/11928)
8. [Crunchbase: Eatgeek / ZeroStorefront organization profile](https://www.crunchbase.com/organization/eatgeek)
9. [PitchBook: ZeroStorefront company profile](https://pitchbook.com/profiles/company/234087-22)
10. [Eatgeek press: Collin Wallace sold food-ordering tech to Grubhub (archived)](https://www.eatgeek.com/press/collin-wallace-sold-food-ordering-tech-to-grubhub/)
11. [HBCU VC Podcast: Building Sustainable Startups and Making Exits w/ Collin Wallace](https://creators.spotify.com/pod/profile/hbcuvc/episodes/Building-Sustainable-Startups-and-Making-Exits-w-Collin-Wallace--CEO-of-ZeroStoreFront-formerly-EatGeek-ehcg15)
12. [LinkedIn: Eatgeek company page](https://www.linkedin.com/company/eatgeek)
13. [Crunchbase: Thanx acquires Eatgeek acquisition record](https://www.crunchbase.com/acquisition/thanx-acquires-eatgeek--558c8984)
14. [Restaurant Business Online: Thanx to acquire data company founded by ex-Grubhub staffers](https://www.restaurantbusinessonline.com/technology/thanx-acquire-data-company-founded-ex-grubhub-staffers)
15. [Crunchbase: Collin Wallace person profile](https://www.crunchbase.com/person/collin-wallace)
16. [CBInsights: ZeroStorefront company profile](https://www.cbinsights.com/company/zerostorefront)
17. [Eatgeek: About Us page (archived)](https://eatgeek.com/about-us/)
18. [Eatgeek: Terms of Service (legal entity confirmation)](https://www.eatgeek.com/terms-of-service/)
19. [Restaurant Technology News: Thanx acquires ZeroStorefront](https://restauranttechnologynews.com/2022/04/thanx-acquires-zerostorefront-to-further-enhance-its-restaurant-loyalty-and-guest-engagement-platform-capabilities/)
