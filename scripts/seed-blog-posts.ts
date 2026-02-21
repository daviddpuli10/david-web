import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const articles = [
  {
    title: "Why European Banks Trade Below Book — and Whether That's Justified",
    slug: "european-banks-below-book",
    excerpt:
      "A look at the structural discount applied to EU financials: NIM dynamics, regulatory capital drag, and what a re-rating catalyst might look like.",
    category: "Equity Research",
    author: "David Pulido",
    readTime: "8 min",
    featured: true,
    published: true,
    content: `For anyone who's spent time looking at European bank valuations, the first thing that jumps out is how persistently they trade below book value. We're talking about institutions with hundreds of years of history, dominant market positions, and increasingly healthy capital ratios — yet the market prices them at 60, 70, sometimes 80 cents on the dollar relative to their net assets. That's the puzzle I've been trying to solve.

## The P/B Ratio and What It Actually Means

A price-to-book ratio below 1x means the market believes the bank is worth less as a going concern than if you liquidated it tomorrow. For manufacturing companies this can make sense — maybe the assets are obsolete. But banks? Their assets are mostly loans and securities, theoretically liquid.

The answer lies in the denominator: "book value" for a bank isn't really net liquidation value. It's an accounting construct heavily influenced by loan loss provisions, fair value adjustments, and regulatory capital requirements. When investors apply a P/B discount to European banks, they're really saying: "I don't trust the book value to be real, and I don't think you can generate enough ROE to justify the capital deployed."

Both concerns are legitimate.

## The ROE Problem

The structural issue is simple: if a bank's cost of equity (CoE) is 10% and its return on equity (ROE) is 7%, it's destroying value for shareholders every quarter. A P/B below 1x is the rational outcome.

European banks have structurally underearned their cost of equity for much of the past decade. The reasons:

- **Low interest rates**: The ECB's negative rate policy (from 2014 to 2022) crushed net interest margins. Banks couldn't pass negative rates on to retail depositors, so they essentially subsidised the liability side.
- **Regulatory capital inflation**: Basel III and CRD IV requirements pushed CET1 ratios up significantly, diluting ROE mechanically. More capital per unit of risk-weighted assets means lower returns.
- **Legacy NPLs**: Southern European banks — especially Italy, Spain, Greece — carried massive non-performing loan portfolios post-2012 sovereign crisis. Provisioning costs ate into earnings for years.
- **Cost structure**: European banking remains chronically inefficient relative to US peers. Cost-to-income ratios of 55–65% versus sub-50% for the best US banks.

## The NIM Dynamic: Why Rate Hikes Matter

The 2022–2024 rate cycle changed something fundamental. As the ECB raised rates from -0.5% to 4%, NIMs expanded dramatically — especially for banks with large floating-rate loan books or significant ALCO positions.

Intesa Sanpaolo (ISP), for example, saw its Net Interest Income jump from around €10bn in 2021 to over €15bn by 2023. That's a 50% increase driven primarily by rate repricing. The market initially underestimated how long higher rates would stay and how much would drop to the bottom line.

The key question now is deposit repricing speed. In rate-up cycles, banks benefit because loans reprice faster than deposits. As cuts arrive, the reverse happens. Banks with the stickiest, lowest-beta deposit bases — retail-heavy, domestic franchises — should be most resilient to NIM compression.

## Regulatory Capital: The Permanent Drag

One underappreciated headwind is the ongoing capital consumption from regulatory evolution. Basel IV implementation (starting 2025) will raise output floor requirements, potentially forcing banks to hold more capital even if their internal models suggest otherwise.

This matters because capital is the denominator in ROE. If regulators force you to hold more of it, your returns fall — even if underlying profitability is unchanged. The market anticipates this and discounts accordingly.

However, several large European banks are actually over-capitalised relative to their minimums. ISP, for instance, has consistently operated well above its SREP requirements, generating excess capital returned via dividends and buybacks. That shareholder return story is increasingly being recognised by the market.

## What Would Drive a Re-Rating?

For European banks to re-rate towards or above book value, a few things need to happen:

**1. Sustained ROE above cost of equity**: Investors need to believe current earnings are structural, not cyclical. A few quarters of strong results aren't enough — you need guidance visibility and evidence that costs are under control.

**2. Capital return credibility**: Banks that consistently execute buybacks and progressive dividends signal confidence in their capital position. This also mechanically reduces book value per share, compressing the denominator and raising P/B optically.

**3. NPL resolution**: In Italy especially, the post-AQR NPL clearance has been dramatic. Gross NPE ratios at major Italian banks have fallen from 15–18% in 2017 to sub-4% today. That legacy concern is largely resolved — but the market hasn't fully updated.

**4. Rate normalisation story**: The market needs to underwrite a world where rates settle somewhere between the pre-2022 zero and the 2023 peak — and model what bank earnings look like in that environment. That "normalised" earnings power is probably higher than consensus still prices.

## My View

I spent significant time on Intesa Sanpaolo for the Arcanix Fund research. Running a DDM and DCF analysis, the stock screened as undervalued even under conservative assumptions — declining NII, normalised cost of credit of ~60bps, cost of equity of ~11%.

The market is too pessimistic on the durability of NIM improvement and too focused on the rate headwind narrative. The real story is the structural transformation of Italian banking — fewer NPLs, better capital allocation, more fee income — that has occurred over the past five years and isn't fully priced in.

European banks aren't cheap because they're low quality. They're cheap because investors have a decade of trauma priced in. As that unwinds, a re-rating towards book — and possibly above — is the base case.

*Full methodology and financial model available in the ISP Equity Research Report under Investment Ideas.*`,
  },
  {
    title: "The Most Important Thing — Key Lessons from Howard Marks",
    slug: "howard-marks-most-important-thing",
    excerpt:
      "Second-level thinking, risk, and market cycles: the mental models that changed how I evaluate investments.",
    category: "Book Notes",
    author: "David Pulido",
    readTime: "6 min",
    featured: false,
    published: true,
    content: `I picked up *The Most Important Thing* after seeing it on basically every serious investor's reading list. It's Howard Marks distilling 40+ years of investing wisdom into a set of interconnected ideas. Most finance books I've read are either too theoretical or too narrative — this one threads the needle well.

## Second-Level Thinking

This is the concept that hit me hardest. First-level thinking says: "This is a great company, I should buy it." Second-level thinking says: "This is a great company, but is it a better company than everyone else thinks, and is that already reflected in the price?"

The distinction sounds obvious but it's not. When I first started building stock screens and looking at companies, I was almost entirely a first-level thinker — looking for good businesses without asking whether the market had already priced in the goodness. Marks makes the point that you can't beat the market by agreeing with consensus; you have to be right when the consensus is wrong.

This reframed how I look at European banks. The consensus view is that they're value traps — low ROE, regulatory burden, rate-exposed. But if everyone already believes that, and it's reflected in sub-0.7x P/B multiples, maybe the question isn't whether European banks are great, but whether they're less bad than the market thinks. That's a second-level question.

## Risk: Not Volatility, But Permanent Capital Loss

Marks has a specific definition of risk that differs from the textbook. In most finance courses — and I include my own degree here — risk equals volatility. Beta. Standard deviation. Marks says that's wrong, or at least incomplete.

Real risk is the probability of permanently losing money. Volatility is just noise. A stock that falls 30% and recovers isn't risky in Marks' sense — you just need the temperament to hold. A bond that looks safe but defaults is genuinely risky.

This clicks with Buffett's Rule 1 / Rule 2 idea, but Marks adds more nuance: risk is inherently unknowable in advance. You can't quantify it precisely. What you can do is identify when it's high (late-cycle markets, stretched valuations, excessive optimism) and when it's low (pessimism, underpricing of normalisation).

## The Cycle and the Pendulum

One of the most practically useful frameworks is Marks' description of market cycles as a pendulum swinging between greed and fear. The pendulum spends very little time at the centre — it's almost always closer to one extreme.

He's not saying you can time the market. He's saying that when everyone is bullish and assets are expensive, expected returns going forward are lower. When everyone is pessimistic and assets are cheap, expected returns are higher. This is tautological but surprisingly easy to forget in the middle of a bull run.

I think about this when looking at credit markets now. High-yield spreads were historically compressed in 2021. Investment grade was pricing in almost no default risk. Marks would have said: pendulum far to the greed side, reduce risk. By mid-2022, spreads had blown out — the pendulum had swung.

## The Importance of Being Contrarian — But Correctly

One of Marks' central warnings is that being contrarian is necessary but not sufficient. Buying what's unpopular gets you in trouble if the thing is unpopular for good reasons. You have to be *contrarian and right* — which means having a differentiated analysis that explains why the consensus is wrong.

He frames this with a thought experiment: if your conclusion is the same as everyone else's, by definition you won't outperform. The edge in investing comes from being different *and being right*. That's hard. It requires doing independent analysis and being willing to hold uncomfortable positions.

## What I Took Away

Three concrete lessons I'm applying now:

**1. Always ask "and what's in the price?"** Before buying anything, I try to articulate what the market is implicitly assuming, and then ask whether I think that's right. If I can't describe what's priced in, I don't fully understand the trade.

**2. Risk control compounds better than return maximisation.** Avoiding the big mistakes compounds better than chasing the big wins. This is hard to internalise at 20 when you feel like you should be swinging for the fences — but the math supports it consistently.

**3. Calibrate to the cycle, not just the asset.** A good asset purchased at the wrong point in the cycle can still be a bad investment. I try to look at where we are in credit cycles, rate cycles, and earnings cycles before sizing any position.

The book doesn't give you a formula — there's no screener output that generates alpha. What it gives you is a mental framework for thinking under uncertainty, which is the actual job of investing. I'll probably re-read it every year.`,
  },
  {
    title: "Fama-French 5-Factor Model: What It Explains and What It Doesn't",
    slug: "fama-french-five-factor-model",
    excerpt:
      "A practical breakdown of the five-factor framework and its implications for stock selection in European markets.",
    category: "Quantitative",
    author: "David Pulido",
    readTime: "7 min",
    featured: false,
    published: true,
    content: `If you've spent any time in quantitative finance — or just read a CFA curriculum — you've encountered the Capital Asset Pricing Model. One factor, one beta, done. Then Fama and French showed up and things got considerably more interesting.

## From CAPM to Three Factors

The original CAPM says the only thing that should explain stock returns — beyond the risk-free rate — is market beta (sensitivity to the overall market). Every other source of return is either noise or genuine alpha.

Fama and French (1992) found that was empirically wrong. Two additional factors were explaining significant chunks of the cross-section of returns:

- **Size (SMB — Small Minus Big)**: Small-cap stocks have historically outperformed large-caps on a risk-adjusted basis.
- **Value (HML — High Minus Low)**: High book-to-market stocks (value) have historically outperformed low book-to-market stocks (growth).

This was already uncomfortable for CAPM believers. But it got worse.

## The Two New Factors (2015)

In 2015, Fama and French extended the model to five factors:

**Profitability (RMW — Robust Minus Weak)**: Companies with high operating profitability outperform low-profitability companies. This captures something the value factor misses — a stock can be cheap and still be a terrible investment if it earns nothing on its capital.

**Investment (CMA — Conservative Minus Aggressive)**: Companies that invest conservatively (low asset growth) tend to outperform aggressive investors. This relates to the idea that companies overinvesting at the wrong point in the cycle frequently destroy value through poor capital allocation.

The five-factor model became the standard framework in most academic factor research post-2015. If you're running an event study or trying to measure alpha in a portfolio, this is where you start.

## What It Actually Explains

The model is good at explaining the *cross-section* of returns — why some categories of stocks (cheap, profitable, small) have historically beaten others. This has real implications for portfolio construction.

For practical stock selection, the factors give you a language for decomposing sources of return:

- Am I generating returns because I'm exposed to the market? (Market beta)
- Because I tilt toward small caps? (SMB)
- Because I buy cheap stocks? (HML)
- Because I favour high-quality earners? (RMW)
- Because I avoid over-investors? (CMA)

This matters because some of these "returns" are just compensated risk — you're accepting more volatility for a premium. Others may represent genuine inefficiencies that persist because they're behaviourally difficult to exploit. The distinction is important for understanding whether a strategy is sustainable.

## What It Doesn't Explain

Here's where the model gets genuinely controversial.

**1. Momentum**: The single most documented factor in finance — stocks that have outperformed recently tend to keep outperforming over 3–12 month horizons, and vice versa. Fama and French specifically excluded it from their five-factor model and have remained dismissive. But momentum has survived every attempt to explain it away by other factors. It's the elephant in the room.

**2. Quality beyond RMW**: RMW is a crude profitability measure — gross profitability relative to assets. Practitioners have found that composite quality scores combining margins, earnings stability, accruals quality, and balance sheet strength are more predictive than RMW alone. The model doesn't capture the full complexity of business quality that fundamental analysts use.

**3. Factor cyclicality**: All factors go through extended periods of underperformance. Value underperformed for nearly a decade (2010–2020) — an entire generation of investors gave up on it before it came roaring back in 2022. Any model that can't tell you when factors work and when they don't is epistemically incomplete.

**4. European market specifics**: The factors were primarily calibrated on US data. Applied to European markets — smaller capitalisation, different sector composition, less liquid, more fragmented — the performance is weaker and less consistent. This has been documented extensively. When building European equity factor models, I find you need to make significant adjustments for how factor definitions translate across different regulatory and accounting environments.

## Practical Implications for Stock Selection

When I'm evaluating a stock, I don't mechanically apply Fama-French scores. But the framework consistently informs my thinking:

- When I find a "cheap" stock, I ask whether it's cheap because of genuine misvaluation or because it's a value trap with structurally poor profitability (which RMW would flag).
- When evaluating a portfolio, I ask whether the returns I'm seeing are factor-exposed (systematic, and therefore not really alpha) or stock-specific (idiosyncratic, and potentially sustainable).
- When reviewing historical returns of any strategy, I ask whether they survive factor adjustment. A lot of apparent alpha disappears once you control for value, size, and profitability exposures.

The model is a tool, not a truth. It's a better starting point than CAPM and a worse ending point than you need for real investment decisions. But ignoring it entirely would be like doing structural analysis without accounting for stress — technically possible, but you're probably missing something important.`,
  },
  {
    title: "Equity Risk Premiums: Damodaran's Framework Applied to Current Markets",
    slug: "equity-risk-premiums-damodaran",
    excerpt:
      "Using Damodaran's ERP methodology to assess whether current market valuations make sense given the rate environment.",
    category: "Macro & Markets",
    author: "David Pulido",
    readTime: "7 min",
    featured: false,
    published: true,
    content: `Every time I run a DCF model, I end up staring at the WACC input and feeling vaguely uncomfortable. The cost of equity — built from a risk-free rate plus a risk premium — is theoretically the most important number in the model, and also the one we know the least about.

Damodaran's framework for thinking about Equity Risk Premiums (ERPs) is the most rigorous attempt I've encountered to make this number less arbitrary.

## What the ERP Actually Is

The Equity Risk Premium is the excess return that investors demand for investing in equities over and above a risk-free asset (typically a 10-year government bond). It's the price of bearing the uncertainty of equity cash flows.

The question is: how do you estimate it?

There are three broad approaches:

**Historical ERPs**: Look at what equities have actually returned over bonds historically. Damodaran publishes annual data going back to 1928. US equity has returned roughly 4–5% annually above T-bonds over the long run. The problem: historical premiums carry enormous standard errors and are heavily time-period sensitive. Were you measuring 1928–2000 or 1928–2010? The answer changes dramatically.

**Survey-based ERPs**: Ask CFOs and institutional investors what return they require. These tend to cluster 4–6% but are vulnerable to recency bias — they go up after drawdowns and down after bull markets, almost exactly backwards from what rational forward-looking pricing should show.

**Implied ERPs**: This is Damodaran's preferred method, and the most conceptually elegant. Start from current market prices, assume the market is rational in the aggregate, and solve backwards for the risk premium embedded in today's prices. If the S&P 500 is at a certain level and you model the expected cash flows, the implied ERP is the discount rate that reconciles those flows with the current price.

## The Implied ERP Calculation in Practice

The implied ERP works roughly like this:

1. Take the current market level (S&P 500 or relevant index)
2. Project expected dividends and buybacks for the next 5 years using analyst consensus or Gordon Growth inputs
3. Apply a terminal growth assumption (typically nominal GDP growth of 4–5%)
4. Solve for the discount rate that equates the present value of all future cash flows to the current index level
5. Subtract the current 10-year risk-free rate to isolate the equity risk premium

This gives you a *current, market-implied* ERP — what the marginal investor is pricing today. Damodaran publishes this monthly on his website. I check it regularly when thinking about asset allocation.

## Why This Matters for Reading Markets

In January 2021, the implied ERP on the S&P 500 was around 4.7% — slightly above the long-run average, meaning equities weren't outrageously expensive relative to history. But the risk-free rate was only 0.5%. The total equity discount rate (rf + ERP) was just 5.2%.

By October 2023, rates had risen to 5%, and the market had sold off significantly. The implied ERP sat around 4.3%. Total equity cost of capital: approximately 9.3%. That's a massive increase in the required return — which explains most of the multiple compression we saw in 2022 across long-duration assets.

Here's the interesting tension that the framework surfaces: if you believe rates normalise toward 3.5–4% (consistent with a soft landing), and the ERP remains around 4–4.5%, the total equity cost is ~7.5–8.5%. Depending on where earnings land, that's consistent with equity market levels significantly above where we've been in the stress periods.

The framework forces you to be explicit about what you're betting on: rates, earnings, or risk sentiment. You can't have a market view without a view on all three.

## What's Priced In Now

As of early 2026, the implied ERP on the S&P 500 appears compressed relative to historical averages — somewhere in the 3.5–4% range depending on assumptions. This means one of:

1. The market expects significantly higher earnings growth than consensus (plausible with AI-related productivity effects)
2. Investors are willing to accept lower compensation for equity risk than historically (possible in a world of structural liquidity)
3. The market is genuinely expensive relative to fundamentals

The framework doesn't tell you which is true. But it forces the right question: am I comfortable owning equities at an implied ERP of 3.5–4%? With a risk-free rate around 4.5%, your total expected equity return is roughly 8% — below the historical average of ~10% — and you're taking full equity volatility to get there.

That's not necessarily wrong. But you should know that's the trade you're making.

## Country-Specific ERPs: Where It Gets Interesting for European Investors

One extension that I find particularly useful: Damodaran publishes country-specific ERPs, adjusted for sovereign risk. Italy has a meaningfully higher ERP than Germany, which has a higher ERP than Switzerland. These differences reflect genuine risk differentials — sovereign debt levels, institutional quality, market depth, banking sector vulnerability.

When I was working on the Intesa Sanpaolo analysis, I used an Italian equity risk premium of approximately 8–9%, significantly above the US equivalent. This flows through to a higher WACC, which flows through to a lower DCF valuation — which is one reason European banks trade at such deep discounts to their US peers.

Understanding the ERP at the country level is the starting point for explaining European equity discounts, not the conclusion. The conclusion requires asking whether that risk premium is correctly calibrated or whether it embeds excessive pessimism. That's where the actual investment edge lies.

## Takeaway

Valuation is fundamentally a formalised way of asking: "What am I getting for my money?" The ERP is the most fundamental answer to that question for equity investors. It's not static, not precisely knowable, and not simple to estimate — but engaging seriously with it is the difference between a model that tells you what you already believe and one that might actually change your mind.`,
  },
  {
    title: "Financial Crises and Credit Cycles: Patterns Worth Remembering",
    slug: "financial-crises-credit-cycles",
    excerpt:
      "A study of historical financial crises and the recurring patterns in credit expansion, leverage, and contagion.",
    category: "Investment Ideas",
    author: "David Pulido",
    readTime: "8 min",
    featured: false,
    published: true,
    content: `There's a pattern to financial crises that you notice once you've read about enough of them. It's not inevitable — no cycle is — but it's remarkably consistent across countries, decades, and asset classes. Learning to recognise the pattern is, I think, one of the highest-ROI things a young investor can do.

## The Credit Cycle as the Master Cycle

Ray Dalio calls credit the most important factor in understanding economic cycles. I think he's right. Here's the basic mechanism:

**Expansion**: Economic growth encourages lending. Credit conditions ease as lenders compete for borrowers. Asset prices rise, which inflates collateral values, which enables more borrowing. Leverage increases across the system — often invisibly, through financial engineering that disperses risk without eliminating it.

**Euphoria**: At some point, asset prices have been rising long enough that they feel safe. "Diversified" portfolios are actually correlated because everything has been inflated by the same credit expansion. Risk premiums compress. The vocabulary changes — assets aren't overvalued, they're "fairly priced given the new environment." This is Reinhart and Rogoff's "This Time Is Different" syndrome: the belief that structural changes have permanently invalidated historical risk patterns.

**Reversal**: Something breaks the chain. Sometimes it's a single visible trigger. Sometimes it's a gradual repricing that accelerates. Credit tightens. Collateral values fall. Borrowers are squeezed. The cycle feeds on itself in reverse.

**Crisis**: Forced selling, deleveraging, credit contraction. If the cycle was large enough, systemic. If leverage was concentrated in systemically important institutions, potentially catastrophic.

## Three Crises Worth Studying Closely

**The 2008 Global Financial Crisis**

The proximate cause was US subprime mortgage defaults triggering losses at over-leveraged financial institutions. The structural cause was a decade of easy credit, rising house prices, and financial engineering that obscured risk — CDOs, synthetic CDOs, CLOs — spreading it through the system without reducing it.

The contagion mechanism was counterparty exposure. When Lehman Brothers failed in September 2008, nobody in the market knew who else held Lehman risk or who had insured whom against what. The rational response was to pull back from everyone simultaneously. Credit markets froze within days. Commercial paper markets — which fund ordinary corporate operations — effectively shut. The crisis went from a banking sector problem to a real economy problem in weeks.

**The 2012 Eurozone Sovereign Crisis**

A different kind of credit crisis: not private leverage, but public debt. Countries like Greece, Portugal, and Ireland had borrowed cheaply under euro convergence assumptions — the implicit guarantee of a shared currency eliminated their risk premiums. When that assumption was questioned, sovereign spreads exploded.

The "doom loop" is the mechanism worth understanding: banks held sovereign bonds as safe assets. When sovereign bonds became unsafe, banks suffered losses on their holdings. Weakened banks required government support. Government finances deteriorated, pushing sovereign spreads higher. Which further damaged bank balance sheets. A self-reinforcing spiral.

Italy avoided the worst of it — partly due to ECB intervention (Draghi's "whatever it takes" in July 2012 is arguably the most effective central bank communication in modern history) and partly because Italian household savings provided a domestic bid for sovereign debt. But it was close.

**The 2020 COVID Shock**

Not a credit crisis in the traditional sense — the trigger was exogenous. But March 2020 showed how quickly credit can freeze even when the underlying credit quality isn't the problem. Corporate bond spreads exploded within days. Leveraged loan markets shut. Even money market funds faced runs, echoing 2008.

The Fed's response within days — buying corporate bonds for the first time in its history — was historically unprecedented and prevented a liquidity shock from becoming a solvency crisis. The speed and scale of the response matters enormously for assessing the next cycle: we now know central banks will act aggressively. That changes behaviour in advance of the crisis, reducing some risks and potentially introducing new ones (moral hazard, compressed risk premiums).

## What Makes a Crisis Systemic?

Not all credit events become crises. Three factors consistently determine whether a disruption becomes systemic:

**Leverage**: The more leveraged the system, the smaller the trigger needed to cause forced selling. In 2008, some institutions operated at 30:1 leverage — a 3% decline in asset values wiped out equity. De-leveraging then becomes forced, amplifying price declines.

**Correlation and contagion**: If everyone holds similar assets and funds with similar short-term creditors, a shock to one sector rapidly spreads to all. Diversification that appeared real in normal conditions disappears precisely when you need it.

**Liquidity mismatch**: Borrowing short to lend long is the basic banking model — it's also the basic fragility. When short-term funding pulls out (as happened to Northern Rock in 2007 and Silicon Valley Bank in 2023), the long-term asset book can't be liquidated fast enough to meet withdrawals without realising losses.

## Warning Signs I Watch For

Reading Kindleberger's *Manias, Panics, and Crashes* and Reinhart/Rogoff's *This Time Is Different* gave me a working list of elevated-risk indicators. They don't predict timing, but they signal that you're in territory where bad outcomes become more probable:

- Credit growth significantly outpacing nominal GDP for an extended period
- Rising asset prices being cited as justification for further borrowing (circular logic)
- New financial instruments claiming to eliminate risk rather than transfer it
- Risk premiums compressing simultaneously across uncorrelated asset classes
- Widespread use of the phrase "it's different this time" — in any variant
- An unusual number of people telling you that caution is for people who don't understand the opportunity

## The Investor Implication

You can't time credit cycles precisely. But you can adjust positioning based on where you think you are in the cycle. In late-cycle environments — compressed spreads, high leverage, easy conditions, narrative-driven markets — reducing credit risk and building liquidity makes sense even before you know when the turn comes. In post-crisis environments — wide spreads, forced deleveraging, deep pessimism — adding credit exposure has historically generated significant returns.

The lesson from every crisis I've studied: the returns in credit come from two sources — the coupon, and the reversion of spreads from stressed to normal. The risk is that spreads go from stressed to more stressed before they revert. Knowing where current spreads sit relative to historical ranges is the starting point for any credit view.

What I find intellectually humbling about studying financial crises is that they always seem obvious in retrospect. Everyone can now identify the 2008 housing bubble. Few saw it in real time — not because they were stupid, but because incentives, narratives, and anchoring effects made it genuinely hard to see what was right in front of you. That's worth remembering every time I think I'm seeing something clearly.`,
  },
];

async function main() {
  console.log("Seeding blog posts...");

  for (const article of articles) {
    const result = await prisma.blogPost.upsert({
      where: { slug: article.slug },
      update: {
        title: article.title,
        excerpt: article.excerpt,
        content: article.content,
        category: article.category,
        author: article.author,
        readTime: article.readTime,
        featured: article.featured,
        published: article.published,
        publishedAt: article.published ? new Date() : null,
      },
      create: {
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt,
        content: article.content,
        category: article.category,
        author: article.author,
        readTime: article.readTime,
        featured: article.featured,
        published: article.published,
        publishedAt: article.published ? new Date() : null,
      },
    });
    console.log(`  ✓ "${result.title}" (id: ${result.id})`);
  }

  console.log("\nDone! All blog posts seeded.");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
