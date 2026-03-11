# Sublingual

| Field | Value |
|------|------|
| Batch | Winter 2025 |
| Status | inactive |
| Industry | None |

---

## Overview

Sublingual was a two-person Y Combinator Winter 2025 company founded by Matthew Tang and Dylan Bowman in San Francisco. Despite being listed in the YC directory as a "daily productivity tracker" — almost certainly a placeholder or relic of an earlier concept — the company actually built an open-source, local-first LLM observability and evaluation platform. Its core pitch was radical simplicity: a single `pip install subl` command that required zero code changes and stored all logs locally, targeting developers who were skipping rigorous LLM evaluation in favor of intuition and "vibe tests."[1]

Sublingual failed because it entered a space being simultaneously crowded by well-funded competitors and commoditized from above by the very LLM providers whose outputs it was designed to monitor. Its free-forever, open-source model maximized developer accessibility but left no monetization path that a two-person team with $500,000 in runway could survive long enough to reach.

The company is now listed as "Inactive" on the YC directory, with both founders designated "Former Founders."[2] No acquisition, acqui-hire, or public post-mortem has been recorded. The entire arc — from YC acceptance to inactivity — appears to have played out within a single calendar year.

## Founding Story

Matthew Tang and Dylan Bowman brought complementary, directly relevant backgrounds to Sublingual. Tang had worked at TikTok on machine learning for the recommendation algorithm and ads engine, then moved to Nextdoor where he conducted LLM research for recommendation systems.[3] Bowman came from academic and government research: he had conducted LLM research at the UIUC Kang Lab and at the U.S. Department of Defense.[4] In November 2024, just months before founding Sublingual, Bowman co-authored a paper at UIUC demonstrating that voice-enabled AI agents could autonomously execute financial scams using ChatGPT-4o's real-time voice API — work that put him in direct contact with the failure modes of deployed LLM systems.[5]

The founding insight was practical rather than theoretical. Both founders had spent years building and evaluating LLM applications and had watched the same pattern repeat: developers, under pressure to ship, would skip structured evaluation entirely. As the founders described it on their YC profile: "We've spent years building and researching LLM applications, and we've seen firsthand how developers handle evaluation: sifting through logs, relying on intuition, and struggling with the friction of integrating existing observability tools when they just want to focus on building."[6]

They validated this observation through founder conversations: "Through conversations with numerous founders, we've learned that they're often too busy building to establish robust evaluation systems. So, they end up relying on a couple vibe tests before crossing their fingers and pushing to prod."[7]

The company's name encoded its philosophy. "Sublingual" — the medical term for under-the-tongue drug delivery, chosen for its implication of fast, frictionless absorption — was a deliberate signal that the product would dissolve into a developer's workflow rather than demanding a new one. The YC launch post title, "LLM evals for lazy devs," reinforced the same message: the product was designed for developers who would not adopt anything that required effort.[8]

One notable gap in the founding story is the discrepancy between the YC directory description — "Daily productivity tracker" — and the actual product built. Whether this reflects an early pivot away from a consumer productivity concept, a deliberate misdirection during the application process, or simply an uncorrected placeholder is unknown. No founder statement addresses it directly.

## Timeline

- **November 2024** — Dylan Bowman co-authors UIUC research paper on AI voice scams using ChatGPT-4o, establishing his LLM research credentials immediately before founding.[[5]](https://www.bleepingcomputer.com/news/security/chatgpt-4o-can-be-used-for-autonomous-voice-based-scams/)
- **January 2025** — Sublingual accepted into Y Combinator Winter 2025 batch.[[1]](https://www.ycombinator.com/companies/sublingual)
- **March 3, 2025** — Sublingual featured in a developer tools roundup article, the only press coverage found, describing the product as an open-source LLM observability and evaluations platform.[[9]](https://develocity.io/human-expertise-meets-ai-efficiency-in-devtools-highlights/)
- **March 12, 2025** — Sublingual closes $500,000 pre-seed round from Y Combinator — the sole funding event on record.[[10]](https://www.crunchbase.com/organization/sublingual)
- **Early–Mid 2025** — Y Combinator promotes Sublingual AI on LinkedIn as "plug-and-play LLM evaluations" during the active batch promotion period.[[11]](https://www.linkedin.com/posts/y-combinator_sublingual-ai-yc-w25-is-building-plug-and-play-activity-7301059790040924161-oXf7)
- **2025 (exact date unknown)** — Sublingual listed as "Inactive" on YC directory; founders listed as "Former Founders."[[2]](https://www.ycombinator.com/companies/sublingual)
- **2025 (post-Sublingual)** — Matthew Tang's LinkedIn shows activity on new projects, including an open-sourced Cluely-like product and a project called "zbench," indicating the founders moved on to new work.[[12]](https://www.linkedin.com/in/mhtang2/)

## What They Built

Sublingual's product was an open-source, local-first platform for LLM observability and evaluation — a category of developer tooling designed to help teams understand what their AI systems are actually doing in production.[9]

The central design decision was minimizing activation energy. Most observability tools in this space require developers to instrument their code: adding logging calls, wrapping API clients, or restructuring how prompts are constructed. Sublingual took the opposite approach. Installation was a single terminal command — `pip install subl` — and the tool required zero modifications to existing code.[13] Instead of asking developers to change their workflow, Sublingual used a combination of static and dynamic code analysis to automatically discover prompt templates and intercept LLM interactions without touching the application layer.[14]

Once installed, the tool captured a comprehensive log of LLM activity: inputs, outputs, server call data, and the prompt templates driving them. It then surfaced this data through a performance analytics dashboard, giving developers visibility into how their models were behaving across different inputs and over time.[15]

The second major design decision was local-first storage. All captured logs were stored entirely on the developer's machine, with no data transmitted to Sublingual's servers.[16] This was a meaningful differentiator in a space where enterprise and security-conscious developers are often blocked from using cloud-based observability tools due to data governance requirements. A developer working with proprietary prompts, sensitive user data, or regulated content could use Sublingual without legal or compliance review.

The product was also designed to be non-invasive in both directions: it could be removed as easily as it was installed, with no residual changes to the codebase.[17] This addressed a real concern in developer tooling — the fear of dependency lock-in — and reinforced the "lazy devs" brand positioning.

The free-forever tier included unlimited activity tracking, the performance analytics dashboard, and secure local storage.[18] The GitHub repository was publicly available, making the core product forkable and self-hostable without any relationship with the company.[9]

What Sublingual did not appear to have — at least publicly — was a paid tier, an enterprise offering, or any mechanism to convert the zero-friction onboarding into revenue. The product was optimized for adoption, not monetization.

## Market Position

### Target Customers

Sublingual's primary target was individual developers and small teams building LLM-powered applications in Python — specifically those who were already skipping evaluation because existing tools felt too heavy. The "lazy devs" framing was not self-deprecating humor; it was a precise customer definition. The founders were targeting developers who had already evaluated and rejected tools like LangSmith or Helicone as requiring too much setup overhead.[6]

The local-first architecture also implicitly targeted a secondary segment: enterprise developers and teams at companies with strict data governance policies who could not send LLM inputs and outputs to third-party cloud services. This is a real and underserved segment — but reaching it requires a sales motion, procurement relationships, and support infrastructure that a two-person team cannot provide.

### Market Size

The LLM observability and evaluation market was nascent but growing rapidly in 2025, driven by the explosion of production LLM deployments across industries. Analyst estimates for the broader AI observability market ranged into the billions of dollars over a five-year horizon, though the specific developer-tools segment Sublingual occupied was smaller and more contested. No public market sizing specific to Sublingual's positioning was found.

### Competition

The competitive landscape Sublingual entered was structurally unfavorable along the dimensions that mattered most.

**Incumbents with distribution advantages:** LangSmith, built by LangChain, had the most significant structural advantage: it was the native observability layer for the most widely used LLM application framework in Python. Developers already using LangChain encountered LangSmith as the default path, not an add-on. Helicone and Braintrust occupied similar positions as established, well-funded tools with existing user bases and integrations. Weights & Biases, already dominant in ML experiment tracking, was extending into LLM evaluation. Each of these competitors had distribution reach that Sublingual could not match.

**Platform commoditization from above:** The more structurally dangerous threat was LLM providers building observability natively into their own platforms. OpenAI's tracing capabilities, Anthropic's tooling, and similar moves by other providers meant that a developer using a single LLM provider could get basic observability for free, without any third-party tool. This is the classic "feature absorption" dynamic: the platform adds the capability, and the standalone tool's value proposition collapses for the majority of users who don't need multi-provider or advanced evaluation features.

**Positioning analysis:** Sublingual competed primarily on the axis of integration friction — it was the lowest-friction option in the market. But integration friction is a temporary differentiator. Once a developer has installed any observability tool, the switching cost is low and the marginal benefit of switching to a lower-friction alternative approaches zero. The local-first, privacy-safe architecture was a more durable differentiator, but it was relevant only to a specific enterprise segment that Sublingual was not structurally positioned to serve. The company occupied a narrow band: too lightweight for enterprise, too undifferentiated for developers who had already adopted an incumbent.

## Business Model

Sublingual's revenue model, to the extent one existed, was not publicly disclosed. The only pricing information available describes a free-forever tier with unlimited activity tracking, a performance analytics dashboard, and secure local storage.[18] No paid tier, enterprise plan, or usage-based pricing structure was found in any public source. The absence of revenue disclosure is itself a signal: companies with meaningful revenue typically surface it in press coverage, investor updates, or founder communications. None of those exist for Sublingual.

The open-source nature of the product compounded the monetization challenge. When the core product is forkable and self-hostable, the standard developer-tools monetization playbook — charge for cloud hosting, advanced features, or enterprise support — requires either a meaningfully differentiated paid tier or an enterprise sales motion. Sublingual showed no evidence of either.

**Estimated runway (inference, not fact):** With $500,000 in funding[10] and two employees in San Francisco,[19] a rough estimate of monthly burn — including salaries, infrastructure, and operating costs — would be in the range of $25,000–$40,000 per month, implying 12–20 months of runway from the March 2025 funding close. With no revenue to extend that runway, the company had a hard deadline to either find a monetization path or raise additional capital. It appears to have done neither.

## Post-Mortem

### Primary Cause: The Free-Forever Trap in a Commoditizing Market

The most direct cause of Sublingual's failure was structural: the company built a free, open-source product in a category being absorbed by platforms with far greater distribution, and had no monetization mechanism to sustain operations long enough to find a path out.

The free-forever model is a deliberate choice in developer tooling, not an oversight. The logic is sound in theory: minimize friction, maximize adoption, build a user base, then monetize through premium features or enterprise contracts. The problem is that this playbook requires either a large enough user base to generate meaningful upgrade conversion, or a clear enterprise segment willing to pay for support and compliance features. Sublingual's public record shows no evidence of reaching either threshold. No user counts, GitHub star counts, or download metrics were ever disclosed or surfaced in press coverage — itself a signal that adoption did not reach a level the founders were comfortable publicizing.

The attempt to address this through zero-friction onboarding — the `pip install subl` single command — was the right instinct but insufficient execution. Reducing installation friction from "30 minutes" to "30 seconds" matters for adoption, but it does not change the fundamental question of whether a developer will pay for the tool after installing it.

### Secondary Cause: Platform Commoditization

LLM observability was not a stable independent category in 2025. OpenAI, Anthropic, and other LLM providers were actively building tracing and evaluation capabilities into their own platforms. LangChain's LangSmith was already the default observability layer for the most widely used Python LLM framework. For a developer using a single provider or the LangChain ecosystem, the marginal value of a third-party observability tool was declining in real time.

Sublingual's response to this dynamic — local-first storage as a privacy differentiator — was conceptually sound but practically insufficient. The developers most likely to care about local-first storage (enterprise teams with data governance requirements) are also the least likely to adopt a two-person startup's open-source tool without a support contract, SLA, and procurement process. The product was positioned for a customer segment it could not serve, and the customer segment it could serve (individual developers) had diminishing reasons to choose it over free native tooling.

### Tertiary Cause: The Feature-Not-Moat Problem

Sublingual's core technical differentiator — zero-code-change integration via static and dynamic code analysis — was a genuine engineering achievement. Automatically discovering prompt templates without instrumentation is non-trivial. But it is a feature, not a moat. Any incumbent with engineering resources could replicate it. LangSmith, Helicone, or a well-funded new entrant could ship a "zero-code integration" mode without fundamentally changing their business model. The differentiator was not defensible at the company level.

The local-first architecture was more defensible — it required a fundamentally different product philosophy, not just an engineering sprint — but as noted above, it addressed a segment Sublingual was not equipped to monetize.

### Structural Factor: Winner-Take-All Dynamics in Developer Infrastructure

LLM observability has characteristics of a winner-take-all or winner-take-most market. Developers adopt one observability tool per project, not several. The tool that becomes the default for a given framework or provider captures the market; alternatives compete for a shrinking residual. LangSmith's integration with LangChain gave it a structural first-mover advantage that was not about product quality — it was about distribution. Sublingual was competing for developers who had already rejected the default, a smaller and more price-sensitive segment.

### The Pivot Question

The discrepancy between the YC directory description ("Daily productivity tracker") and the actual product (LLM observability platform) raises an unanswered question. If Sublingual began as a consumer productivity tool and pivoted to LLM observability during the W25 batch, that pivot consumed runway and time without validating the new direction. YC batches run approximately three months; a mid-batch pivot leaves limited time to build, launch, and demonstrate traction before Demo Day. Whether this pivot occurred, and how much runway it consumed, is unknown — but the pattern is common enough in YC companies to be worth noting as a possible contributing factor.



No founder post-mortem, shutdown announcement, or public statement explaining the closure has been found. Matthew Tang's LinkedIn activity after Sublingual references new projects — an open-sourced Cluely-like product and a tool called "zbench" — suggesting the founders moved on without a public accounting of what happened.[12] The silence itself is data: companies that find a graceful exit (acquisition, acqui-hire) typically announce it. Companies that simply wind down often do not.

## Key Lessons

- **Free-forever open-source is a distribution strategy, not a business model — and the two must be designed together from day one.** Sublingual's `pip install subl` zero-friction onboarding was well-designed for adoption, but the company had no visible mechanism to convert installed users into paying customers. The free-forever tier included the full product. Without a paid tier that offered meaningfully differentiated value — or an enterprise motion targeting the compliance-sensitive segment that local-first storage actually served — Sublingual had no path from $0 to sustainability on $500,000 in funding.

- **A privacy-first architecture is only a moat if you can reach the customers who will pay for privacy.** Sublingual's local-first, no-data-leakage design was a genuine differentiator for enterprise teams with data governance requirements. But enterprise sales require contracts, SLAs, procurement relationships, and support capacity — none of which a two-person team can provide. The product's strongest differentiator was aimed at a customer segment the company was structurally unable to serve, while the segment it could serve (individual developers) had access to free native tooling from OpenAI and Anthropic.

- **In developer infrastructure, being absorbed by a platform is not a risk to manage — it is the default outcome unless you build ahead of it.** LangSmith's position as the native observability layer for LangChain, combined with LLM providers building tracing natively, meant that Sublingual's addressable market was shrinking from the moment it launched. The companies that survived in this space (Helicone, Braintrust) did so by moving up the value stack — toward richer evaluation frameworks, human feedback loops, and dataset management — before the commodity layer caught up. Sublingual's "lazy devs" positioning optimized for the bottom of the value stack, exactly where commoditization hits first.

- **The YC directory description mismatch ("daily productivity tracker" vs. LLM observability platform) may signal a mid-batch pivot that consumed runway without validating a new direction.** If Sublingual began as a consumer productivity tool and pivoted during the W25 batch, the company had at most a few months to build, launch, and demonstrate traction in a new category before Demo Day. That timeline is insufficient to validate enterprise willingness to pay or developer adoption at scale. Pivots during a YC batch are not inherently fatal, but they require the new direction to be substantially de-risked before the batch ends — and there is no evidence that Sublingual's new direction was.

## Sources

1. [Y Combinator company directory — Sublingual](https://www.ycombinator.com/companies/sublingual)
2. [Crunchbase — Sublingual funding data](https://www.crunchbase.com/organization/sublingual)
3. [Develocity.io — Developer tools roundup, March 3, 2025](https://develocity.io/human-expertise-meets-ai-efficiency-in-devtools-highlights/)
4. [BleepingComputer — ChatGPT-4o voice scams research, November 2024](https://www.bleepingcomputer.com/news/security/chatgpt-4o-can-be-used-for-autonomous-voice-based-scams/)
5. [Extruct.ai — YC W25 company database](https://www.extruct.ai/ycombinator-companies/w25/)
6. [WashAI — Sublingual company profile](https://washai.us/startup/sublingual)
7. [Y Combinator LinkedIn — Sublingual AI promotion post](https://www.linkedin.com/posts/y-combinator_sublingual-ai-yc-w25-is-building-plug-and-play-activity-7301059790040924161-oXf7)
8. [Matthew Tang LinkedIn profile](https://www.linkedin.com/in/mhtang2/)
