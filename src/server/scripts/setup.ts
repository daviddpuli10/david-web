import { minioClient } from "~/server/minio";
import { db } from "~/server/db";
import { env } from "~/server/env";
import bcryptjs from "bcryptjs";

async function setup() {
  // Set up MinIO buckets
  const buckets = ["blog-images", "project-images", "project-documents"];
  
  for (const bucketName of buckets) {
    const bucketExists = await minioClient.bucketExists(bucketName);
    
    if (!bucketExists) {
      await minioClient.makeBucket(bucketName, "us-east-1");
      console.log(`Created bucket: ${bucketName}`);
      
      // Set public read policy for the bucket
      const policy = {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: { AWS: ["*"] },
            Action: ["s3:GetObject"],
            Resource: [`arn:aws:s3:::${bucketName}/*`],
          },
        ],
      };
      
      await minioClient.setBucketPolicy(
        bucketName,
        JSON.stringify(policy)
      );
      console.log(`Set public read policy for bucket: ${bucketName}`);
    }
  }
  
  // Create initial admin user if none exists
  const adminCount = await db.adminUser.count();
  
  if (adminCount === 0) {
    const hashedPassword = await bcryptjs.hash(env.ADMIN_PASSWORD, 10);
    
    await db.adminUser.create({
      data: {
        username: "admin",
        password: hashedPassword,
      },
    });
    
    console.log("Created initial admin user with username: admin");
  }
  
  // Seed blog posts if none exist
  const blogPostCount = await db.blogPost.count();
  
  if (blogPostCount === 0) {
    const now = new Date();
    
    const blogPosts = [
      {
        title: "Why European Banks Trade Below Book — and Whether That's Justified",
        slug: "european-banks-below-book",
        excerpt: "A look at the structural discount applied to EU financials: NIM dynamics, regulatory capital drag, and what a re-rating catalyst might look like.",
        content: `# Why European Banks Trade Below Book — and Whether That's Justified

## Introduction

European banks have persistently traded below book value for over a decade, a phenomenon that reflects both structural challenges and market skepticism about the sector's profitability prospects.

## The Structural Discount

### Net Interest Margin Dynamics

European banks face compressed NIMs due to:
- Negative rate environment legacy effects
- Intense competition in retail banking
- ECB policy constraints

### Regulatory Capital Drag

Post-2008 regulatory requirements have significantly impacted returns:
- Higher capital requirements (CET1 ratios)
- Leverage ratio constraints
- Resolution and recovery planning costs

## Re-rating Catalysts

What could drive European banks back to or above book value?

1. **Sustained higher rates** improving NIM
2. **Consolidation** reducing competitive pressure
3. **Digital transformation** lowering cost-to-income ratios
4. **Regulatory relief** on capital requirements

## Conclusion

The discount to book value reflects real structural challenges, but also presents opportunities for patient investors who believe in sector transformation.

*This article is coming soon. Check back for the full analysis.*`,
        category: "Equity Research",
        author: "David Pulido",
        readTime: "8 min",
        published: false,
        featured: true,
        publishedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      },
      {
        title: "The Most Important Thing — Key Lessons from Howard Marks",
        slug: "howard-marks-most-important-thing",
        excerpt: "Second-level thinking, risk, and market cycles: the mental models that changed how I evaluate investments.",
        content: `# The Most Important Thing — Key Lessons from Howard Marks

## Introduction

Howard Marks' "The Most Important Thing" is essential reading for any serious investor. This book synthesizes decades of investing wisdom from one of the most successful distressed debt investors.

## Second-Level Thinking

First-level thinking is simplistic and superficial. Second-level thinking is deep, complex, and convoluted.

### Key Principles:
- Think about what others are thinking
- Consider second-order consequences
- Understand market psychology

## Understanding Risk

Marks redefines risk not as volatility, but as the probability of permanent loss of capital.

## Market Cycles

Understanding where we are in the cycle is crucial for positioning.

## Conclusion

These mental models fundamentally changed how I approach investment analysis and portfolio construction.

*This article is coming soon. Check back for the full analysis.*`,
        category: "Book Notes",
        author: "David Pulido",
        readTime: "6 min",
        published: false,
        featured: false,
        publishedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      },
      {
        title: "Fama-French 5-Factor Model: What It Explains and What It Doesn't",
        slug: "fama-french-five-factor-model",
        excerpt: "A practical breakdown of the five-factor framework and its implications for stock selection in European markets.",
        content: `# Fama-French 5-Factor Model: What It Explains and What It Doesn't

## Introduction

The Fama-French five-factor model extends the original three-factor model to better explain cross-sectional variation in stock returns.

## The Five Factors

1. **Market Risk (Rm - Rf)**: Overall market return minus risk-free rate
2. **Size (SMB)**: Small Minus Big - small cap premium
3. **Value (HML)**: High Minus Low - value premium
4. **Profitability (RMW)**: Robust Minus Weak - profitability premium
5. **Investment (CMA)**: Conservative Minus Aggressive - investment premium

## Practical Applications

How to use this framework in European equity selection.

## Limitations

What the model doesn't capture:
- Momentum effects
- Quality factors beyond profitability
- Market sentiment and behavioral biases

## Conclusion

The five-factor model is a powerful tool but should be complemented with fundamental analysis.

*This article is coming soon. Check back for the full analysis.*`,
        category: "Quantitative",
        author: "David Pulido",
        readTime: "7 min",
        published: false,
        featured: false,
        publishedAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      },
      {
        title: "Equity Risk Premiums: Damodaran's Framework Applied to Current Markets",
        slug: "equity-risk-premium-damodaran",
        excerpt: "Using Damodaran's ERP methodology to assess whether current market valuations make sense given the rate environment.",
        content: `# Equity Risk Premiums: Damodaran's Framework Applied to Current Markets

## Introduction

Aswath Damodaran's approach to calculating equity risk premiums provides a rigorous framework for assessing market valuations.

## The Implied ERP Approach

Rather than using historical returns, Damodaran calculates the implied ERP from current market prices:

1. Start with current index level
2. Use analyst estimates for earnings/cash flows
3. Solve for the discount rate that makes DCF equal current price
4. Subtract risk-free rate to get implied ERP

## Current Market Assessment

Applying this framework to today's markets reveals...

## Implications for Asset Allocation

How to adjust portfolio positioning based on ERP levels.

## Conclusion

The implied ERP approach provides a forward-looking measure of market risk premiums that can inform investment decisions.

*This article is coming soon. Check back for the full analysis.*`,
        category: "Macro & Markets",
        author: "David Pulido",
        readTime: "9 min",
        published: false,
        featured: false,
        publishedAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
      },
      {
        title: "Financial Crises and Credit Cycles: Patterns Worth Remembering",
        slug: "financial-crises-credit-cycles",
        excerpt: "A study of historical financial crises and the recurring patterns in credit expansion, leverage, and contagion.",
        content: `# Financial Crises and Credit Cycles: Patterns Worth Remembering

## Introduction

Financial crises throughout history share common patterns in their build-up, trigger, and aftermath.

## The Anatomy of a Credit Cycle

### Expansion Phase
- Easy credit conditions
- Rising asset prices
- Increasing leverage
- Declining risk perception

### Peak and Trigger
- Credit tightening
- Asset price reversal
- Liquidity squeeze
- Contagion begins

### Crisis and Recovery
- Deleveraging
- Asset fire sales
- Policy intervention
- Gradual recovery

## Historical Case Studies

### The 2008 Financial Crisis
Key lessons on mortgage securitization and systemic risk.

### The European Sovereign Debt Crisis
Understanding sovereign-bank doom loops.

### The 1998 LTCM Crisis
How leverage and correlation can destroy seemingly diversified portfolios.

## Pattern Recognition for Investors

How to identify warning signs in current markets.

## Conclusion

Understanding credit cycles is essential for risk management and identifying opportunities in distressed markets.

*This article is coming soon. Check back for the full analysis.*`,
        category: "Investment Ideas",
        author: "David Pulido",
        readTime: "10 min",
        published: false,
        featured: false,
        publishedAt: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
      },
    ];
    
    for (const post of blogPosts) {
      await db.blogPost.create({ data: post });
    }

    console.log(`Created ${blogPosts.length} initial blog posts`);
  }

  // Upsert additional blog posts (always runs so new posts can be added without resetting)
  const additionalPosts = [
    {
      title: "Software & SaaS Coverage — Why Traditional Valuation Frameworks Break at Scale",
      slug: "software-saas-valuation-frameworks",
      excerpt: "My perspective on the upcoming TECH coverage: why P/E ratios are useless for hypergrowth software, and what metrics actually predict long-term value creation in SaaS businesses.",
      content: `# Software & SaaS Coverage — Why Traditional Valuation Frameworks Break at Scale

## Why This Coverage Matters

When I decided to expand equity research coverage into Software & SaaS, the first challenge was methodological: almost every valuation tool I had learned in a finance classroom breaks — or at least bends badly — when applied to hypergrowth software businesses. This piece is my preliminary thinking before the full report drops.

## The Problem With P/E and EV/EBITDA

The textbook approach to valuing a company is to anchor on current profitability. A P/E of 20x sounds expensive for a bank; it sounds cheap for a company growing revenue at 40% per year. The issue is that the most interesting SaaS businesses are **deliberately unprofitable** — they are sacrificing near-term margins to acquire customers at scale, betting that those customers will generate substantial recurring revenue over multi-year horizons.

Applying EBITDA multiples to a company burning cash intentionally produces nonsense. You are penalising a business for doing exactly what a rational allocator of capital should do when the unit economics are strong enough.

## The Metrics That Actually Matter

### Customer Acquisition Cost (CAC) and CAC Payback

The central question for any SaaS business is: how long does it take to recover the cost of acquiring a customer? A **CAC payback period under 12 months** is exceptional. 18-24 months is solid. Over 36 months is a red flag — it means the business is consuming capital faster than it can generate returns.

What makes CAC analysis tricky is that it must be benchmarked against **cohort retention**. A 24-month CAC payback looks very different if year-3 churn is 5% versus 25%.

### Net Revenue Retention (NRR)

NRR — the percentage of revenue retained from existing customers including expansions, contractions, and churn — is arguably the single most important metric in SaaS. A company with **NRR above 120%** grows its revenue base from existing customers alone. It is compounding without spending another euro on sales.

Elite software businesses (think Snowflake, Veeva, Datadog in their early public years) have demonstrated NRR above 130%. This is what creates the flywheel that justifies ostensibly high EV/Revenue multiples.

### The Rule of 40

Popularised by venture capital, the **Rule of 40** states that a healthy SaaS business should have its revenue growth rate plus its free cash flow margin sum to at least 40%. It is a simple heuristic that captures the growth-efficiency tradeoff.

At 60% revenue growth with -20% FCF margin, you score 40. At 20% growth with 25% FCF margin, you also score 45. Both can be healthy businesses at different stages. The insight is that pure growth without any path to profitability is destructive; pure profitability with stagnant growth is equally concerning.

## The DCF Problem — And How to Solve It

The fundamental issue with DCFing a SaaS company is that the terminal value dominates the valuation — sometimes 80-90% of the present value comes from the terminal year. This makes the model extremely sensitive to assumptions that are, frankly, speculative: what is the sustainable growth rate of a cloud software business in 10 years?

My approach is to **reverse-engineer the DCF**: rather than solving for value given assumptions, I solve for the growth rate and margin profile that the current stock price implies. Then I ask whether those implied assumptions are achievable given the competitive landscape, TAM saturation risk, and historical analogues.

If the market is pricing in 25% perpetual growth for a company with 80% market share in a mature vertical, the valuation is untenable. If it is pricing in 10% growth for a company with 8% market share in an expanding market, there may be significant upside.

## What I Will Focus on in the Full Report

The upcoming TECH coverage will zero in on:

1. **Unit economics quality** — not just CAC and LTV in isolation, but how they evolve through different macroeconomic cycles
2. **Competitive moat durability** — switching costs, data network effects, and the risk of commoditisation by hyperscalers (AWS, Azure, GCP)
3. **Management capital allocation** — dilution via stock-based compensation is a real cost that many SaaS bulls ignore
4. **Macro sensitivity** — enterprise software budgets are more cyclical than the "recurring revenue" narrative suggests; 2022-2023 was a brutal reminder

## Conclusion

SaaS valuation is not rocket science, but it requires abandoning the reflexes built from analysing industrial companies or banks. The frameworks exist — NRR, CAC payback, Rule of 40, ARR cohort analysis — but they require discipline not to reach for the P/E multiple when the market gets expensive and the pressure to justify holdings intensifies.

The full TECH equity research report will be published in Q2 2025. Subscribe to Insights to be notified when it drops.`,
      category: "Equity Research",
      author: "David Pulido",
      readTime: "9 min",
      published: true,
      featured: false,
      publishedAt: new Date(new Date().getTime() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      title: "Energy Transition Investing — Reading the Policy Signal Through the Noise",
      slug: "energy-transition-investing-policy-signal",
      excerpt: "My view ahead of the ENR coverage launch: why renewable energy stocks are one of the hardest sectors to value correctly, and the three variables that actually drive returns.",
      content: `# Energy Transition Investing — Reading the Policy Signal Through the Noise

## The Thesis and the Complication

The energy transition is structurally the most consequential capital allocation story of the next two decades. Hundreds of billions of euros per year are flowing into solar, wind, storage, and grid infrastructure. This is not a niche theme — it is a structural reorganisation of the global energy system.

And yet, investing in it profitably is genuinely hard. The companies building the energy transition have massively underperformed the S&P 500 over the last three years. The iShares Global Clean Energy ETF peaked in early 2021 and has since shed more than 50% of its value. Understanding why — and what has to be true for the thesis to work from current levels — is the starting point for my ENR coverage.

## Why Renewables Are Difficult to Value

### The LCOE Fallacy

Analysts love to cite **Levelised Cost of Energy (LCOE)** as proof that solar and wind are now the cheapest forms of new electricity generation. The numbers are real: utility-scale solar in Spain or Texas genuinely does generate electricity at €20-30/MWh, cheaper than gas peakers at €80-120/MWh.

The problem is that LCOE ignores the **value of dispatchability**. A gas turbine generates electricity when the grid needs it most — peak demand periods, cold winter nights, windless days. A solar farm generates electricity when the sun shines, which increasingly coincides with when electricity is least valuable (midday, summer, good weather). This "cannibalisation effect" means that the value of solar output falls as solar penetration rises, even as the cost falls. LCOE does not capture this.

Serious investors need to look at **merchant price realisation** — the actual price the asset captures in the market — not nameplate capacity times spot price.

### Regulatory Risk Is Underpriced

The second problem is that renewable energy returns depend overwhelmingly on regulatory frameworks. Feed-in tariffs, Contracts for Difference (CfD), Production Tax Credits (PTC), renewable portfolio standards — the difference between a 12% IRR project and a 6% IRR project often comes down entirely to which government programme applies.

Regulatory risk is **asymmetric and hard to model**. The IRA in the United States transformed the economics of US renewables overnight. Spain retroactively cut feed-in tariffs in 2013, destroying returns for investors who had assumed policy stability. Italy did something similar. Political risk is real, and the "green transition is inevitable" narrative can cause investors to underweight it.

### The Interest Rate Sensitivity Nobody Talks About Enough

Renewable energy infrastructure is, at its core, a long-duration asset funded by debt. A solar farm or wind project generates predictable cash flows for 25-30 years against a large upfront capital cost — the textbook definition of a long-duration bond equivalent.

When the ECB or Fed raises rates from 0% to 4%+, the discount rate applied to those cash flows rises dramatically. The value of the asset falls. This is precisely what happened in 2022-2023 and explains much of the sector's underperformance. The equity story for renewables is inextricably tied to the interest rate environment.

## The Three Variables That Drive Returns

Based on my preliminary research, I believe the returns to European renewable energy equity are primarily determined by:

1. **Power Price Realisation vs. Merchant Exposure**: Companies with high proportions of contracted revenues (PPAs, CfDs) have more predictable cash flows. Those with high merchant exposure are effectively long electricity volatility — which can be a feature or a bug depending on market timing.

2. **Capital Structure Optimisation**: The best operators use project finance at the asset level to maximise leverage without recourse to the parent, while maintaining investment-grade balance sheets. The spread between the cost of project debt and the regulated/contracted return on equity is where value is created or destroyed.

3. **Pipeline Quality and Development Margins**: Utilities and IPPs with large, high-quality development pipelines (permitted sites, grid connections, offtake agreements) trade at premiums to simple asset value. Development margins — the difference between the cost to build and the market value of an operational asset — can be substantial (30-50% in some cases) and explain why Iberdrola, Ørsted, and RWE are not valued like bond proxies.

## My Sector View Ahead of Coverage Launch

I am cautiously constructive on select European renewable energy companies, but with important caveats:

- **I prefer integrated utilities over pure-play developers** at current valuations. The pure-play IPPs carry more development risk and merchant price risk for marginal incremental return.
- **Storage is the next frontier** but battery economics and revenue stacking are still evolving rapidly. Companies with storage exposure need careful unit economics analysis that most sell-side reports gloss over.
- **Offshore wind economics have deteriorated materially**: project cancellations in the US and UK have exposed cost inflation and supply chain bottlenecks that onshore wind and solar do not face to the same degree.

The full ENR equity research report — covering Iberdrola, Acciona Energía, and selected European utilities — will be published alongside the TECH report in Q2 2025.`,
      category: "Equity Research",
      author: "David Pulido",
      readTime: "11 min",
      published: true,
      featured: false,
      publishedAt: new Date(new Date().getTime() - 4 * 24 * 60 * 60 * 1000),
    },
    {
      title: "Capital Returns: The Capital Cycle Theory That Marathon Asset Management Built Its Edge On",
      slug: "capital-cycle-theory-marathon-asset-management",
      excerpt: "How Marathon Asset Management's capital cycle framework — synthesised by Edward Chancellor in 'Capital Returns' — explains why supply-side analysis beats demand forecasting in equity investing.",
      content: `# Capital Returns: The Capital Cycle Theory That Marathon Asset Management Built Its Edge On

## The Book and the Firm Behind It

In 2015, Edward Chancellor compiled and edited a collection of investment letters from **Marathon Asset Management**, the London-based global equity manager founded in 1986. The resulting book — *Capital Returns: Investing Through the Capital Cycle* — is one of the most intellectually honest and practically useful books on equity investing published in the last decade.

Marathon is not a household name. It does not manage a trillion dollars, does not have a celebrity chief investment officer, and does not feature prominently in financial media. What it has is a long-term investment record built on a framework that most equity investors pay lip service to but few actually apply rigorously: **the capital cycle**.

## What the Capital Cycle Is

The capital cycle is a deceptively simple idea. At its core, it observes that **investment returns are determined more by the supply of capital to an industry than by the demand for its products**.

This runs counter to the instinct of most equity analysts, who spend the majority of their time forecasting demand: revenue growth, market share, unit volume, pricing power. Marathon's insight — backed by decades of empirical evidence — is that demand forecasts are usually wrong, are already priced into consensus estimates, and are, in any case, the wrong thing to focus on.

What is underanalysed, and what drives actual investment returns, is the **supply side of the equation**: how much capital is flowing into the industry? Is capacity being added faster or slower than demand growth? Are competitors entering or exiting? Is ROIC above or below the cost of capital for a sustained period, and what does that imply for competitive dynamics?

## The Mechanics of the Cycle

Marathon articulates the cycle as follows:

### Phase 1 — High Returns Attract Capital

An industry generating high returns on invested capital attracts competitors. Management teams at existing companies, seeing strong margins and pricing power, reinvest aggressively to expand capacity. New entrants are attracted by the same signal. Investment banks facilitate the capital flows with equity raises and debt financing.

At the peak of this phase, the industry is awash with capital, everyone is building, and the consensus view is that demand will grow forever to absorb the new supply.

### Phase 2 — Excess Capacity Destroys Returns

The capacity additions arrive. They almost always exceed demand growth because everyone was forecasting the same rosy demand outlook simultaneously. Pricing deteriorates. Margins compress. ROIC falls below the cost of capital. Weaker operators begin to struggle; some exit.

At this phase, the consensus view flips: the industry is "structurally challenged," disrupted, or permanently impaired. The stocks are cheap, but analysts have extrapolated the bad news forever.

### Phase 3 — Capital Exits, Supply Contracts

Capital exits. Equity raises dry up. Banks become reluctant to lend. Companies cancel expansion plans, write down assets, and focus on survival or harvesting cash flows. The weakest competitors go bankrupt or sell assets at distressed prices.

This is exactly the moment — when an industry is universally hated, capital is scarce, and supply is actively being withdrawn — that **Marathon looks to invest**.

### Phase 4 — Tight Supply Drives Exceptional Returns

With reduced supply and eventually stabilising demand, pricing power returns. The surviving companies — those with the best cost positions, balance sheets, and management teams — generate exceptional returns. The cycle has reset.

## Why This Framework Beats Demand Forecasting

The elegant thing about the capital cycle framework is that supply is **observable and measurable** in ways that demand is not.

You can count the number of ships on order (shipping industry). You can measure cement capacity additions by geography. You can track rig counts and capex budgets in oil and gas. You can observe the number of new hotel rooms under construction in a market. These are hard, countable facts — not projections, not models, not management guidance.

Demand, by contrast, is inherently uncertain. It depends on GDP growth, consumer behaviour, competitor pricing, technology shifts, and dozens of other variables that no analyst can forecast reliably over a 3-5 year horizon.

Marathon's edge — and the edge available to any investor who applies this framework rigorously — comes from focusing on the **provable (supply) rather than the guessable (demand)**.

## Practical Application: Where Is the Capital Cycle Today?

Applying the framework to current markets yields some interesting observations:

**European Shipping (Bulkers and Tankers)**: The orderbook-to-fleet ratio for dry bulk and tankers is at multi-decade lows. Newbuild orders are constrained by shipyard capacity, high steel costs, and uncertainty about future fuel regulations (LNG vs. methanol vs. ammonia?). This is a classic late-phase 3 / early-phase 4 setup. The question is always timing — cycles can remain depressed longer than investors can remain solvent.

**European Utilities and Infrastructure**: Capital is flowing aggressively into renewable energy infrastructure, driven by policy incentives and ESG mandates. ROIC in wind and solar development has been compressed by cost inflation and rising interest rates. This looks more like phase 2 transitioning to phase 3 — not yet the contrarian buy.

**European Banking**: A decade of sub-cost-of-capital returns, regulatory pressure, and low rates drove capital out of the sector. The surviving institutions have the best franchises, the strongest capital ratios in history, and are now generating 15%+ ROTE in a higher-rate environment. Marathon's framework would flag this as an industry exiting the bottom of the cycle.

## The Behavioural Advantage

What makes the capital cycle framework genuinely hard to exploit — and therefore genuinely valuable — is that it requires **patience and contrarianism** that most institutional investors cannot sustain.

Buying into a hated industry when the supply cycle is at its worst point means holding through continued bad news, potential impairments, and underperformance relative to benchmark. The pressure to capitulate is immense. Career risk is real: explaining to an investment committee why you own European shipping stocks or iron ore miners when the sector is in free fall requires a conviction framework that most analysts do not have.

Marathon's long-term orientation — low turnover, multi-year holding periods, and genuine willingness to hold through the uncomfortable middle of the cycle — is what allows the framework to work in practice, not just in theory.

## Conclusion

The capital cycle theory is one of those investment frameworks that is simultaneously obvious in retrospect and psychologically nearly impossible to apply in the moment. It requires analysts to spend more time in port data, capacity reports, and industry trade publications than in earnings models and management roadshows.

*Capital Returns* by Edward Chancellor, based on Marathon Asset Management's letters, is essential reading for any investor serious about understanding why industries generate the returns they do, and how to position ahead of the next turn in the cycle. I recommend it without reservation.`,
      category: "Book Notes",
      author: "David Pulido",
      readTime: "13 min",
      published: true,
      featured: true,
      publishedAt: new Date(new Date().getTime() - 6 * 24 * 60 * 60 * 1000),
    },
    {
      title: "Top-Down Macro Hedge Funds: How Global Macro Managers Build the Views That Beat Markets",
      slug: "top-down-macro-hedge-funds-strategy",
      excerpt: "An analytical look at how the best global macro hedge funds — Bridgewater, Brevan Howard, Tudor, Caxton — construct top-down views and translate them into investable positions.",
      content: `# Top-Down Macro Hedge Funds: How Global Macro Managers Build the Views That Beat Markets

## The Top-Down Approach and Why It's Different

Most of finance is bottom-up: start with an individual company, analyse its fundamentals, and build a view on whether the stock is cheap or expensive relative to intrinsic value. This is the approach taught in CFA curricula, practiced in sell-side research departments, and used by the vast majority of long-only equity managers.

**Global macro hedge funds invert this process entirely.** They begin with the largest, most structural forces shaping the global economy — fiscal policy, monetary policy, demographic trends, trade flows, geopolitical shifts — and work downward to identify which asset classes, countries, currencies, and sectors will benefit or suffer. Individual securities, if they feature at all, are the last step, not the first.

This is the "top-down" approach: macro thesis first, instrument selection second. It is intellectually demanding, requires a genuine breadth of analytical capacity, and — when executed correctly — has produced some of the most spectacular returns in financial history.

## The Canonical Top-Down Managers

### Bridgewater Associates — Ray Dalio's Principles and the All Weather Machine

Bridgewater, managing over $100 billion at its peak, is the largest hedge fund in history and the most systematic articulator of top-down macro investing. Ray Dalio's **"Economic Machine"** framework breaks the economy into a short-term debt cycle (5-8 years), a long-term debt cycle (50-75 years), and a productivity trend, and uses this structure to explain virtually every major macro move in history.

Bridgewater's flagship Pure Alpha strategy attempts to generate alpha by building a diversified book of macro bets that are roughly risk-neutral across asset classes. Their famous **All Weather portfolio** — built around risk parity principles — is the productised version of Dalio's insight that most portfolios are implicitly concentrated in equity risk, and that diversifying by risk contribution rather than capital weight produces more stable returns.

The top-down process at Bridgewater is deeply research-driven: template-matching current conditions against historical analogues, building extensive macro dashboards, and reaching consensus through a culture of "radical transparency" and meritocratic truth-seeking.

### Brevan Howard — Systematic Discretionary Macro

Founded by Alan Howard in 2002 after leaving Credit Suisse's proprietary trading desk, Brevan Howard applies a rigorous systematic approach to discretionary macro investing. The firm is known for its exceptional risk management discipline: position sizing is conservative, drawdowns are managed tightly, and the book is constructed around **high-conviction, asymmetric opportunities** rather than high-volume trading.

Brevan Howard's top-down process begins with a house view on the key macro variables — central bank reaction functions, inflation dynamics, fiscal sustainability — and then identifies the most efficient expression of that view in derivatives markets. They are particularly known for expertise in **rates and fixed income volatility**, where macro views can be expressed with optionality that limits downside while preserving convex upside.

### Tudor Investment Corp — Paul Tudor Jones and the Behavioural Overlay

Paul Tudor Jones, founder of Tudor Investment Corp, is perhaps the most famous top-down trader alive. Jones made his reputation famously predicting and profiting from the 1987 Black Monday crash — a call built on technical analysis overlaid on a macro thesis about overvalued equities and deteriorating credit conditions.

Tudor's approach adds an important dimension often absent from purely fundamental macro: **market technicals and behavioural analysis**. Jones has argued that price action itself contains information — that the way markets move reflects the aggregate positioning and psychology of participants, which can signal turning points before fundamental catalysts are apparent.

The top-down framework at Tudor synthesises fundamental macro analysis (where is the economy in the cycle? what is the policy regime?) with technical signals (is price confirming or contradicting the thesis?) and positioning data (are the markets already crowded in the expected direction, eliminating the trade?).

### Caxton Associates — Bruce Kovner and the Process of Global Macro

Bruce Kovner, founder of Caxton Associates and later founder of CAM Capital, is another legend of global macro. Kovner's approach, as documented in Jack Schwager's *Market Wizards*, emphasises **scenario analysis over point forecasting**: rather than trying to predict exactly what will happen, build a view on the range of plausible outcomes, their probabilities, and the expected payoffs of positions in each scenario.

This is intellectually different from how most analysts operate. The standard approach is to build a base case and then argue for it. Kovner's approach is to ask: what happens to this position if I am wrong? What is my exit? How does the trade behave across multiple scenarios?

## How a Top-Down Macro View Is Actually Built

### Step 1 — The Macro Framework

The process begins with a structured assessment of where the global economy stands in the cycle. Key questions include:

- **Where are we in the credit cycle?** Is private sector leverage expanding or contracting? Are credit conditions loosening or tightening?
- **What is the monetary policy regime?** Are central banks tightening, easing, or on hold? What is the gap between policy rates and neutral rates?
- **What is the fiscal impulse?** Are governments adding or withdrawing demand from the economy? Is fiscal sustainability a constraint?
- **What are the structural tailwinds and headwinds?** Demographics, productivity growth, technological change, geopolitical realignment?

### Step 2 — Identifying the Dominant Variable

In any given period, macro markets are typically dominated by one or two key variables. In 2022, inflation and central bank policy were all that mattered. In 2020, it was fiscal stimulus and liquidity. In 2015, it was Chinese capital outflows and EM currency dynamics.

Identifying the **dominant variable** — the factor that will drive the most asset price movement over the next 6-18 months — is arguably the most important analytical decision in global macro. Getting this right means being positioned in the right asset class. Getting it wrong means making smart bets in the wrong place and underperforming regardless of analytical quality.

### Step 3 — Finding the Best Expression

Once the macro thesis is established, the top-down manager asks: **what is the most asymmetric expression of this view?**

For a view that US rates will rise faster than the market expects, the expression might be:
- Short US Treasuries outright
- Long SOFR puts (options that profit if short-term rates rise more than expected)
- Short rate-sensitive equities (utilities, REITs)
- Long the US dollar against rate-sensitive EM currencies

Each expression has different risk/reward characteristics, different liquidity profiles, and different path dependency. Skilled macro managers choose the expression that offers the best **convexity** — the largest payoff if right relative to the cost of being wrong.

### Step 4 — Risk Management and Position Sizing

This is where global macro separates good managers from great ones. The consistent characteristic of the best macro funds is **asymmetric position sizing**: they run small positions in uncertain periods and concentrate when conviction is highest and asymmetry is most favourable.

Bridgewater's risk parity approach systematises this. Tudor's "5:1 rule" — only take trades where the upside is at least five times the downside — is a heuristic expression of the same principle. Brevan Howard's tight drawdown limits enforce discipline mechanically.

## Can Top-Down Beat Markets Consistently?

The evidence is mixed, which is an honest assessment. Global macro as a strategy had exceptional decades in the 1980s and 1990s, when capital flows were liberalising, currency pegs were breaking, and macro dislocations were large and exploitable. The 2010s were more difficult: central bank intervention compressed volatility, rates in most markets moved in one direction, and correlations across assets were unusually high.

The environment since 2022 — higher inflation, more aggressive central bank cycles, geopolitical fragmentation, and the return of volatility — has been considerably better for top-down macro. Brevan Howard was up over 50% in 2022. Bridgewater had one of its best years. Tudor's macro strategies performed strongly.

The honest conclusion is that **top-down macro investing is one of the few strategies that offers genuine non-correlation to equity markets** when implemented by skilled practitioners. In a world where most factor premia are crowded and most alpha is competed away, this is a valuable property.

## What Equity Analysts Can Learn From Top-Down Thinking

Even if you are a fundamental bottom-up stock picker, integrating top-down macro thinking improves decisions at the margin in several ways:

- **Sector allocation is macro**: whether to overweight banks versus utilities versus technology is fundamentally a macro call about rates, growth, and the policy cycle.
- **Timing matters more than analysts admit**: the right stock at the wrong point in the macro cycle still underperforms. Knowing that you are buying into a rate-tightening environment should affect how you position your book.
- **The dominant variable test**: before initiating a position, ask what the dominant macro variable is right now, and whether your stock is on the right side of it.

The best investors I have studied are not purely bottom-up or purely top-down — they are **contextual**, adjusting the weight given to each input depending on where the macro cycle stands and how much macro uncertainty is embedded in asset prices.

That is the real lesson from the great global macro managers: macro context is never irrelevant, even when you are picking stocks.`,
      category: "Investment Ideas",
      author: "David Pulido",
      readTime: "15 min",
      published: true,
      featured: true,
      publishedAt: new Date(new Date().getTime() - 8 * 24 * 60 * 60 * 1000),
    },
  ];

  for (const post of additionalPosts) {
    await db.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        author: post.author,
        readTime: post.readTime,
        published: post.published,
        featured: post.featured,
        publishedAt: post.publishedAt,
      },
      create: post,
    });
  }

  console.log(`Upserted ${additionalPosts.length} additional blog posts`);
  
  // Seed projects if none exist
  const projectCount = await db.project.count();
  
  if (projectCount === 0) {
    const now = new Date();
    
    const projects = [
      {
        title: "Mi cartera",
        slug: "mi-cartera",
        category: "Gestión Personal",
        client: "David Pulido",
        description: "Seguimiento en tiempo real de mi cartera de inversiones personal, mostrando la distribución de activos y las posiciones actuales en renta variable, renta fija, criptomonedas y liquidez.",
        challenge: "Mantener una cartera diversificada y equilibrada que refleje mis objetivos de inversión a largo plazo, gestionando el riesgo mientras busco retornos consistentes en diferentes clases de activos.",
        solution: [
          "Diversificación estratégica entre renta variable (65%), renta fija (15%), crypto (10%) y liquidez (10%)",
          "Selección de activos de alta calidad con fundamentos sólidos",
          "Rebalanceo periódico para mantener la asignación objetivo",
          "Monitoreo continuo de métricas de riesgo y rendimiento",
        ],
        results: [],
        technologies: [],
        icon: "TrendingUp",
        published: true,
        publishedAt: now,
        order: 0,
      },
      {
        title: "Reestructuración Financiera Corporativa",
        slug: "reestructuracion-financiera-corporativa",
        category: "Consultoría Corporativa",
        client: "TechCorp Solutions S.A.",
        description: "Proyecto integral de reestructuración financiera para una empresa tecnológica en crecimiento que enfrentaba desafíos de liquidez y necesitaba optimizar su estructura de capital.",
        challenge: "TechCorp Solutions experimentaba un crecimiento acelerado pero su estructura financiera no estaba optimizada. Enfrentaban problemas de flujo de caja, deuda costosa, y falta de visibilidad financiera. La empresa necesitaba una transformación completa de su gestión financiera para sostener su crecimiento.",
        solution: [
          "Análisis exhaustivo de estados financieros y proyecciones",
          "Renegociación de términos con acreedores principales",
          "Implementación de sistema de gestión de tesorería",
          "Desarrollo de modelo financiero predictivo",
          "Optimización de estructura de capital",
          "Establecimiento de KPIs financieros y dashboard ejecutivo",
        ],
        results: [
          { metric: "Costos Financieros", value: "35%", change: "reducción" },
          { metric: "Flujo de Caja", value: "€2.5M", change: "mejora" },
          { metric: "Ratio Deuda/Capital", value: "40%", change: "optimización" },
          { metric: "Visibilidad Financiera", value: "Real-time", change: "implementación" },
        ],
        technologies: [
          "Excel Avanzado",
          "Power BI",
          "SAP",
          "Python (Análisis Financiero)",
          "Tableau",
        ],
        icon: "TrendingUp",
        published: true,
        publishedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        order: 10,
      },
      {
        title: "Estrategia de Inversión Patrimonial",
        slug: "estrategia-inversion-patrimonial",
        category: "Gestión Patrimonial",
        client: "Familia Empresaria (Confidencial)",
        description: "Diseño e implementación de estrategia de inversión integral para patrimonio familiar de alto valor, enfocada en preservación de capital, crecimiento sostenible y planificación sucesoria.",
        challenge: "Una familia empresaria con patrimonio significativo carecía de una estrategia de inversión coherente. Sus activos estaban concentrados en el negocio familiar y propiedades inmobiliarias, con exposición limitada a mercados financieros y sin planificación fiscal ni sucesoria adecuada.",
        solution: [
          "Análisis completo de situación patrimonial y objetivos familiares",
          "Diseño de política de inversión personalizada",
          "Diversificación estratégica en múltiples clases de activos",
          "Estructura de vehículos de inversión fiscalmente eficientes",
          "Implementación de estrategia de inversión global",
          "Establecimiento de gobierno familiar y planificación sucesoria",
        ],
        results: [
          { metric: "Diversificación", value: "8 clases", change: "de activos" },
          { metric: "Rendimiento Anual", value: "12.3%", change: "promedio" },
          { metric: "Eficiencia Fiscal", value: "28%", change: "mejora" },
          { metric: "Riesgo Cartera", value: "35%", change: "reducción" },
        ],
        technologies: [
          "Bloomberg Terminal",
          "FactSet",
          "Python (Portfolio Analytics)",
          "R (Risk Modeling)",
          "Excel VBA",
        ],
        icon: "PiggyBank",
        published: true,
        publishedAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
        order: 20,
      },
      {
        title: "Optimización Fiscal Empresarial",
        slug: "optimizacion-fiscal-empresarial",
        category: "Planificación Fiscal",
        client: "Grupo Industrial Mediterráneo",
        description: "Proyecto de optimización fiscal integral para grupo industrial con operaciones en múltiples jurisdicciones, logrando ahorros significativos y mejorando el cumplimiento normativo.",
        challenge: "El Grupo Industrial Mediterráneo operaba en 5 países con estructuras fiscales ineficientes, generando una carga tributaria excesiva y riesgos de cumplimiento. La complejidad de operaciones transfronterizas y cambios regulatorios constantes complicaban la gestión fiscal.",
        solution: [
          "Auditoría fiscal completa de todas las entidades del grupo",
          "Análisis de precios de transferencia y optimización",
          "Reestructuración de holding para eficiencia fiscal",
          "Implementación de estrategias de diferimiento fiscal legal",
          "Desarrollo de sistema de compliance fiscal automatizado",
          "Capacitación del equipo financiero interno",
        ],
        results: [
          { metric: "Carga Fiscal", value: "€3.8M", change: "ahorro anual" },
          { metric: "Tasa Efectiva", value: "22%", change: "a 16.5%" },
          { metric: "Riesgo Compliance", value: "85%", change: "reducción" },
          { metric: "Eficiencia Procesos", value: "60%", change: "mejora" },
        ],
        technologies: [
          "SAP Tax Compliance",
          "Thomson Reuters ONESOURCE",
          "Power BI",
          "Python (Tax Analytics)",
          "SharePoint",
        ],
        icon: "Calculator",
        published: true,
        publishedAt: new Date(now.getTime() - 12 * 24 * 60 * 60 * 1000), // 12 days ago
        order: 30,
      },
      {
        title: "Due Diligence para Adquisición Estratégica",
        slug: "due-diligence-adquisicion",
        category: "M&A y Due Diligence",
        client: "Private Equity Fund (Confidencial)",
        description: "Due diligence financiero exhaustivo para adquisición de empresa objetivo valorada en €45M, identificando riesgos clave y oportunidades de creación de valor post-adquisición.",
        challenge: "Un fondo de private equity estaba considerando la adquisición de una empresa manufacturera con potencial de crecimiento pero con información financiera limitada y varios red flags potenciales. Necesitaban una evaluación profunda y objetiva antes de comprometer capital significativo.",
        solution: [
          "Due diligence financiero completo (3 semanas intensivas)",
          "Análisis de calidad de earnings y ajustes normalizados",
          "Validación de proyecciones y supuestos de management",
          "Identificación de sinergias y plan de creación de valor",
          "Evaluación de estructura de capital óptima",
          "Análisis de riesgos fiscales y contingencias",
        ],
        results: [
          { metric: "Valoración", value: "€8M", change: "ajuste identificado" },
          { metric: "Sinergias", value: "€2.3M", change: "anuales proyectadas" },
          { metric: "Riesgos", value: "12 críticos", change: "identificados" },
          { metric: "ROI Esperado", value: "28%", change: "IRR 5 años" },
        ],
        technologies: [
          "Excel Avanzado (Modeling)",
          "Capital IQ",
          "PitchBook",
          "Tableau",
          "Virtual Data Room",
        ],
        icon: "FileSearch",
        published: true,
        publishedAt: new Date(now.getTime() - 18 * 24 * 60 * 60 * 1000), // 18 days ago
        order: 40,
      },
      {
        title: "Plan de Jubilación Ejecutiva",
        slug: "plan-jubilacion-ejecutiva",
        category: "Planificación Personal",
        client: "Ejecutivo Senior Sector Financiero",
        description: "Desarrollo de estrategia integral de jubilación para ejecutivo senior, optimizando recursos existentes y creando roadmap para jubilación anticipada confortable.",
        challenge: "Un ejecutivo de 52 años con ingresos altos pero ahorros insuficientes para jubilación deseaba retirarse a los 60. Necesitaba maximizar ahorros en tiempo limitado, optimizar inversiones existentes, y crear plan fiscal eficiente para fase de acumulación y retiro.",
        solution: [
          "Análisis completo de situación financiera actual y objetivos",
          "Desarrollo de plan de ahorro agresivo pero sostenible",
          "Reestructuración de cartera de inversiones existente",
          "Maximización de vehículos de ahorro con ventajas fiscales",
          "Proyecciones de múltiples escenarios de jubilación",
          "Plan de transición gradual al retiro",
        ],
        results: [
          { metric: "Tasa de Ahorro", value: "45%", change: "de ingresos" },
          { metric: "Patrimonio Proyectado", value: "€2.1M", change: "a los 60 años" },
          { metric: "Ingresos Jubilación", value: "€7,500", change: "mensuales" },
          { metric: "Probabilidad Éxito", value: "92%", change: "Monte Carlo" },
        ],
        technologies: [
          "eMoney Advisor",
          "MoneyGuidePro",
          "Excel (Retirement Planning)",
          "Monte Carlo Simulation",
          "Tax Planning Software",
        ],
        icon: "Landmark",
        published: true,
        publishedAt: new Date(now.getTime() - 22 * 24 * 60 * 60 * 1000), // 22 days ago
        order: 50,
      },
    ];
    
    for (const project of projects) {
      await db.project.create({ data: project });
    }
    
    console.log(`Created ${projects.length} initial projects`);
  }
  
  // Seed CV data if none exists
  const educationCount = await db.cVEducation.count();
  
  if (educationCount === 0) {
    const education = [
      {
        institution: "Universidad Autónoma de Madrid",
        location: "Madrid, España",
        period: "Oct 2023 - Jul 2027",
        degree: "Grado en Administración y Dirección de Empresas (ADE)",
        details: [
          "Actualmente en 3er año - GPA Esperado: 8.3",
          "Miembro activo de UAM Finance Society",
          "Programa COOPERA - Desarrollo de habilidades profesionales",
          "Especialización en Finanzas Corporativas y Análisis de Inversiones",
        ],
        order: 0,
      },
    ];
    
    for (const edu of education) {
      await db.cVEducation.create({ data: edu });
    }
    
    console.log(`Created ${education.length} CV education entries`);
  }
  
  const experienceCount = await db.cVExperience.count();
  
  if (experienceCount === 0) {
    const experience = [
      {
        position: "Audit Intern - Financial Services",
        company: "PricewaterhouseCoopers (PwC)",
        location: "Madrid, España",
        period: "Ene 2026 - Presente",
        achievements: [
          "Análisis de estados financieros de instituciones financieras",
          "Evaluación de riesgos regulatorios y cumplimiento normativo",
          "Análisis de Riesgo de Crédito y Ratios de Capital",
          "Evaluación de Perfiles de Liquidez de entidades bancarias",
        ],
        order: 0,
      },
      {
        position: "Equity Analyst (Student Fund)",
        company: "Arcanix Fund",
        location: "Madrid, España",
        period: "Sept 2025 - Presente",
        achievements: [
          "Análisis fundamental de empresas cotizadas (DCF, DDM, Multiples)",
          "Valoración de empresas y preparación de reportes de inversión",
          "Especialización en análisis del Sector Bancario europeo",
          "Gestión de cartera con 2M€ AuM (Belgian Fund)",
        ],
        order: 1,
      },
      {
        position: "Digital Marketing Analyst",
        company: "Unigow SL",
        location: "Madrid, España",
        period: "Oct 2022 - Jul 2023",
        achievements: [
          "Inicio en el ecosistema startup EdTech",
          "Análisis de funnels de adquisición y optimización de conversión",
          "Estrategia de contenido SEO y crecimiento digital",
          "Contribución a +15% Revenue Growth y preparación de Investor Pitch Deck",
        ],
        order: 2,
      },
    ];
    
    for (const exp of experience) {
      await db.cVExperience.create({ data: exp });
    }
    
    console.log(`Created ${experience.length} CV experience entries`);
  }
  
  const activitiesCount = await db.cVActivity.count();
  
  if (activitiesCount === 0) {
    const activities = [
      {
        title: "3rd Place - Investment League",
        period: "Nov 2023 - Oct 2024",
        description: [
          "Gestión de cartera multi-activo en competición contra más de 70 equipos universitarios",
          "31% Total Return anual gestionando portfolio diversificado",
          "30+ Decisiones de Inversión fundamentadas en análisis técnico y fundamental",
          "Uso de AI for Equity Research para optimización de decisiones",
        ],
        order: 0,
      },
      {
        title: "Árbitro de Fútbol (Referee)",
        period: "Oct 2024 - Presente",
        description: [
          "RFEF (Real Federación Española de Fútbol) - Árbitro oficial",
          "Gestión de conflictos y toma de decisiones rápida bajo presión",
          "Más de 300 partidos arbitrados en diferentes categorías",
          "Desarrollo de habilidades de liderazgo, pensamiento crítico y gestión de presión",
        ],
        order: 1,
      },
    ];
    
    for (const activity of activities) {
      await db.cVActivity.create({ data: activity });
    }
    
    console.log(`Created ${activities.length} CV activity entries`);
  }
  
  const certificationsCount = await db.cVCertification.count();
  
  if (certificationsCount === 0) {
    const certifications = [
      { name: "CFA Level I Candidate (En preparación)", order: 0 },
      { name: "Bloomberg Market Concepts (BMC)", order: 1 },
      { name: "Excel Avanzado para Análisis Financiero", order: 2 },
      { name: "Python para Finanzas - DataCamp", order: 3 },
      { name: "Financial Modeling Fundamentals", order: 4 },
    ];
    
    for (const cert of certifications) {
      await db.cVCertification.create({ data: cert });
    }
    
    console.log(`Created ${certifications.length} CV certification entries`);
  }
  
  const skillsCount = await db.cVSkill.count();
  
  if (skillsCount === 0) {
    const skills = [
      { name: "Excel Avanzado (VBA, Power Query, Tablas Dinámicas)", order: 0 },
      { name: "Python (Pandas, NumPy, Financial Analysis)", order: 1 },
      { name: "Bloomberg Terminal", order: 2 },
      { name: "Alteryx (Data Analytics)", order: 3 },
      { name: "SQL (PostgreSQL, MySQL)", order: 4 },
      { name: "Power BI y Tableau", order: 5 },
      { name: "Financial Modeling (DCF, DDM, Multiples)", order: 6 },
      { name: "SAP (Experiencia en auditoría)", order: 7 },
    ];
    
    for (const skill of skills) {
      await db.cVSkill.create({ data: skill });
    }
    
    console.log(`Created ${skills.length} CV skill entries`);
  }
  
  const languagesCount = await db.cVLanguage.count();
  
  if (languagesCount === 0) {
    const languages = [
      { language: "Español", level: "Nativo", order: 0 },
      { language: "Inglés", level: "Avanzado (C1)", order: 1 },
      { language: "Francés", level: "Básico (A2)", order: 2 },
    ];
    
    for (const lang of languages) {
      await db.cVLanguage.create({ data: lang });
    }
    
    console.log(`Created ${languages.length} CV language entries`);
  }
}

setup()
  .then(() => {
    console.log("setup.ts complete");
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
