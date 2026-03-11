# Quickcard

| Field | Value |
|------|------|
| Batch | Winter 2020 |
| Status | inactive |
| Industry | None |

---

## Overview

Quickcard was a B2B sales enablement startup founded in 2020 by Mathew Pregasen and Rikhav Shah as part of Y Combinator's Winter 2020 batch. Operating under at least three names — Parsegon, Battlecard, and finally Quickcard — the company built a tool that let sales representatives create personalized, tracked sales collateral: documents, decks, and one-pagers that adapted to specific recipients and reported back engagement data like opens and clicks. The company raised a seed round in March 2020 from Y Combinator, Dragon Capital, Dorm Room Fund, and FCVC, and remained a three-person team throughout its life.[1]

Quickcard failed because its core product was a narrow feature — tracked, personalized document sharing — that well-capitalized incumbents like Seismic and Showpad already offered, and that adjacent platforms like Salesforce and HubSpot were absorbing as table-stakes functionality. The team's serial pivoting across four distinct product directions in under two years, combined with a self-described difficulty distinguishing genuine customer demand from polite interest, prevented them from building the distribution or depth needed to compete.

No acquisition, acqui-hire, or formal shutdown announcement was ever published. By late 2022, both founders had moved on: Pregasen to content marketing ventures, Shah to continuing work under the Battlecard brand independently. Tracxn confirmed the company as "not active anymore" as of November 2024.[2]

## Founding Story

Mathew Pregasen and Rikhav Shah met as high school debate competitors representing rival schools in Orlando, Florida. The two became friends while collaborating on a math project and, according to a 2020 interview, decided early on that they wanted to co-found a company together.[3] Pregasen went on to study at Columbia University, graduating in 2018.[4] Shah attended the University of California, Berkeley.[5] Pregasen took the CEO role; Shah became CTO.

The company was originally incorporated as Parsegon and was based in New York when it entered Y Combinator's Winter 2020 batch in January of that year.[6] The team was planning to relocate to San Francisco specifically to access tech talent — a signal that even at founding, recruiting was already a concern.[7]

The founding approach, by Pregasen's own description, was not thesis-first. "Building software first then searching for a market" was how he characterized it in a July 2020 interview — a candid admission that the company was exploring rather than executing against a validated insight.[8] This philosophy produced rapid iteration but also instability: the team cycled through education, quantitative engineering recruiting, and sales playbook documentation before landing on sales collateral.

The pivot to sales tooling came during the YC batch itself. While talking to sales teams, the founders identified documentation quality as a persistent, underserved pain point. As Pregasen put it: "There's a lot of cool fancy tech coming out to help sales teams, but if your documentation is bad, it's hard to take advantage of those tools correctly."[9] That insight led to Battlecard — a sales playbook documentation tool — which became the company's identity through mid-2020.

Quickcard began as a single feature inside Battlecard: "a new feature called Quickcard that allows you to speedily build follow-up material after a sales call."[10] By September 2020, the team had decided to spin Quickcard out as the primary product, effectively abandoning the broader Battlecard playbook vision in favor of the narrower collateral use case. The company's YC listing was updated to reflect this, with the entity listed as "Battlecard (known for Quickcard)" on Y Combinator's Work at a Startup platform.[11]

The team remained at three employees throughout — Pregasen, Shah, and one undisclosed third member — never scaling headcount despite the product's expansion.

## Timeline

- **January 2020** — Quickcard (then Parsegon) enters Y Combinator Winter 2020 batch; team is based in New York with plans to relocate to San Francisco.[[1]](https://www.ycombinator.com/companies/quickcard)

- **March 22, 2020** — Quickcard raises its seed round with participation from Y Combinator, Dragon Capital, FCVC, and Dorm Room Fund. Round size is never publicly disclosed.[[12]](https://www.bouncewatch.com/explore/startup/quickcard)

- **July 6, 2020** — Techsandthecity.blog publishes an interview with Pregasen about Battlecard, describing Quickcard as a new feature within Battlecard for building post-sales-call follow-up material. The team is still searching for its core product identity.[[7]](https://techsandthecity.blog/battlecard/)

- **September 2020** — Quickcard pivots from being a feature of Battlecard to a standalone product focused on personalized, tracked sales collateral. This is approximately the fourth distinct product direction in the company's history.[[13]](https://www.workatastartup.com/jobs/42910)

- **2021** — Quickcard launches on Product Hunt, describing the product as enabling personalized presentations with embedded demos, calendar widgets, tooltips, and videos. An internal launch on YC's Bookface platform generates 100+ upvotes and "tons of sign-ups."[[14]](https://www.workatastartup.com/jobs/42910)

- **2021** — No follow-on funding round is raised. The company remains at three employees with no public revenue milestones disclosed.[[1]](https://www.ycombinator.com/companies/quickcard)

- **2022 (inferred)** — Wind-down period begins. Pregasen transitions to content marketing work (Letterbrace, Letterspade, StartupOf newsletter). Shah continues work under Battlecard.com. No formal shutdown announcement is made.[[15]](https://www.command.ai/blog/authors/mathew-pregasen/)

- **November 27, 2024** — Tracxn records Quickcard as "not active anymore," confirming the company is defunct.[[2]](https://tracxn.com/d/companies/quickcard/__6KWsZdj5evsiJlDIQTsoBt3aIsVegNIqReCgzzg1VLU)

## What They Built

Quickcard's final product was a sales collateral platform that let sales representatives create personalized documents for specific prospects, then track how those prospects engaged with the material after it was sent.[16]

The core workflow was straightforward. A sales rep would build a document — a deck, one-pager, or demo summary — inside Quickcard, then configure it for a specific recipient. The personalization layer meant the document could surface content relevant to that prospect's industry, role, or stage in the buying process, rather than sending a generic PDF. Once sent, the rep received engagement data: whether the document was opened, which sections received the most attention, and whether links or embedded content were clicked.[17]

The product's value proposition had two distinct audiences. For the sales rep, it reduced the time spent assembling follow-up materials after a call and gave them signal on prospect interest — a proxy for deal temperature. For the prospect, it was meant to deliver a "premium viewing experience" rather than a static attachment, with embedded demos, calendar widgets, tooltips, and videos all accessible within the document itself.[14]

The company described the product as "tailored sales collateral to help get internal buy-in" — acknowledging that the real decision-making often happens after the sales call, when the prospect shares the document internally with colleagues or executives who were not in the original meeting.[11] This was a genuine insight: the document becomes a sales rep's proxy inside the buyer's organization.

The technical stack was TypeScript, React, NodeJS, and Laravel — a conventional modern web stack with no proprietary infrastructure that would have created a technical moat.[18]

The product evolved from its origins as a Battlecard feature. The earlier Battlecard product was focused on sales playbook documentation — structured repositories of competitive intelligence, objection handling, and messaging guidance for sales teams. Quickcard extracted the "output" layer of that workflow: the customer-facing artifact that a rep produces after consulting the playbook. This was a logical narrowing, but it also meant abandoning the broader, stickier playbook use case in favor of a more transactional, per-deal workflow.

What differentiated Quickcard from a standard PDF or PowerPoint was the combination of personalization, interactivity, and tracking in a single tool. At the time of its 2021 Product Hunt launch, this combination was not widely available in a lightweight, standalone format. But the differentiation was thin: each individual component — document tracking, personalization, embedded media — was already available in adjacent tools, and the question was whether bundling them in one interface was sufficient to drive adoption and retention.

## Market Position

### Target Customers

Quickcard targeted B2B sales teams, specifically sales representatives who needed to produce and send follow-up materials after discovery or demo calls. The "internal buy-in" framing suggests the team was focused on complex, multi-stakeholder sales cycles — deals where the initial contact is not the final decision-maker and where the document circulates internally before a purchase decision is made.[11] This profile maps most naturally to mid-market and enterprise software sales, though no public statements from the company specified a target segment by company size or industry.

The pandemic context is relevant here. Pregasen noted in July 2020 that COVID-19 created "an interesting disparity in demand" — some companies accelerated technology adoption for remote selling, while others froze budgets entirely.[19] For a three-person startup without an established sales motion, navigating that bifurcated market was a structural disadvantage: the companies most willing to adopt new tools were often the least able to pay, and the companies with budget were the hardest to reach without enterprise sales infrastructure.

### Market Size

The sales enablement software market was large and growing during Quickcard's operating period. Seismic, one of the category's leading platforms, raised a $100 million Series E in 2019 at a $1 billion valuation, and Showpad raised $70 million in 2019 as well — both signals of significant investor conviction in the category.[20] The broader market for sales tools, including CRM, engagement, and content platforms, was a multi-billion-dollar category by 2020. Quickcard was addressing a real and funded market — the problem was not market size but market structure.

### Competition

Quickcard's competitive position was structurally weak along the dimensions that mattered most: distribution reach and content depth.

The most direct competitors — Seismic, Showpad, and Bigtincan — had raised hundreds of millions of dollars collectively and had established enterprise sales teams, deep CRM integrations, and content management systems that went far beyond document personalization.[20] These platforms competed on content governance, compliance, and analytics at scale — features that required years of enterprise customer feedback to build correctly. Quickcard's lightweight, rep-centric approach was faster to adopt but could not match the organizational depth these incumbents offered to procurement-driven buyers.

More dangerous than the direct competitors were the adjacent platforms absorbing document tracking and personalization as features. Salesforce's content tools, HubSpot's document tracking, and presentation platforms like Pitch and Notion were all expanding into the same workflow. For a prospect already using one of these platforms, the switching cost of adopting Quickcard was real, while the marginal benefit over a native feature was unclear.

The competitive axis that mattered most was distribution reach versus product depth. Quickcard had neither: it lacked the enterprise distribution of Seismic and Showpad, and it lacked the platform integration depth of CRM-native tools. It occupied a middle ground — more capable than a basic document link, less comprehensive than an enterprise enablement suite — that is historically difficult to defend. Buyers in that middle ground either graduate to full platforms or revert to simpler tools; they rarely stay with a point solution.

The category was also not winner-take-all in a way that would have rewarded a fast-moving insurgent. Sales enablement is fragmented by company size, industry, and sales motion, which means incumbents can coexist — but it also means there is no single distribution chokepoint that a startup could seize to force adoption.

## Business Model

Quickcard's revenue model was never publicly disclosed. Based on the product category and the Work at a Startup job listing, the most likely model was a SaaS subscription — either per-seat pricing for sales reps or a team-level subscription — consistent with how direct competitors like Seismic and Showpad priced their products. No pricing page, revenue figures, or MRR data were ever published, and the company made no public statements about commercial milestones. The absence of any revenue disclosure is itself a signal: companies that achieve meaningful ARR typically reference it in hiring materials or investor updates, and Quickcard did neither.

The only disclosed funding was a single seed round closed March 22, 2020, with four institutional investors: Y Combinator, Dragon Capital, FCVC, and Dorm Room Fund.[12][13] The round size was never disclosed. As an inference: YC standard deals at the time were $125,000 for 7% equity; Dorm Room Fund typically invests $20,000; Dragon Capital and FCVC are early-stage funds whose check sizes at seed stage typically range from $100,000 to $500,000. A reasonable inference is that total capital raised was between $300,000 and $800,000, though this is an estimate, not a confirmed figure.

At three employees and a San Francisco cost base, a monthly burn rate of $40,000–$60,000 would be consistent with market rates for a small technical team in 2020–2021. At that burn, the inferred capital would have provided 6–18 months of runway — consistent with the observed timeline of a 2020 seed round and an inferred 2022 wind-down. No follow-on round was ever raised,[21] which is the clearest available signal that growth metrics did not meet investor thresholds for a Series A.

## Traction

The strongest documented traction signal came from within the YC community. After launching Quickcard on Bookface — Y Combinator's internal platform for portfolio companies — the product received over 100 upvotes and generated "tons of sign-ups and feature requests."[14]

This is a meaningful but bounded data point. The YC community is a self-selected audience of founders who are themselves building sales motions and who have a strong incentive to support fellow portfolio companies. Sign-ups from this cohort reflect genuine interest in the problem space, but they do not validate commercial demand from the broader market of sales teams at non-YC companies. The engagement metrics from Bookface were never translated into disclosed paying customer counts or revenue figures.

The 2021 Product Hunt launch extended the product's visibility beyond the YC network, but no vote count, ranking, or conversion data from that launch was ever published. No customer testimonials, case studies, or named enterprise customers appear in any public record associated with Quickcard. The company's hiring materials referenced the Bookface traction as the primary evidence of product-market fit — a framing that suggests the team was still in early validation mode well into 2021.

## Post-Mortem

### The Core Product Was a Feature, Not a Platform

The most structurally significant failure reason was that Quickcard's final product — tracked, personalized document sharing — was a feature that incumbents could and did absorb, not a platform with compounding defensibility.

Document tracking had been available in tools like Yesware and DocSend since the early 2010s. Personalization layers were being added to CRM platforms throughout 2019–2021. By the time Quickcard launched its standalone product in late 2020, the specific combination it offered — personalized collateral plus engagement analytics — was already available as a native feature in HubSpot's Sales Hub and as a third-party integration in Salesforce's AppExchange ecosystem. A sales rep at a company already paying for HubSpot had no structural reason to adopt a separate point solution for the same workflow.

Quickcard attempted to differentiate on the viewing experience — embedded demos, calendar widgets, tooltips, videos — but this was a UX advantage, not a data or network advantage. UX advantages erode as incumbents copy features; data and network advantages compound. The company had no proprietary data asset (unlike Seismic, which built content performance benchmarks across thousands of enterprise customers) and no network effect (unlike a CRM, where value increases with the number of users on the same platform). The product was replicable by any well-resourced competitor in a single sprint.

### Serial Pivoting Consumed Runway Without Building Conviction

Quickcard cycled through at least four distinct product directions — education, quantitative engineering recruiting, sales playbook documentation (Battlecard), and personalized sales collateral (Quickcard) — in under two years.[22] Each pivot reset the customer discovery process, the product roadmap, and the go-to-market motion.

The pivot from Battlecard to Quickcard is particularly instructive. As of July 2020, the team was publicly committed to Battlecard as the primary product, describing Quickcard as a supporting feature. By September 2020 — roughly eight weeks later — they had inverted the priority, making Quickcard the product and Battlecard the context. No public explanation was given for this reversal. The most plausible inference is that the Quickcard feature was generating more user engagement than the Battlecard playbook tool, and the team followed the signal. But following engagement signals without validating willingness to pay is a common trap: users who find a feature useful are not the same population as customers who will pay for it.

The pivot also meant abandoning the playbook use case, which had stronger defensibility characteristics. A sales playbook tool accumulates institutional knowledge over time — competitive intelligence, objection handling, messaging — creating switching costs that a document-sharing tool does not. By choosing the lighter, more transactional use case, the team may have optimized for faster adoption at the cost of long-term retention.

### Difficulty Parsing Genuine Demand from Polite Interest

Pregasen identified this challenge explicitly in July 2020: "It's sometimes really difficult to gauge from a customer, is this something that they actually find helpful or are they just being nice?"[23] He added that in the sales industry specifically, "people often slowly reject you until you die from a thousand cuts."[24]

This observation is structurally acute for a company selling to salespeople. Sales professionals are trained to be agreeable, to manage relationships, and to avoid direct rejection — the same skills that make them effective at their jobs make them unreliable as customer discovery subjects. A sales rep who says "this is really interesting, send me more information" is not expressing purchase intent; they are executing a social script. Quickcard's team, by their own account, struggled to distinguish these responses from genuine demand signals.

The consequence was that the team may have continued building features and pivoting based on feedback that reflected social politeness rather than commercial need. The 100+ Bookface upvotes and "tons of sign-ups" from the YC community are consistent with this pattern: high engagement from a warm, supportive audience that did not translate into disclosed paying customers.

### A Three-Person Team in a Capital-Intensive Category

Quickcard competed in a category where the leading players — Seismic, Showpad, Bigtincan — had raised hundreds of millions of dollars and had dedicated enterprise sales teams, customer success organizations, and deep integration partnerships with Salesforce and Microsoft.[20] Winning enterprise sales deals in this category requires not just a good product but a credible vendor: security reviews, compliance certifications, SLA commitments, and dedicated support — none of which a three-person team can credibly provide.

Pregasen acknowledged the recruiting challenge directly: "I never understood why everyone said recruiting sucks until I had to do it myself."[25] The team remained at three employees throughout the company's life, which meant the product, sales, and customer success functions were all being handled by the same small group. In a category where enterprise buyers expect dedicated account management and ongoing enablement, this was a structural constraint that no amount of product quality could overcome.

### The Pandemic Demand Bifurcation

The COVID-19 pandemic created a split market that was particularly difficult for a seed-stage startup to navigate. Some companies accelerated technology adoption for remote selling — a tailwind for Quickcard's use case. Others froze discretionary software budgets entirely.[19] The companies most willing to experiment with new tools were often early-stage startups with limited budgets; the companies with the budget and the sales team size to make Quickcard's analytics meaningful were the ones most likely to be in budget freeze mode.

This bifurcation was not unique to Quickcard — it affected the entire sales tech category in 2020. But larger, established vendors could absorb the demand uncertainty with existing customer bases and longer sales cycles. A seed-stage company with inferred runway of 6–18 months had no such buffer.

## Key Lessons

- **Selling to salespeople requires unusually rigorous demand validation.** Quickcard's target customers — sales professionals — are trained to be agreeable and to avoid direct rejection. Pregasen explicitly named this as the company's hardest challenge: distinguishing genuine purchase intent from polite interest. Any startup selling to sales teams should build validation processes that require behavioral commitment (paid pilots, signed LOIs, reference calls) rather than relying on verbal enthusiasm, because the population most likely to give false-positive feedback is the one being sold to.

- **Spinning a feature out as a standalone product requires evidence that the feature is the product, not just the most engaging part of a broader tool.** Quickcard extracted the document-sharing feature from Battlecard because it generated more engagement — but engagement in a free or early-access context does not validate standalone willingness to pay. The Battlecard playbook product had stronger retention characteristics (institutional knowledge accumulation, switching costs) than the Quickcard collateral tool. By choosing the lighter use case, the team may have optimized for initial adoption at the cost of the defensibility that would have justified a follow-on round.

- **A "build software first, then find a market" approach can work, but it requires a hard stop on pivoting once a viable thesis is identified.** Pregasen described the founding philosophy as building first and searching for a market second — a pattern that produced four pivots in under two years. The pivots were individually rational responses to new information, but collectively they consumed the runway that would have been needed to execute deeply on any single thesis. Quickcard's story suggests that the discipline to stop pivoting is as important as the willingness to start.

- **Point solutions in categories with well-capitalized incumbents need a distribution wedge, not just a better product.** Quickcard competed against Seismic and Showpad on product quality but had no distribution advantage — no viral loop, no platform partnership, no integration that would have put the product in front of sales teams at scale. The companies that successfully challenged incumbents in adjacent categories (e.g., Notion challenging Confluence, Figma challenging Adobe) did so by finding a distribution wedge — a user segment or workflow that incumbents had structurally neglected. Quickcard never identified or executed on an equivalent wedge.

## Sources

1. [Y Combinator — Quickcard company listing](https://www.ycombinator.com/companies/quickcard)
2. [Tracxn — Quickcard company profile (November 27, 2024)](https://tracxn.com/d/companies/quickcard/__6KWsZdj5evsiJlDIQTsoBt3aIsVegNIqReCgzzg1VLU)
3. [Techsandthecity.blog — Battlecard interview with Mathew Pregasen (July 6, 2020)](https://techsandthecity.blog/battlecard/)
4. [Letterspade — Mathew Pregasen author page](https://www.letterspade.com/authors/mathew-pregasen)
5. [RocketReach — Rikhav Shah profile](https://rocketreach.co/rikhav-shah-email_85810404)
6. [PitchBook — Quickcard/Parsegon company profile](https://pitchbook.com/profiles/company/171091-72)
7. [Crunchbase — Quickcard organization page](https://www.crunchbase.com/organization/quickcard)
8. [Crunchbase — Rikhav Shah profile](https://www.crunchbase.com/person/rikhav-shah)
9. [Work at a Startup — Quickcard job listing](https://www.workatastartup.com/jobs/42910)
10. [Work at a Startup — Battlecard/Quickcard company listing](https://www.workatastartup.com/companies/13107)
11. [BounceWatch — Quickcard startup profile](https://www.bouncewatch.com/explore/startup/quickcard)
12. [Crunchbase — Quickcard financials](https://www.crunchbase.com/organization/quickcard/company_financials)
13. [Command.ai — Mathew Pregasen author page](https://www.command.ai/blog/authors/mathew-pregasen/)
14. [LinkedIn — Mathew Pregasen profile](https://www.linkedin.com/in/mathew-pregasen-9a993948/)
15. [Tracxn — Battlecard company profile](https://tracxn.com/d/companies/battlecard/__8a2OLLSvaYJG6Y625QYrQ0KJY4APlUUDYcxn7nAyFc8)
