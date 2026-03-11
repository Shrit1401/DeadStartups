# ShopWith

| Field | Value |
|------|------|
| Batch | Summer 2018 |
| Status | inactive |
| Industry | None |

---

## Overview

ShopWith was a San Francisco-based mobile commerce startup founded in October 2017 by Aaron Chou, Melody Kim, and Lewis Chung. The company participated in Y Combinator's Summer 2018 batch and pitched itself as "mobile QVC for Gen Z" — a platform where shoppers could browse virtual storefronts alongside their favorite fashion and beauty creators in real time. [1] [2]

ShopWith identified a real behavioral shift — Gen Z's purchasing decisions were being shaped by social video — but built a product form that was structurally dependent on redirecting influencer audiences to a standalone app. That distribution bottleneck proved fatal. The company never raised a follow-on round after YC, and all three founders had moved on to other roles by mid-2019. [3]

PitchBook lists ShopWith as "Out of Business." [3] No acquisition, acqui-hire, or public pivot was recorded. The concept ShopWith pioneered — shoppable social video — was ultimately validated by TikTok Shop, Instagram Shopping, and YouTube Shopping, all of which launched natively on platforms that already owned the audience ShopWith needed to borrow.

## Founding Story

ShopWith was founded in October 2017 by three people whose backgrounds were well-matched to the problem they were trying to solve. [1]

Aaron Chou served as co-founder and CEO. He studied Biochemical Engineering at Drexel University before pivoting into technology, eventually landing a Product Manager role at Facebook and later working at famo.us, a JavaScript framework startup. [4] [5] His time at Facebook gave him direct exposure to how social graphs shape consumer behavior — a foundation for ShopWith's thesis that social video was already driving Gen Z purchasing decisions, just without a native commerce layer.

Melody Kim co-founded the company alongside Chou and is listed in some sources as co-CEO — a title structure that may reflect a co-equal founding partnership rather than a formal dual-CEO arrangement. [6] Kim studied Cognitive Science at the University of California San Diego, a background that would have been directly relevant to designing the user experience of a social shopping product. Her later career as a Product Designer at Betteromics and an instructor at Seasons of Design suggests she led the product and design function at ShopWith. [6]

Lewis Chung rounded out the founding team as the technical co-founder. He holds a B.S. in Computer Science from UC San Diego and worked as a Software Engineer at both Coursera and Amazon Web Services before joining ShopWith. [7] [8] His employment record shows his ShopWith tenure beginning in April 2018 — roughly six months after the company's founding date — suggesting the company may have operated in a pre-product, exploratory phase through late 2017 and early 2018 before Chung joined formally around the time of the YC application. [7]

How the three founders met is not publicly documented. The UC San Diego connection between Kim and Chung is a plausible origin point, though this is an inference from overlapping educational backgrounds, not a confirmed fact.

The founding insight was straightforward: Gen Z's buying behavior was already being shaped by YouTube hauls, Instagram try-ons, and Snapchat influencer content, but none of those platforms had a native way to convert that influence into a transaction. [9] QVC had proven for decades that people would buy products while watching a trusted personality present them. ShopWith's bet was that the same dynamic could be rebuilt for mobile, with influencers replacing cable hosts and Gen Z replacing the QVC demographic. The team applied to Y Combinator's Summer 2018 batch and was accepted — a signal that the thesis resonated with YC's partners as well.

No major pivot in product direction has been documented. The company appears to have pursued its original concept from founding through shutdown without a recorded strategic change.

## Timeline

- **October 2017** — ShopWith founded by Aaron Chou, Melody Kim, and Lewis Chung in San Francisco. [[1]](https://www.crunchbase.com/organization/shopwith-san-francisco-california)
- **April 2018** — Lewis Chung formally joins ShopWith as co-founder, per employment records. [[7]](https://contactout.com/Lewis-Chung-81158482)
- **Summer 2018** — ShopWith participates in Y Combinator's S18 batch. [[2]](https://techcrunch.com/2018/08/22/the-top-10-startups-from-y-combinators-demo-day-s18-day-2/)
- **August 4, 2018** — Seed round closes with Y Combinator as sole listed investor. [[10]](https://www.crunchbase.com/organization/shopwith-san-francisco-california)
- **August 21, 2018** — ShopWith presents at YC S18 Demo Day 2; platform described as allowing shoppers to browse virtual storefronts alongside creators. [[11]](https://techcrunch.com/2018/08/21/all-59-startups-that-launched-today-at-y-combinators-s18-demo-day-2/)
- **August 22, 2018** — TechCrunch names ShopWith one of the top 10 startups from YC S18 Demo Day 2; the $10,000-in-five-hours influencer metric is publicly disclosed. [[2]](https://techcrunch.com/2018/08/22/the-top-10-startups-from-y-combinators-demo-day-s18-day-2/)
- **August 22, 2018** — Hacker News commenters publicly flag app-install friction and platform encroachment as existential risks to ShopWith's model. [[12]](https://news.ycombinator.com/item?id=17817324)
- **March 2019** — Melody Kim begins a role as Instructor at Seasons of Design, suggesting departure from ShopWith around this period. [[6]](https://www.crunchbase.com/person/melody-kim-shopwith)
- **April 2019** — Lewis Chung's tenure at ShopWith ends; approximate shutdown date for the company. [[7]](https://contactout.com/Lewis-Chung-81158482)
- **July 2019** — Lewis Chung joins Persona as a Software Engineer, confirming post-ShopWith transition. [[7]](https://contactout.com/Lewis-Chung-81158482)
- **October 2020** — Melody Kim joins Betteromics as Product Designer, confirming full post-ShopWith transition. [[6]](https://www.crunchbase.com/person/melody-kim-shopwith)

## What They Built

ShopWith built a mobile platform that attempted to merge the social dynamics of influencer video content with the transactional mechanics of e-commerce. The core concept was a virtual storefront: an influencer — typically a fashion or beauty creator with an existing YouTube or Instagram following — would curate a selection of products and present them to followers in a browsable, shoppable format. [11]

The "shopping alongside" framing was central to the pitch. Rather than a static product page, ShopWith positioned the experience as co-browsing: a shopper would enter a creator's virtual aisle and move through it in a way that felt social rather than transactional. The QVC analogy was apt — QVC's success was never purely about the products; it was about the parasocial relationship between host and viewer that made purchasing feel like a shared experience rather than a solitary decision.

The platform had two distinct user sides. On the supply side, influencers built virtual storefronts — curated product selections that reflected their personal brand and aesthetic. The existence of a dedicated influencer-facing subdomain at `influencers.shopwith.co` suggests the team built separate onboarding infrastructure for this side of the marketplace, indicating they understood that influencer acquisition was the critical bottleneck. [13] On the demand side, Gen Z shoppers would browse those storefronts, presumably discovering products through influencer recommendations and completing purchases within or through the app.

What made ShopWith different from a standard affiliate link setup — where an influencer posts a link in a YouTube description or Instagram bio — was the attempt to create a persistent, immersive shopping environment rather than a one-click redirect to a retailer's website. The goal was to capture the browsing and discovery phase of the purchase journey, not just the final click.

The technical architecture is not publicly documented. It is unknown whether ShopWith used live video, asynchronous video, or a purely product-grid format. Given the "QVC" framing, live or near-live video was likely part of the vision, but no product screenshots, app store listings, or archived product pages have been recovered to confirm this. Similarly, the revenue model — whether ShopWith took a commission on sales, charged influencers a platform fee, or operated on an affiliate basis with retailers — was never publicly disclosed.

The product's evolution over time is also undocumented. With a three-person team and approximately 18 months of runway, the company had limited capacity to build, iterate, and simultaneously manage influencer partnerships. Whether the product reached a publicly available state on iOS or Android is unknown — no App Store or Google Play listings have been confirmed.

What ShopWith was attempting to build has since been validated by the market. Instagram Shopping, launched in 2018 and expanded through 2019–2020, allows creators to tag products directly in posts and stories. TikTok Shop, launched in the U.S. in 2023, is the closest functional analog to ShopWith's vision — a native, creator-driven, shoppable video experience. The difference is that TikTok already owned the audience.

## Market Position

### Target Customers

ShopWith targeted two distinct customer groups simultaneously, which is the defining challenge of any two-sided marketplace.

On the consumer side, the target was Gen Z shoppers — broadly, people born between the mid-1990s and early 2010s — whose purchasing behavior was already being shaped by social video content. [9] This cohort was spending significant time on YouTube, Instagram, and Snapchat watching creators review, try on, and recommend products. The insight was that this influence was real and measurable, but the path from "I want that" to "I bought that" was fragmented — it required leaving the platform, finding the product, and navigating a retailer's website.

On the supply side, the target was fashion and beauty influencers — creators with established audiences on YouTube and Instagram who were already driving purchasing decisions but monetizing primarily through brand deals and sponsored posts rather than direct commerce. ShopWith offered them a new revenue stream: a commission or platform-enabled income tied directly to sales rather than impressions.

### Market Size

The social commerce market in 2018 was nascent but directionally large. eMarketer estimated U.S. social commerce sales at approximately $19.4 billion in 2019, growing rapidly. [14] The influencer marketing market was estimated at $4.6 billion globally in 2018 and growing at double-digit rates. ShopWith was positioning itself at the intersection of both trends — a reasonable market-sizing argument for Demo Day purposes, though the addressable market for a standalone app within that broader category was considerably smaller.

### Competition

ShopWith's competitive position was structurally weak along the dimension that mattered most: distribution.

The company was not competing primarily against other social commerce startups. Its real competition was the platforms that already owned the influencer-audience relationship: YouTube, Instagram, and Snapchat. In 2018, none of these platforms had fully native shopping features, which created the window ShopWith was trying to exploit. But the window was narrow and closing.

Instagram had already launched shoppable posts in 2017 and was expanding the feature through 2018. YouTube was experimenting with merchandise shelves and product links. The structural question was not whether these platforms would add commerce features — it was how quickly. ShopWith's entire value proposition rested on a gap that the platforms had both the incentive and the engineering capacity to close.

On the startup side, ShopWith competed with companies like LikeToKnowIt (now LTK), which had built a large affiliate commerce business on top of Instagram by 2018, and Poshmark, which had established a social commerce model in resale. Neither was a direct competitor in the live/interactive shopping format, but both demonstrated that social commerce required either deep platform integration or a standalone social graph — neither of which ShopWith had.

The competitive axis that mattered most was distribution reach versus product depth. ShopWith had product depth — a purpose-built shopping experience — but near-zero distribution reach. Instagram had massive distribution reach and was rapidly adding product depth. That asymmetry was not a gap ShopWith could close with better execution; it was a structural feature of the market.

The Hacker News discussion following ShopWith's Demo Day appearance captured this dynamic precisely. Commenters noted on August 22, 2018 — the same day as the TechCrunch feature — that requiring influencers to redirect audiences to a separate app would create "extra friction steps that limit engagement and incur huge drop-offs," and that as YouTube and other platforms added built-in commerce features, "the days of ShopWith would be numbered." [12] These were not contrarian takes; they were the obvious structural risks, and they proved accurate within months.

## Business Model

ShopWith never publicly disclosed its revenue model. This absence is itself a signal — companies with strong unit economics typically share them, especially at Demo Day, where traction metrics are the primary currency.

The most likely revenue model, inferred from the product description and industry classification, was a commission on sales generated through the platform — a take rate applied to gross merchandise volume (GMV) flowing through influencer storefronts. This is the standard model for social commerce intermediaries. An alternative or complementary model would have been a subscription or listing fee charged to influencers for access to the platform's tools and storefront infrastructure.

The single disclosed metric — one beauty influencer generating $10,000 in five hours — implies a GMV-based model where ShopWith would capture a percentage of that transaction volume. [2] If ShopWith took a 10–15% commission (a reasonable range for social commerce intermediaries at the time), that single session would have generated $1,000–$1,500 in revenue. Compelling as a proof of concept; insufficient as a business at the scale ShopWith would have needed to sustain operations.

With a team of three and San Francisco-based operations, monthly burn was likely in the range of $30,000–$60,000 — a rough inference based on typical YC-era burn rates for a three-person technical team in San Francisco. The standard YC seed check at the time was $120,000 (later raised to $150,000 and then $500,000 in subsequent years). At that burn rate, the YC funding alone would have provided two to four months of runway, making external fundraising an immediate post-Demo Day priority. The failure to raise a follow-on round was therefore not a slow decline — it was a near-immediate constraint. All figures here are inferences, not disclosed data.

## Traction

ShopWith's publicly available traction data consists of a single metric: one beauty influencer generated $10,000 in sales within five hours on the platform, disclosed at YC Demo Day in August 2018. [2]

This figure was compelling enough to earn ShopWith a spot on TechCrunch's top 10 startups from YC S18 Demo Day 2. [2] TechCrunch noted that the "QVC for GenZ" concept "has a nice ring to it" and called it "a recipe for making cash registers hum." The press reception was positive.

Beyond this single data point, no user counts, total GMV figures, influencer counts, retention rates, or revenue figures are publicly available. It is unknown whether the $10,000 session was a one-time event or representative of broader platform activity. It is also unknown how many influencers were active on the platform at the time of Demo Day, or whether the platform had been publicly launched to consumers.

The absence of any follow-on traction disclosure — in press coverage, investor announcements, or founder communications — is consistent with a company that did not achieve the metrics required to raise a Series A. Companies that hit meaningful traction milestones after Demo Day typically announce them; ShopWith's public record goes silent after August 2018.

## Post-Mortem

ShopWith shut down approximately eight months after its YC Demo Day, with all three founders transitioning to individual contributor roles at other companies by mid-2019. No founder post-mortem, blog post, or public statement explaining the shutdown exists. The failure can be attributed to three compounding causes, ordered by structural severity.

### Primary Cause: The App-Install Bottleneck Was an Unsolvable Distribution Problem

ShopWith's core distribution mechanism required influencers to redirect their existing audiences — built on YouTube, Instagram, or Snapchat — to install a separate mobile application. This created a multi-step friction chain: an influencer posts about ShopWith, a follower sees the post, the follower navigates to the App Store or Google Play, downloads the app, creates an account, and then browses the influencer's storefront. Each step in that chain represents drop-off.

This was not a solvable product problem. It was a structural feature of the model. The influencer's incentive to drive audiences off-platform was weak — their existing platforms already rewarded them with reach, engagement, and brand deal income. The audience's incentive to install a new app was weaker still, particularly when the influencer's content was already available natively on the platform where the follower already spent time.

Hacker News commenters identified this risk publicly on the day of ShopWith's Demo Day coverage, noting that the extra friction steps would "limit engagement and incur huge drop-offs." [12] The team's response — building a dedicated influencer onboarding subdomain at `influencers.shopwith.co` — addressed the supply-side onboarding problem but did not address the fundamental demand-side friction. [13]

The single disclosed traction metric ($10,000 in five hours from one influencer) suggests the model could work when an influencer with a highly engaged, motivated audience actively promoted the platform. But replicating that result at scale — across dozens or hundreds of influencers, each driving their own audiences through the install funnel — would have required either a viral product loop (which a shopping app is unlikely to generate) or a paid acquisition budget that a three-person, YC-seed-funded company did not have.

### Secondary Cause: Platform Encroachment Eliminated the Product's Reason to Exist

ShopWith's value proposition was predicated on a gap: social platforms had audiences and influencer relationships, but no native commerce layer. In 2017–2018, that gap was real. It was also temporary.

Instagram launched shoppable posts in 2017 and expanded the feature aggressively through 2018 and 2019, eventually adding Instagram Checkout (allowing purchases without leaving the app) in 2019. YouTube launched merchandise shelves for creators in 2018. Pinterest introduced shoppable pins. Each of these moves reduced the gap that ShopWith was trying to fill, and each was executed by a platform that already owned the distribution ShopWith needed to borrow.

A Hacker News commenter predicted this outcome on August 22, 2018 — the same day ShopWith received its best press coverage — noting that as YouTube and other platforms added built-in stores, "the days of ShopWith would be numbered." [12] The prediction proved accurate within roughly 12 months.

This is a category-level structural risk, not a company-level execution failure. Any standalone social commerce app built on top of influencer audiences in 2017–2018 faced the same threat. The platforms had the incentive (commerce revenue), the engineering capacity, and — critically — the existing user base. ShopWith had none of those advantages. The only viable defense would have been to move faster than the platforms and establish a network effect strong enough to survive their entry. With three employees and YC seed funding, that was not achievable.

### Tertiary Cause: The Two-Sided Marketplace Cold-Start Problem Was Compounded by Limited Resources

ShopWith was a two-sided marketplace: it needed influencers to build storefronts and shoppers to browse them, and neither side had a reason to show up without the other. This is the classic cold-start problem, and it is solvable — but solving it typically requires either a strong existing network on one side (which ShopWith did not have) or significant capital to subsidize early supply or demand (which ShopWith also did not have).

With three employees, the team could not simultaneously build product, recruit influencers, and acquire shoppers at the pace required to reach critical mass before runway ran out. The $10,000-in-five-hours metric suggests the team had signed at least one high-performing influencer by Demo Day, but one influencer does not constitute a marketplace. Scaling from one to many would have required either a viral mechanism (unlikely for a shopping app) or a sales and partnerships function that a three-person team could not staff.

The failure to raise a follow-on round after Demo Day — despite positive press coverage and a compelling traction anecdote — suggests that investors assessed these structural risks and concluded the company could not overcome them. The absence of any disclosed term sheets or investor interest post-Demo Day is consistent with this interpretation.

### The Outcome the Market Validated

The concept ShopWith built was correct. TikTok Shop launched in the U.S. in September 2023 and generated an estimated $20 billion in global GMV in 2023. Instagram Shopping and YouTube Shopping are now standard features of both platforms. The "mobile QVC for Gen Z" thesis was validated — but the validation came from platforms that already owned the audience, not from a standalone app that needed to borrow it. ShopWith was not wrong about the opportunity; it was wrong about the product form required to capture it.

## Key Lessons

- **A standalone app dependent on cross-platform influencer traffic is a distribution model that incumbents can neutralize without building a competing product.** ShopWith's model required influencers to actively redirect audiences off YouTube and Instagram — platforms those influencers depended on for their livelihoods — to install a separate app. The influencer's rational incentive was to stay on the platform that rewarded them with reach and brand deals. ShopWith could not change that incentive without offering influencers something the platforms could not, and the platforms moved to close the commerce gap before ShopWith could establish that advantage.

- **When the core product is a feature that a platform incumbent can add natively, the startup's window is measured in months, not years.** ShopWith launched in August 2018 with a concept that Instagram had already begun implementing (shoppable posts, 2017) and would expand aggressively through 2019. The company had approximately 8 months of post-Demo Day runway. That was not enough time to build a defensible network effect before the platforms absorbed the feature. Any social commerce startup in 2017–2018 needed either a platform partnership or a distribution moat that did not depend on the platforms' goodwill — ShopWith had neither.

- **A single compelling traction metric is not a substitute for a repeatable growth mechanism, and investors know the difference.** ShopWith's $10,000-in-five-hours result was strong enough to earn a TechCrunch top-10 ranking at Demo Day, but it represented one influencer, one session, and one data point. The company disclosed no user counts, no GMV totals, and no evidence that the result was replicable across other influencers or sessions. Post-Demo Day fundraising requires a pattern, not an anecdote — and the absence of a follow-on round suggests investors saw the single metric for what it was.

- **The "QVC for Gen Z" thesis was validated by the market, but the validation rewarded platforms, not intermediaries.** TikTok Shop, Instagram Shopping, and YouTube Shopping collectively represent the ShopWith vision at scale. The difference is that each of these products was built by a company that already owned the social graph, the creator relationships, and the consumer attention. ShopWith correctly identified the opportunity but chose a product form — a standalone app — that was maximally exposed to displacement by the very platforms it depended on for supply and demand.

## Sources

1. [Crunchbase — ShopWith Organization Profile](https://www.crunchbase.com/organization/shopwith-san-francisco-california)
2. [TechCrunch — "The Top 10 Startups from Y Combinator's Demo Day S18 Day 2" (August 22, 2018)](https://techcrunch.com/2018/08/22/the-top-10-startups-from-y-combinators-demo-day-s18-day-2/)
3. [PitchBook — ShopWith Company Profile](https://pitchbook.com/profiles/company/232141-87)
4. [Crunchbase — Aaron Chou Person Profile](https://www.crunchbase.com/person/aaron-chou-shopwith)
5. [RocketReach — Aaron Chou Profile](https://rocketreach.co/aaron-chou-email_1472005)
6. [Crunchbase — Melody Kim Person Profile](https://www.crunchbase.com/person/melody-kim-shopwith)
7. [ContactOut — Lewis Chung Profile](https://contactout.com/Lewis-Chung-81158482)
8. [Crunchbase — Lewis Chung Person Profile](https://www.crunchbase.com/person/lewis-chung-shopwith)
9. [TechCrunch — "All 59 Startups That Launched Today at Y Combinator's S18 Demo Day 2" (August 21, 2018)](https://techcrunch.com/2018/08/21/all-59-startups-that-launched-today-at-y-combinators-s18-demo-day-2/)
10. [Y Combinator — ShopWith Company Directory](https://www.ycombinator.com/companies/shopwith)
11. [GitHub — Lewis Chung Profile (@lewisf)](https://github.com/lewisf)
12. [Hacker News — YC S18 Demo Day 2 Discussion (August 22, 2018)](https://news.ycombinator.com/item?id=17817324)
13. [Aaron Chou — Medium Profile](https://medium.com/@agchou)
