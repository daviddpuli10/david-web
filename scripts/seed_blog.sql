CREATE TABLE IF NOT EXISTS "BlogPost" (
  id SERIAL PRIMARY KEY,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "publishedAt" TIMESTAMP(3),
  published BOOLEAN NOT NULL DEFAULT false,
  featured BOOLEAN NOT NULL DEFAULT false,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL,
  image TEXT,
  author TEXT NOT NULL DEFAULT 'Financial Expert',
  "readTime" TEXT NOT NULL DEFAULT '5 min',
  CONSTRAINT "BlogPost_slug_key" UNIQUE (slug)
);

CREATE TABLE IF NOT EXISTS "Project" (
  id SERIAL PRIMARY KEY,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "publishedAt" TIMESTAMP(3),
  published BOOLEAN NOT NULL DEFAULT false,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  category TEXT NOT NULL,
  client TEXT NOT NULL,
  description TEXT NOT NULL,
  challenge TEXT NOT NULL,
  solution TEXT[] NOT NULL DEFAULT '{}',
  results JSONB NOT NULL DEFAULT '[]',
  technologies TEXT[] NOT NULL DEFAULT '{}',
  image TEXT,
  icon TEXT NOT NULL DEFAULT 'TrendingUp',
  documents TEXT[] NOT NULL DEFAULT '{}',
  "order" INT NOT NULL DEFAULT 999,
  CONSTRAINT "Project_slug_key" UNIQUE (slug)
);

CREATE TABLE IF NOT EXISTS "ContactSubmission" (
  id SERIAL PRIMARY KEY,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS "AdminUser" (
  id SERIAL PRIMARY KEY,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  username TEXT NOT NULL,
  password TEXT NOT NULL,
  CONSTRAINT "AdminUser_username_key" UNIQUE (username)
);

CREATE TABLE IF NOT EXISTS "CVEducation" (
  id SERIAL PRIMARY KEY,
  institution TEXT NOT NULL,
  location TEXT NOT NULL,
  period TEXT NOT NULL,
  degree TEXT NOT NULL,
  details TEXT[] NOT NULL DEFAULT '{}',
  "order" INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS "CVExperience" (
  id SERIAL PRIMARY KEY,
  position TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT NOT NULL,
  period TEXT NOT NULL,
  achievements TEXT[] NOT NULL DEFAULT '{}',
  "order" INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS "CVActivity" (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  period TEXT NOT NULL,
  description TEXT[] NOT NULL DEFAULT '{}',
  "order" INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS "CVCertification" (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  "order" INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS "CVSkill" (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  "order" INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS "CVLanguage" (
  id SERIAL PRIMARY KEY,
  language TEXT NOT NULL,
  level TEXT NOT NULL,
  "order" INT NOT NULL DEFAULT 0
);

-- ARTICLE 1: Featured - European Banks
INSERT INTO "BlogPost" (title, slug, excerpt, content, category, author, "readTime", featured, published, "publishedAt", "createdAt")
VALUES (
  'Why European Banks Trade Below Book — and Whether That''s Justified',
  'european-banks-below-book',
  'A look at the structural discount applied to EU financials: NIM dynamics, regulatory capital drag, and what a re-rating catalyst might look like.',
  E'For anyone who has spent time looking at European bank valuations, the first thing that jumps out is how persistently they trade below book value. We are talking about institutions with hundreds of years of history, dominant market positions, and increasingly healthy capital ratios — yet the market prices them at 60, 70, sometimes 80 cents on the dollar relative to their net assets. That is the puzzle I have been trying to solve.\n\n## The P/B Ratio and What It Actually Means\n\nA price-to-book ratio below 1x means the market believes the bank is worth less as a going concern than if you liquidated it tomorrow. For manufacturing companies this can make sense — maybe the assets are obsolete. But banks? Their assets are mostly loans and securities, theoretically liquid.\n\nThe answer lies in the denominator: book value for a bank is an accounting construct heavily influenced by loan loss provisions, fair value adjustments, and regulatory capital requirements. When investors apply a P/B discount to European banks, they are really saying: I do not trust the book value to be real, and I do not think you can generate enough ROE to justify the capital deployed. Both concerns are legitimate.\n\n## The ROE Problem\n\nThe structural issue is simple: if a bank''s cost of equity (CoE) is 10% and its return on equity (ROE) is 7%, it is destroying value for shareholders every quarter. A P/B below 1x is the rational outcome.\n\nEuropean banks have structurally underearned their cost of equity for much of the past decade. The reasons:\n\n- **Low interest rates**: The ECB''s negative rate policy (from 2014 to 2022) crushed net interest margins. Banks could not pass negative rates on to retail depositors, so they essentially subsidised the liability side.\n- **Regulatory capital inflation**: Basel III and CRD IV requirements pushed CET1 ratios up significantly, diluting ROE mechanically. More capital per unit of risk-weighted assets means lower returns.\n- **Legacy NPLs**: Southern European banks — especially Italy, Spain, Greece — carried massive non-performing loan portfolios post-2012 sovereign crisis. Provisioning costs ate into earnings for years.\n- **Cost structure**: European banking remains chronically inefficient relative to US peers. Cost-to-income ratios of 55–65% versus sub-50% for the best US banks.\n\n## The NIM Dynamic: Why Rate Hikes Matter\n\nThe 2022–2024 rate cycle changed something fundamental. As the ECB raised rates from -0.5% to 4%, NIMs expanded dramatically — especially for banks with large floating-rate loan books.\n\nIntesa Sanpaolo (ISP), for example, saw its Net Interest Income jump from around €10bn in 2021 to over €15bn by 2023. That is a 50% increase driven primarily by rate repricing. The market initially underestimated how long higher rates would stay and how much would drop to the bottom line.\n\nThe key question now is deposit repricing speed. In rate-up cycles, banks benefit because loans reprice faster than deposits. As cuts arrive, the reverse happens. Banks with the stickiest, lowest-beta deposit bases — retail-heavy, domestic franchises — should be most resilient to NIM compression.\n\n## Regulatory Capital: The Permanent Drag\n\nOne underappreciated headwind is the ongoing capital consumption from regulatory evolution. Basel IV implementation (starting 2025) will raise output floor requirements, potentially forcing banks to hold more capital even if their internal models suggest otherwise.\n\nThis matters because capital is the denominator in ROE. If regulators force you to hold more of it, your returns fall even if underlying profitability is unchanged. The market anticipates this and discounts accordingly.\n\nHowever, several large European banks are actually over-capitalised relative to their minimums. ISP, for instance, has consistently operated well above its SREP requirements, generating excess capital returned via dividends and buybacks.\n\n## What Would Drive a Re-Rating?\n\nFor European banks to re-rate towards or above book value, a few things need to happen:\n\n**1. Sustained ROE above cost of equity**: Investors need to believe current earnings are structural, not cyclical. A few quarters of strong results are not enough — you need guidance visibility and evidence that costs are under control.\n\n**2. Capital return credibility**: Banks that consistently execute buybacks and progressive dividends signal confidence in their capital position. This also mechanically reduces book value per share, compressing the denominator and raising P/B optically.\n\n**3. NPL resolution**: In Italy especially, the post-AQR NPL clearance has been dramatic. Gross NPE ratios at major Italian banks have fallen from 15–18% in 2017 to sub-4% today. That legacy concern is largely resolved.\n\n**4. Rate normalisation story**: The market needs to underwrite a world where rates settle somewhere between the pre-2022 zero and the 2023 peak and model what bank earnings look like in that environment.\n\n## My View\n\nI spent significant time on Intesa Sanpaolo for the Arcanix Fund research. Running a DDM and DCF analysis, the stock screened as undervalued even under conservative assumptions: declining NII, normalised cost of credit of ~60bps, cost of equity of ~11%.\n\nThe market is too pessimistic on the durability of NIM improvement and too focused on the rate headwind narrative. The real story is the structural transformation of Italian banking that has occurred over the past five years and is not fully priced in.\n\nEuropean banks are not cheap because they are low quality. They are cheap because investors have a decade of trauma priced in. As that unwinds, a re-rating towards book — and possibly above — is the base case.\n\n*Full methodology and financial model available in the ISP Equity Research Report under Investment Ideas.*',
  'Equity Research',
  'David Pulido',
  '8 min',
  true,
  true,
  NOW(),
  NOW()
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title, excerpt = EXCLUDED.excerpt, content = EXCLUDED.content,
  category = EXCLUDED.category, author = EXCLUDED.author, "readTime" = EXCLUDED."readTime",
  featured = EXCLUDED.featured, published = EXCLUDED.published, "publishedAt" = EXCLUDED."publishedAt";

-- ARTICLE 2: Howard Marks
INSERT INTO "BlogPost" (title, slug, excerpt, content, category, author, "readTime", featured, published, "publishedAt", "createdAt")
VALUES (
  'The Most Important Thing — Key Lessons from Howard Marks',
  'howard-marks-most-important-thing',
  'Second-level thinking, risk, and market cycles: the mental models that changed how I evaluate investments.',
  E'I picked up *The Most Important Thing* after seeing it on basically every serious investor reading list. It is Howard Marks distilling 40+ years of investing wisdom into a set of interconnected ideas. Most finance books I have read are either too theoretical or too narrative — this one threads the needle well.\n\n## Second-Level Thinking\n\nThis is the concept that hit me hardest. First-level thinking says: This is a great company, I should buy it. Second-level thinking says: This is a great company, but is it a better company than everyone else thinks, and is that already reflected in the price?\n\nThe distinction sounds obvious but it is not. When I first started building stock screens and looking at companies, I was almost entirely a first-level thinker — looking for good businesses without asking whether the market had already priced in the goodness. Marks makes the point that you cannot beat the market by agreeing with consensus; you have to be right when the consensus is wrong.\n\nThis reframed how I look at European banks. The consensus view is that they are value traps — low ROE, regulatory burden, rate-exposed. But if everyone already believes that, and it is reflected in sub-0.7x P/B multiples, maybe the question is not whether European banks are great, but whether they are less bad than the market thinks. That is a second-level question.\n\n## Risk: Not Volatility, But Permanent Capital Loss\n\nMarks has a specific definition of risk that differs from the textbook. In most finance courses — and I include my own degree here — risk equals volatility. Beta. Standard deviation. Marks says that is wrong, or at least incomplete.\n\nReal risk is the probability of permanently losing money. Volatility is just noise. A stock that falls 30% and recovers is not risky in Marks'' sense — you just need the temperament to hold. A bond that looks safe but defaults is genuinely risky.\n\nThis clicks with the Rule 1 / Rule 2 idea, but Marks adds more nuance: risk is inherently unknowable in advance. You cannot quantify it precisely. What you can do is identify when it is high (late-cycle markets, stretched valuations, excessive optimism) and when it is low (pessimism, underpricing of normalisation).\n\n## The Cycle and the Pendulum\n\nOne of the most practically useful frameworks is Marks'' description of market cycles as a pendulum swinging between greed and fear. The pendulum spends very little time at the centre — it is almost always closer to one extreme.\n\nHe is not saying you can time the market. He is saying that when everyone is bullish and assets are expensive, expected returns going forward are lower. When everyone is pessimistic and assets are cheap, expected returns are higher. This is tautological but surprisingly easy to forget in the middle of a bull run.\n\nI think about this when looking at credit markets. High-yield spreads were historically compressed in 2021. Investment grade was pricing in almost no default risk. Marks would have said: pendulum far to the greed side, reduce risk. By mid-2022, spreads had blown out — the pendulum had swung.\n\n## Being Contrarian — But Correctly\n\nOne of Marks'' central warnings is that being contrarian is necessary but not sufficient. Buying what is unpopular gets you in trouble if the thing is unpopular for good reasons. You have to be contrarian *and right* — which means having a differentiated analysis that explains why the consensus is wrong.\n\nThe edge in investing comes from being different and being right. That is hard. It requires doing independent analysis and being willing to hold uncomfortable positions.\n\n## What I Took Away\n\nThree concrete lessons I am applying now:\n\n**1. Always ask what is in the price?** Before buying anything, I try to articulate what the market is implicitly assuming, and then ask whether I think that is right. If I cannot describe what is priced in, I do not fully understand the trade.\n\n**2. Risk control compounds better than return maximisation.** Avoiding the big mistakes compounds better than chasing the big wins. This is hard to internalise at 20 when you feel like you should be swinging for the fences — but the math supports it consistently.\n\n**3. Calibrate to the cycle, not just the asset.** A good asset purchased at the wrong point in the cycle can still be a bad investment. I try to look at where we are in credit cycles, rate cycles, and earnings cycles before sizing any position.\n\nThe book does not give you a formula — there is no screener output that generates alpha. What it gives you is a mental framework for thinking under uncertainty, which is the actual job of investing. I will probably re-read it every year.',
  'Book Notes',
  'David Pulido',
  '6 min',
  false,
  true,
  NOW(),
  NOW()
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title, excerpt = EXCLUDED.excerpt, content = EXCLUDED.content,
  category = EXCLUDED.category, author = EXCLUDED.author, "readTime" = EXCLUDED."readTime",
  featured = EXCLUDED.featured, published = EXCLUDED.published, "publishedAt" = EXCLUDED."publishedAt";

-- ARTICLE 3: Fama-French
INSERT INTO "BlogPost" (title, slug, excerpt, content, category, author, "readTime", featured, published, "publishedAt", "createdAt")
VALUES (
  'Fama-French 5-Factor Model: What It Explains and What It Doesn''t',
  'fama-french-five-factor-model',
  'A practical breakdown of the five-factor framework and its implications for stock selection in European markets.',
  E'If you have spent any time in quantitative finance — or just read a CFA curriculum — you have encountered the Capital Asset Pricing Model. One factor, one beta, done. Then Fama and French showed up and things got considerably more interesting.\n\n## From CAPM to Three Factors\n\nThe original CAPM says the only thing that should explain stock returns — beyond the risk-free rate — is market beta (sensitivity to the overall market). Every other source of return is either noise or genuine alpha.\n\nFama and French (1992) found that was empirically wrong. Two additional factors were explaining significant chunks of the cross-section of returns:\n\n- **Size (SMB — Small Minus Big)**: Small-cap stocks have historically outperformed large-caps on a risk-adjusted basis.\n- **Value (HML — High Minus Low)**: High book-to-market stocks (value) have historically outperformed low book-to-market stocks (growth).\n\nThis was already uncomfortable for CAPM believers. But it got worse.\n\n## The Two New Factors (2015)\n\nIn 2015, Fama and French extended the model to five factors:\n\n**Profitability (RMW — Robust Minus Weak)**: Companies with high operating profitability outperform low-profitability companies. This captures something the value factor misses — a stock can be cheap and still be a terrible investment if it earns nothing on its capital.\n\n**Investment (CMA — Conservative Minus Aggressive)**: Companies that invest conservatively (low asset growth) tend to outperform aggressive investors. This relates to the idea that companies overinvesting at the wrong point in the cycle frequently destroy value through poor capital allocation.\n\nThe five-factor model became the standard framework in most academic factor research post-2015.\n\n## What It Actually Explains\n\nThe model is good at explaining the cross-section of returns — why some categories of stocks (cheap, profitable, small) have historically beaten others.\n\nFor practical stock selection, the factors give you a language for decomposing sources of return:\n\n- Am I generating returns because I am exposed to the market? (Market beta)\n- Because I tilt toward small caps? (SMB)\n- Because I buy cheap stocks? (HML)\n- Because I favour high-quality earners? (RMW)\n- Because I avoid over-investors? (CMA)\n\nThis matters because some of these returns are just compensated risk — you are accepting more volatility for a premium. Others may represent genuine inefficiencies. The distinction is important for understanding whether a strategy is sustainable.\n\n## What It Does Not Explain\n\n**1. Momentum**: The single most documented factor in finance — stocks that have outperformed recently tend to keep outperforming over 3–12 month horizons. Fama and French specifically excluded it from their five-factor model. But momentum has survived every attempt to explain it away by other factors.\n\n**2. Quality beyond RMW**: RMW is a crude profitability measure. Practitioners have found that composite quality scores combining margins, earnings stability, accruals quality, and balance sheet strength are more predictive than RMW alone.\n\n**3. Factor cyclicality**: All factors go through extended periods of underperformance. Value underperformed for nearly a decade (2010–2020) — an entire generation of investors gave up on it before it came back strongly in 2022.\n\n**4. European market specifics**: The factors were primarily calibrated on US data. Applied to European markets — smaller capitalisation, different sector composition, less liquid, more fragmented — the performance is weaker and less consistent. This has been documented extensively.\n\n## Practical Implications for Stock Selection\n\nWhen I am evaluating a stock, I do not mechanically apply Fama-French scores. But the framework consistently informs my thinking:\n\n- When I find a cheap stock, I ask whether it is cheap because of genuine misvaluation or because it is a value trap with structurally poor profitability (which RMW would flag).\n- When evaluating a portfolio, I ask whether the returns I am seeing are factor-exposed (systematic, and therefore not really alpha) or stock-specific (idiosyncratic, and potentially sustainable).\n- When reviewing historical returns of any strategy, I ask whether they survive factor adjustment. A lot of apparent alpha disappears once you control for value, size, and profitability exposures.\n\nThe model is a tool, not a truth. It is a better starting point than CAPM and a worse ending point than you need for real investment decisions. But ignoring it entirely would be like doing structural analysis without accounting for stress — technically possible, but you are probably missing something important.',
  'Quantitative',
  'David Pulido',
  '7 min',
  false,
  true,
  NOW(),
  NOW()
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title, excerpt = EXCLUDED.excerpt, content = EXCLUDED.content,
  category = EXCLUDED.category, author = EXCLUDED.author, "readTime" = EXCLUDED."readTime",
  featured = EXCLUDED.featured, published = EXCLUDED.published, "publishedAt" = EXCLUDED."publishedAt";

-- ARTICLE 4: Damodaran ERP
INSERT INTO "BlogPost" (title, slug, excerpt, content, category, author, "readTime", featured, published, "publishedAt", "createdAt")
VALUES (
  'Equity Risk Premiums: Damodaran''s Framework Applied to Current Markets',
  'equity-risk-premiums-damodaran',
  'Using Damodaran''s ERP methodology to assess whether current market valuations make sense given the rate environment.',
  E'Every time I run a DCF model, I end up staring at the WACC input and feeling vaguely uncomfortable. The cost of equity — built from a risk-free rate plus a risk premium — is theoretically the most important number in the model, and also the one we know the least about.\n\nDamodaran''s framework for thinking about Equity Risk Premiums (ERPs) is the most rigorous attempt I have encountered to make this number less arbitrary.\n\n## What the ERP Actually Is\n\nThe Equity Risk Premium is the excess return that investors demand for investing in equities over and above a risk-free asset (typically a 10-year government bond). It is the price of bearing the uncertainty of equity cash flows.\n\nThere are three broad approaches to estimating it:\n\n**Historical ERPs**: Look at what equities have actually returned over bonds historically. Damodaran publishes annual data going back to 1928. US equity has returned roughly 4–5% annually above T-bonds over the long run. The problem: historical premiums carry enormous standard errors and are heavily time-period sensitive.\n\n**Survey-based ERPs**: Ask CFOs and institutional investors what return they require. These tend to cluster 4–6% but are vulnerable to recency bias — they go up after drawdowns and down after bull markets, almost exactly backwards from what rational forward-looking pricing should show.\n\n**Implied ERPs**: This is Damodaran''s preferred method, and the most conceptually elegant. Start from current market prices, assume the market is rational in the aggregate, and solve backwards for the risk premium embedded in today''s prices.\n\n## The Implied ERP Calculation in Practice\n\nThe implied ERP works roughly like this:\n\n1. Take the current market level (S&P 500 or relevant index)\n2. Project expected dividends and buybacks for the next 5 years using analyst consensus or Gordon Growth inputs\n3. Apply a terminal growth assumption (typically nominal GDP growth of 4–5%)\n4. Solve for the discount rate that equates the present value of all future cash flows to the current index level\n5. Subtract the current 10-year risk-free rate to isolate the equity risk premium\n\nThis gives you a current, market-implied ERP — what the marginal investor is pricing today. Damodaran publishes this monthly. I check it regularly when thinking about asset allocation.\n\n## Why This Matters for Reading Markets\n\nIn January 2021, the implied ERP on the S&P 500 was around 4.7% — slightly above the long-run average. But the risk-free rate was only 0.5%. The total equity discount rate was just 5.2%.\n\nBy October 2023, rates had risen to 5%, and the market had sold off significantly. The implied ERP sat around 4.3%. Total equity cost of capital: approximately 9.3%. That is a massive increase in the required return — which explains most of the multiple compression we saw in 2022 across long-duration assets.\n\nThe framework forces you to be explicit about what you are betting on: rates, earnings, or risk sentiment. You cannot have a market view without a view on all three.\n\n## What Is Priced In Now\n\nAs of early 2026, the implied ERP on the S&P 500 appears compressed relative to historical averages — somewhere in the 3.5–4% range depending on assumptions. This means one of:\n\n1. The market expects significantly higher earnings growth than consensus (plausible with AI-related productivity effects)\n2. Investors are willing to accept lower compensation for equity risk than historically\n3. The market is genuinely expensive relative to fundamentals\n\nThe framework does not tell you which is true. But it forces the right question: am I comfortable owning equities at an implied ERP of 3.5–4%? With a risk-free rate around 4.5%, your total expected equity return is roughly 8% — below the historical average of ~10% — and you are taking full equity volatility to get there.\n\n## Country-Specific ERPs: Where It Gets Interesting for European Investors\n\nDamodaran publishes country-specific ERPs, adjusted for sovereign risk. Italy has a meaningfully higher ERP than Germany, which has a higher ERP than Switzerland.\n\nWhen I was working on the Intesa Sanpaolo analysis, I used an Italian equity risk premium of approximately 8–9%, significantly above the US equivalent. This flows through to a higher WACC, which flows through to a lower DCF valuation — which is one reason European banks trade at such deep discounts to their US peers.\n\nUnderstanding the ERP at the country level is the starting point for explaining European equity discounts, not the conclusion. The conclusion requires asking whether that risk premium is correctly calibrated or whether it embeds excessive pessimism. That is where the actual investment edge lies.\n\n## Takeaway\n\nValuation is fundamentally a formalised way of asking: what am I getting for my money? The ERP is the most fundamental answer to that question for equity investors. Engaging seriously with it is the difference between a model that tells you what you already believe and one that might actually change your mind.',
  'Macro & Markets',
  'David Pulido',
  '7 min',
  false,
  true,
  NOW(),
  NOW()
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title, excerpt = EXCLUDED.excerpt, content = EXCLUDED.content,
  category = EXCLUDED.category, author = EXCLUDED.author, "readTime" = EXCLUDED."readTime",
  featured = EXCLUDED.featured, published = EXCLUDED.published, "publishedAt" = EXCLUDED."publishedAt";

-- ARTICLE 5: Financial Crises
INSERT INTO "BlogPost" (title, slug, excerpt, content, category, author, "readTime", featured, published, "publishedAt", "createdAt")
VALUES (
  'Financial Crises and Credit Cycles: Patterns Worth Remembering',
  'financial-crises-credit-cycles',
  'A study of historical financial crises and the recurring patterns in credit expansion, leverage, and contagion.',
  E'There is a pattern to financial crises that you notice once you have read about enough of them. It is not inevitable — no cycle is — but it is remarkably consistent across countries, decades, and asset classes. Learning to recognise the pattern is, I think, one of the highest-ROI things a young investor can do.\n\n## The Credit Cycle as the Master Cycle\n\nRay Dalio calls credit the most important factor in understanding economic cycles. I think he is right. Here is the basic mechanism:\n\n**Expansion**: Economic growth encourages lending. Credit conditions ease as lenders compete for borrowers. Asset prices rise, which inflates collateral values, which enables more borrowing. Leverage increases across the system — often invisibly, through financial engineering that disperses risk without eliminating it.\n\n**Euphoria**: At some point, asset prices have been rising long enough that they feel safe. Diversified portfolios are actually correlated because everything has been inflated by the same credit expansion. Risk premiums compress. The vocabulary changes — assets are not overvalued, they are fairly priced given the new environment. This is Reinhart and Rogoff''s "This Time Is Different" syndrome.\n\n**Reversal**: Something breaks the chain. Sometimes it is a single visible trigger. Sometimes it is a gradual repricing that accelerates. Credit tightens. Collateral values fall. Borrowers are squeezed. The cycle feeds on itself in reverse.\n\n**Crisis**: Forced selling, deleveraging, credit contraction. If the cycle was large enough, systemic.\n\n## Three Crises Worth Studying Closely\n\n**The 2008 Global Financial Crisis**\n\nThe proximate cause was US subprime mortgage defaults triggering losses at over-leveraged financial institutions. The structural cause was a decade of easy credit, rising house prices, and financial engineering that obscured risk — CDOs, synthetic CDOs, CLOs — spreading it through the system without reducing it.\n\nThe contagion mechanism was counterparty exposure. When Lehman Brothers failed in September 2008, nobody in the market knew who else held Lehman risk or who had insured whom against what. The rational response was to pull back from everyone simultaneously. Credit markets froze within days.\n\n**The 2012 Eurozone Sovereign Crisis**\n\nA different kind of credit crisis: not private leverage, but public debt. Countries like Greece, Portugal, and Ireland had borrowed cheaply under euro convergence assumptions — the implicit guarantee of a shared currency eliminated their risk premiums. When that assumption was questioned, sovereign spreads exploded.\n\nThe "doom loop" is the mechanism worth understanding: banks held sovereign bonds as safe assets. When sovereign bonds became unsafe, banks suffered losses on their holdings. Weakened banks required government support. Government finances deteriorated, pushing sovereign spreads higher. Which further damaged bank balance sheets. A self-reinforcing spiral.\n\nItaly avoided the worst of it — partly due to ECB intervention (Draghi''s "whatever it takes" in July 2012 is arguably the most effective central bank communication in modern history) and partly because Italian household savings provided a domestic bid for sovereign debt.\n\n**The 2020 COVID Shock**\n\nNot a credit crisis in the traditional sense — the trigger was exogenous. But March 2020 showed how quickly credit can freeze even when underlying credit quality is not the problem. Corporate bond spreads exploded within days. Leveraged loan markets shut. Even money market funds faced runs, echoing 2008.\n\nThe Fed''s response within days — buying corporate bonds for the first time in its history — was historically unprecedented and prevented a liquidity shock from becoming a solvency crisis.\n\n## What Makes a Crisis Systemic?\n\nNot all credit events become crises. Three factors consistently determine whether a disruption becomes systemic:\n\n**Leverage**: The more leveraged the system, the smaller the trigger needed to cause forced selling. In 2008, some institutions operated at 30:1 leverage — a 3% decline in asset values wiped out equity.\n\n**Correlation and contagion**: If everyone holds similar assets and funds with similar short-term creditors, a shock to one sector rapidly spreads to all. Diversification that appeared real in normal conditions disappears precisely when you need it.\n\n**Liquidity mismatch**: Borrowing short to lend long is the basic banking model — it is also the basic fragility. When short-term funding pulls out (as happened to Northern Rock in 2007 and Silicon Valley Bank in 2023), the long-term asset book cannot be liquidated fast enough to meet withdrawals without realising losses.\n\n## Warning Signs I Watch For\n\nReading Kindleberger''s *Manias, Panics, and Crashes* and Reinhart/Rogoff''s *This Time Is Different* gave me a working list of elevated-risk indicators:\n\n- Credit growth significantly outpacing nominal GDP for an extended period\n- Rising asset prices being cited as justification for further borrowing (circular logic)\n- New financial instruments claiming to eliminate risk rather than transfer it\n- Risk premiums compressing simultaneously across uncorrelated asset classes\n- Widespread use of the phrase "it is different this time" — in any variant\n- An unusual number of people telling you that caution is for people who do not understand the opportunity\n\n## The Investor Implication\n\nYou cannot time credit cycles precisely. But you can adjust positioning based on where you think you are in the cycle. In late-cycle environments — compressed spreads, high leverage, easy conditions — reducing credit risk and building liquidity makes sense even before you know when the turn comes. In post-crisis environments — wide spreads, forced deleveraging, deep pessimism — adding credit exposure has historically generated significant returns.\n\nThe lesson from every crisis I have studied: the returns in credit come from two sources — the coupon, and the reversion of spreads from stressed to normal. The risk is that spreads go from stressed to more stressed before they revert.\n\nWhat I find intellectually humbling about studying financial crises is that they always seem obvious in retrospect. Everyone can now identify the 2008 housing bubble. Few saw it in real time — not because they were stupid, but because incentives, narratives, and anchoring effects made it genuinely hard to see what was right in front of you. That is worth remembering every time I think I am seeing something clearly.',
  'Investment Ideas',
  'David Pulido',
  '8 min',
  false,
  true,
  NOW(),
  NOW()
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title, excerpt = EXCLUDED.excerpt, content = EXCLUDED.content,
  category = EXCLUDED.category, author = EXCLUDED.author, "readTime" = EXCLUDED."readTime",
  featured = EXCLUDED.featured, published = EXCLUDED.published, "publishedAt" = EXCLUDED."publishedAt";
