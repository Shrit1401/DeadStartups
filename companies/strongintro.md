# StrongIntro

| Field | Value |
|------|------|
| Batch | Winter 2016 |
| Status | inactive |
| Industry | None |

---

## Overview

StrongIntro was a San Francisco-based recruiting startup that participated in Y Combinator's Winter 2016 batch.The company built a referral-sourcing product that parsed employees' social and professional networks to surface warm candidates for open engineering roles, delivering results through in-person "sourcing parties" facilitated by a dedicated StrongIntro recruiter.

Founded by a 17-year-old high school dropout and a Thiel Fellow, the company attracted a credible roster of YC-adjacent customers—Segment, Teespring, Upstart, and others—and reported 15x–20x referral improvements at Demo Day.StrongIntro wound down approximately five months after Demo Day in August 2016.

The core failure was structural: the product required human labor to function at every step, making it a staffing and services business in practice, not the scalable SaaS tool the founders intended to build.When that mismatch became clear, the founders chose to wind down rather than pivot into a business model they had not set out to build.

## Founding Story

StrongIntro emerged from an unusually young and credentialed founding team. Tieshun Roquerre, who would become known years later as "Pacman" in the NFT and crypto space, dropped out of high school in 2015 at age 17 to co-found the company.[1] His co-founder, Fouad Matin, was a Thiel Fellow—a prestigious two-year fellowship funded by Peter Thiel that pays young entrepreneurs $100,000 to skip or leave college and build a company—who had been working on the StrongIntro concept since December 2014.[2][3]

Before StrongIntro, Roquerre had worked as a software engineer at Teespring, the custom merchandise platform.[4] That experience likely seeded both the product insight and the company's first customer relationship: Teespring became one of StrongIntro's earliest and most-cited customers. The direct line from Roquerre's prior employer to StrongIntro's customer list is a textbook example of founder-market fit built on personal relationships rather than cold outreach.

The founding insight was genuine and well-documented in recruiting literature: employee referrals consistently produce the highest-quality hires, yet most companies fail to systematically activate their employees' networks. Employees have hundreds of relevant professional connections but rarely take the time to match those connections to open roles without a structured prompt. StrongIntro's thesis was that software could automate the matching and a structured event—the "sourcing party"—could create the social prompt.

The company entered Y Combinator's Winter 2016 batch, where Roquerre, at 17, was the youngest founder among more than 300 entrepreneurs in the cohort.[5] The company had backing from the Thiel Fellowship, YC Fellowship, and YC Core—an unusual triple-funding structure that reflected both founders' individual credentials as much as the company's promise.[6]

No detailed founding narrative or "why we built this" post exists in the public record. The division of responsibilities between Roquerre and Matin is undocumented, though Matin's LinkedIn lists him as Co-founder and CEO, suggesting he held the operational lead role while Roquerre likely handled engineering.

---

## Timeline

- **December 2014** — Fouad Matin begins work on StrongIntro concept (per LinkedIn start date)[[2]](https://fouad.org/about)
- **January 2014 – January 2016** — Fouad Matin serves as a Thiel Fellow[[3]](https://contactout.com/Fouad-Matin-36549429)
- **2015** — StrongIntro formally founded; Tieshun Roquerre drops out of high school to join as co-founder[[7]](https://tracxn.com/d/companies/strongintro/__5s_vdrCw--HO28DME7Xx5wZYJ6zZKC-yaM2LxDeoTq0)
- **2015** — Roquerre joins, bringing prior engineering experience from Teespring, which becomes an early customer[[4]](https://decrypt.co/121950/blur-founder-pacman-high-school-mit-dropout)
- **January 2016** — StrongIntro enters Y Combinator Winter 2016 batch; Roquerre is 17, the youngest founder in the cohort[[5]](https://tieshunroquerre.com/blog/yc-learnings)
- **March 23, 2016** — StrongIntro demos at YC W16 Demo Day 2; raises $120K seed round led by Y Combinator; covered by TechCrunch[[8]](https://techcrunch.com/2016/03/23/y-combinator-winter-2016/)
- **March 23, 2016** — At Demo Day, StrongIntro reports 15x–20x referral improvements for Zesty and Teespring; active customers include Segment, Raise.me, Upstart, and OnboardIQ[[8]](https://techcrunch.com/2016/03/23/y-combinator-winter-2016/)
- **August 2016** — Fouad Matin departs StrongIntro and joins Segment as Engineering Lead; company effectively winds down[[2]](https://fouad.org/about)
- **2017** — Tieshun Roquerre enrolls at MIT studying Math and Computer Science[[9]](https://decrypt.co/121950/blur-founder-pacman-high-school-mit-dropout)
- **2018** — Roquerre drops out of MIT to found Namebase, a crypto domain startup; raises $5M, later sells to Namecheap[[9]](https://decrypt.co/121950/blur-founder-pacman-high-school-mit-dropout)
- **February 22, 2023** — Roquerre publicly connects his "Pacman" identity to his StrongIntro and YC W16 history in a widely-read tweet thread[[9]](https://decrypt.co/121950/blur-founder-pacman-high-school-mit-dropout)



---

## What They Built

StrongIntro's product addressed a specific and well-understood failure mode in corporate recruiting: companies know that employee referrals produce better hires, but employees rarely make referrals systematically. The product's solution combined software-driven network analysis with a structured, in-person event to force the behavior.

**The Sourcing Party**

The core delivery mechanism was the "sourcing party"—a facilitated session held at the client's office.[10] A dedicated StrongIntro recruiter would arrive at the company, gather a group of employees, and walk them through importing their professional and social contacts. Employees connected their email accounts, Facebook profiles, and LinkedIn networks to StrongIntro's software.[11] The software then cross-referenced those contacts against the company's open job roles, surfacing second-degree connections who matched the hiring criteria.

The output metric StrongIntro cited was 50 to 100 warm candidates for every five employees who participated.[12] "Warm" here meant that the candidate had a direct connection to a current employee—a meaningful signal in engineering recruiting, where cold outreach response rates are notoriously low.

**The Recruiter Layer**

Beyond the software, StrongIntro provided a dedicated recruiter who handled the human components of the process: educating employees on how to make effective referrals, crafting customized outreach messages to candidates, and implementing best practices for follow-through.[10] This recruiter layer was not a minor add-on—it was central to the product's value proposition. Without it, the software alone would have produced a list of names with no mechanism to convert them into actual candidates.

**The Technical Stack**

StrongIntro's GitHub organization reveals the technical infrastructure behind the product: a web crawler (built on the open-source `gocrawl` framework), a Chrome extension likely used during sourcing parties to facilitate contact imports, and a Segment analytics proxy for tracking user behavior.[13] This stack was functional but relatively thin—consistent with a product where the software was a matching and parsing layer sitting on top of a human-facilitated workflow, rather than a fully automated pipeline.

**Differentiation**

The primary differentiators were the structured event format and the performance-based pricing. Most competing referral tools at the time were passive—they sent employees reminder emails or offered referral bonuses, but did not actively facilitate the sourcing process. StrongIntro's sourcing party created a dedicated time and social context for referral generation, which is why the output numbers were meaningfully higher than typical referral programs. The zero-upfront-cost model also removed the procurement friction that typically slows B2B sales in HR tech.

**Product Evolution**

No evidence exists of significant product pivots during StrongIntro's operating life. The company appears to have launched with its sourcing party model and wound down before any meaningful iteration occurred. The short operating window—roughly 20 months from founding to shutdown—left little time for product evolution.

---

## Market Position

### Target Customers

StrongIntro's initial target was early-stage technology startups, specifically those actively hiring software engineers. The customer roster at Demo Day—Segment, Raise.me, Teespring, Upstart, OnboardIQ, and Zesty[14][15]—was almost entirely composed of YC alumni or YC-adjacent companies. This was a natural starting point given the founders' network, but it also meant the customer base was geographically concentrated in San Francisco and socially concentrated within a single institutional network.

The product's value proposition was strongest for companies in the 20–200 employee range: large enough to have meaningful employee networks worth parsing, but small enough that each engineering hire was a significant event justifying a 10% placement fee. Very early-stage companies (fewer than 10 employees) would have too small a network to generate meaningful candidate volume. Large enterprises would have existing recruiting infrastructure and procurement processes that made the sourcing party model logistically difficult to deploy.

### Market Size

The broader HR technology and recruiting software market was substantial. The U.S. staffing and recruiting industry generated approximately $150 billion in annual revenue in 2016, with the software layer capturing an increasing share as companies moved away from traditional staffing agencies. Employee referral programs specifically were a documented priority: surveys consistently showed that referrals produced faster time-to-hire, lower cost-per-hire, and higher retention rates than other sourcing channels.

However, StrongIntro was not competing for the full recruiting software market. Its addressable market was the subset of companies willing to pay a 10% placement fee for referral-sourced candidates—a model that competed directly with traditional recruiting agencies rather than with SaaS ATS (Applicant Tracking System) vendors. A 10% fee on a $150,000 engineering salary is $15,000 per hire, which is competitive with agency fees but requires a meaningful volume of successful placements to build a substantial revenue base.

### Competition

StrongIntro's Tracxn profile lists Teamable and RippleHire as direct competitors.[7] Both companies operated in the employee referral software space but took a more purely software-driven approach—automated reminders, gamification of referral programs, and integration with existing ATS platforms—rather than StrongIntro's high-touch, in-person model.

The broader competitive landscape included:

- **Traditional recruiting agencies**, which charged 15–25% placement fees but handled the full recruiting workflow, not just sourcing
- **LinkedIn Recruiter**, which gave in-house recruiters direct access to professional networks but required significant recruiter time to operate
- **Referral bonus programs**, which most companies already ran informally without software support
- **Sourcing tools** like Entelo and HiringSolved, which used software to identify passive candidates from public data

StrongIntro's differentiation—the structured sourcing party plus dedicated recruiter—was real, but it also meant the company was competing against both software vendors (on price and scalability) and staffing agencies (on service quality and breadth). It occupied an uncomfortable middle position that made it difficult to articulate a clean competitive advantage to investors evaluating the business at scale.

---

## Business Model

StrongIntro operated on a pure performance-fee model with zero upfront costs to the client.[10] The company charged a 10% fee on the first year's base salary of any candidate hired through its platform,[11] with a 90-day money-back guarantee if the hire did not work out.[7]

This pricing structure was customer-friendly by design: it eliminated procurement friction and aligned StrongIntro's incentives with the client's outcome. However, it created a significant cash flow problem for the company. StrongIntro bore the full cost of running each sourcing party—recruiter time, travel, tooling—before receiving any revenue. Revenue only materialized weeks or months later, after a candidate was sourced, interviewed, offered a role, accepted, and completed a 90-day probationary period. With only $120,000 in total funding[16] and two employees, the company had almost no financial runway to absorb the lag between service delivery and payment.

---

## Traction

By YC W16 Demo Day on March 23, 2016, StrongIntro had a credible and named customer list: Segment, Raise.me, Teespring, Upstart, OnboardIQ, and Zesty.[14][15] The reported outcome metrics were strong: Zesty and Teespring each saw 15x to 20x more referrals through StrongIntro's sourcing parties compared to their prior referral programs.[8]

These are the kinds of numbers that attract investor attention at Demo Day. A 15x improvement in referral volume is a meaningful result, and the customer list included recognizable YC-era names that lent credibility to the claims.

However, the traction had a structural limitation that was not visible in the Demo Day presentation: every customer on the list was either a YC company or closely connected to the YC network. Segment was a YC company. Teespring was Roquerre's former employer. The entire customer base was reachable through the founders' existing relationships, not through repeatable sales motion. This distinction matters enormously for evaluating whether early traction reflects genuine product-market fit or founder-network effects that would not generalize to a broader market.

No revenue figures, number of sourcing parties conducted, or total hires made through the platform are available in the public record. No data exists on customer retention—whether any of the early customers ran multiple sourcing parties or were one-time users. The conversion rate from sourced candidates to actual hires, which would be the critical metric for the performance-fee model, is also undisclosed.

---

## Post-Mortem

StrongIntro wound down approximately five months after Demo Day. The failure was not a slow decline—it was a rapid recognition that the business being built was not the business the founders had set out to build. Fouad Matin's departure in August 2016 to join Segment as Engineering Lead marks the effective end of the company.[2] No formal shutdown announcement was made.

### The Services Trap: A Structural Mismatch Between Model and Ambition

The primary cause of StrongIntro's failure was architectural, not operational. The company's product required a dedicated human recruiter to be physically present at every client engagement. That recruiter educated employees, managed the contact import process, crafted outreach messages, and followed up with candidates. Without that human layer, the software alone—a contact parser and matching engine—would not have produced the outcomes StrongIntro was selling.

This made StrongIntro a staffing and services business in practice, regardless of how it was described in pitch materials. Tieshun Roquerre's own post-mortem is unambiguous on this point: "My company ultimately didn't succeed (we realized we needed to build a services business more than a technology business and that's not what we set out to do), and that was entirely okay."[17]

The distinction matters because software businesses and services businesses have fundamentally different economics. A SaaS product can serve 1,000 customers with the same engineering team that served 10. A services business requires proportionally more human labor for each additional customer. With two employees and $120,000 in total funding,[16] StrongIntro could not hire the recruiters needed to scale the service, and the performance-fee model meant revenue lagged weeks or months behind service delivery. The company was structurally unable to grow without capital it could not raise.



### Failure to Raise a Follow-On Round

StrongIntro raised $120,000 at Demo Day—the standard YC deal at the time—and no evidence exists of any subsequent funding round.[16] The failure to raise a follow-on round within the five months between Demo Day and wind-down is a strong signal that investors evaluated the business and reached the same conclusion the founders eventually did: the model did not have a credible path to software-like margins and scalability.

Demo Day is the highest-leverage fundraising moment for a YC company. Investors are primed to write checks, the YC brand provides credibility, and the Demo Day format creates urgency. If StrongIntro could not close a follow-on round in that environment—with named customers, strong outcome metrics, and a credible founding team—it is reasonable to conclude that sophisticated investors identified the services-versus-software problem and declined to fund it.

The performance-fee model compounded this problem. Investors evaluating StrongIntro would have asked: what happens when you scale? The answer required either (a) hiring more recruiters to run more sourcing parties, which is a linear cost structure, or (b) automating the recruiter layer, which would require significant engineering investment and would likely reduce the quality of outcomes that made the product work. Neither path led to the high-margin, scalable business that venture capital requires.

### The Warm-Network Ceiling

StrongIntro's customer base at Demo Day was entirely composed of YC-adjacent companies reachable through the founders' personal networks. Segment was a YC company. Teespring was Roquerre's former employer. The other customers—Raise.me, Upstart, OnboardIQ, Zesty—were all operating in the same San Francisco startup ecosystem the founders inhabited.

This is a common pattern in early-stage B2B companies: the first customers come from the founders' networks, and the traction looks real because the customers are real. But it does not answer the harder question of whether a sales team could replicate those relationships with strangers. StrongIntro never had the time or resources to test that question. The company wound down before it could attempt to sell outside its immediate network.

The sourcing party model also had a geographic constraint that the founders may not have fully confronted. Running a physical event at a client's office requires either that the client is local or that StrongIntro bears travel costs. With a San Francisco-concentrated customer base, this was not yet a problem—but it would have become one at any meaningful scale.

### Unit Economics That Could Not Support the Model

The performance-fee structure—10% of first-year base salary, zero upfront, 90-day money-back guarantee—was designed to minimize sales friction. It succeeded at that goal: the customer list at Demo Day suggests the model was easy to say yes to. But it created a cash flow problem that a $120,000 seed round could not solve.

Consider the timeline for a single placement: StrongIntro runs a sourcing party (cost: recruiter time, preparation, follow-up), candidates are identified and outreached (cost: recruiter time), a candidate interviews and receives an offer (weeks later), the candidate accepts and starts (weeks after that), the 90-day guarantee period expires (three months after start date), and StrongIntro collects its fee. From sourcing party to revenue collection, the cycle could easily be four to six months. With two employees and no operating capital beyond the YC seed, the company could run only a handful of sourcing parties before exhausting its resources—and would need to wait months to see whether those parties generated revenue.

No unit economics data is available in the public record, so it is impossible to calculate exactly how many successful placements StrongIntro would have needed to reach sustainability. But the structural problem is clear: the company was spending money immediately and collecting revenue (if at all) months later, with no bridge financing to cover the gap.

### What the Founders Did Not Try (As Far As Is Known)

No evidence exists that StrongIntro attempted to pivot its model before shutting down—for example, by moving to a SaaS subscription fee that would have provided upfront revenue, by eliminating the dedicated recruiter layer to reduce costs, or by embracing the services model and raising capital to hire a recruiter team. The five-month window between Demo Day and wind-down was short enough that a meaningful pivot would have been difficult to execute even if attempted.

Roquerre's framing of the failure—"that's not what we set out to do"—suggests the founders made a deliberate choice to wind down rather than transform into a business they had not intended to build. That is a reasonable decision, particularly for founders in their late teens and early twenties with significant optionality ahead of them.

---

## Key Lessons

- **The services trap is hardest to see from the inside.** StrongIntro's sourcing party model worked—it produced real results for real customers. But the mechanism that made it work (a dedicated human recruiter facilitating every engagement) was also the mechanism that made it unscalable. Early-stage founders should explicitly map which parts of their product's value delivery require human labor, and ask whether those parts can be automated or whether they define the business as a services company. If the answer is the latter, the business model, funding strategy, and investor expectations need to reflect that reality from the start.

- **Warm-network traction does not validate cold-market demand.** StrongIntro's Demo Day customer list was impressive but entirely composed of companies reachable through the founders' personal relationships. This is a necessary starting point for most B2B companies, but it is not sufficient evidence of product-market fit. The critical test—whether a repeatable sales motion could acquire customers outside the founders' network—was never run. Founders should deliberately seek at least one or two customers with no prior relationship before Demo Day to test whether the product sells on its merits.

- **Performance-fee models shift risk to the vendor in ways that are difficult to sustain at seed stage.** Zero upfront cost and a 90-day money-back guarantee are powerful sales tools, but they create a cash flow gap that requires either significant operating capital or very fast placement cycles. For a two-person company with $120,000 in funding, the gap between service delivery and revenue collection was structurally fatal. Founders choosing performance-based pricing should model the cash flow implications explicitly and ensure their funding covers the lag.

- **Founder clarity about what business they are building is a competitive advantage.** Roquerre's post-mortem is notable for its directness: the company failed because it was a services business, not a technology business, and that was not what the founders set out to build. That clarity—reached quickly and acted on decisively—allowed both founders to move on to subsequent ventures rather than spending years trying to force a mismatched business into a venture-scale mold. Knowing when to stop is as important as knowing when to persist.

---

## Sources

1. [Tieshun Roquerre profile — Global From Asia](https://vip.globalfromasia.com/network/tieshun-roquerre/)
2. [Fouad Matin — About page (fouad.org)](https://fouad.org/about)
3. [Fouad Matin — ContactOut profile](https://contactout.com/Fouad-Matin-36549429)
4. [Blur founder Pacman: high school dropout, MIT dropout — Decrypt](https://decrypt.co/121950/blur-founder-pacman-high-school-mit-dropout)
5. [What I Learned Going Through YC as a 17 Year Old — Tieshun Roquerre](https://tieshunroquerre.com/blog/yc-learnings)
6. [StrongIntro YC W16 blog post — Y Combinator](https://www.ycombinator.com/blog/strongintro-yc-w16-boosts-employee-referrals-for-finding-and-hiring-engineers)
7. [StrongIntro company profile — Tracxn](https://tracxn.com/d/companies/strongintro/__5s_vdrCw--HO28DME7Xx5wZYJ6zZKC-yaM2LxDeoTq0)
8. [Y Combinator Winter 2016 Demo Day 2 — TechCrunch](https://techcrunch.com/2016/03/23/y-combinator-winter-2016/)
9. [StrongIntro — Y Combinator company page](https://www.ycombinator.com/companies/strongintro)
10. [StrongIntro — Crunchbase](https://www.crunchbase.com/organization/strongintro)
11. [StrongIntro — GitHub organization](https://github.com/strongintro)
12. [StrongIntro — YCDB](https://www.ycdb.co/company/strongintro)
13. [StrongIntro — Product Hunt](https://www.producthunt.com/products/strongintro)
14. [Fouad Matin — RocketReach profile](https://rocketreach.co/fouad-matin-email_2074826)
15. [StrongIntro.com — Wayback Machine archive](https://web.archive.org/web/20160404000000*/strongintro.com)
