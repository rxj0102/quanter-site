// Everything you edit by hand lives here. Chart data is in evidence.json, built by
// scripts/build_evidence.py from the study repositories.

export const GITHUB = "https://github.com/rxj0102";

export const contact = {
  github: { label: "GitHub: rxj0102", href: GITHUB },
  email: "rajvardhanjadhav124@gmail.com",
  linkedin: "https://www.linkedin.com/in/rajvardhan-jadhav-03b201228",
  portfolio: "https://rxj0102.github.io",
};

export interface Study {
  slug: string; // used in the URL: /research/<slug>
  title: string;
  question: string;
  status: "In progress" | "Published";
  updated: string;
  data: string;
  method: string;
  result: string;
  limit: string;
  figure?: string; // caption for figureSrc
  figureSrc?: string; // image under /public, taken from the repository's own output
  short: string; // one line for the homepage
  minor?: boolean; // listed under more work instead of the main studies
  chart: string; // caption for the main chart, drawn by components/Evidence.tsx
  span: string; // period and size of the test, for the facts list
  why?: string; // case study pages: the reason this question was picked
  problems?: { title: string; text: string }[]; // what went wrong and what was done about it
  tables?: { caption: string; head: string[]; rows: string[][] }[]; // copied from the repository README
  extraFigures?: { src: string; caption: string }[];
  next?: string[]; // what would be tested next
  repo: string; // repository name shown on the memo page
  repoHref: string; // link to the repository
  notebook: string;
  command: string;
}

export const studies: Study[] = [
  {
    slug: "highest-return",
    title: "What happens if you only chase the highest return?",
    question: "Trading contests often rank by return and ignore risk. If I always pick whatever has made the most money so far, how much of that return is left on data the pick has not seen?",
    short: "30 times the money in nine months of crypto, then 81% of it gone. That can win a short contest, but it did not keep the money.",
    chart: "Growth of 1 in crypto from January 2021 to October 2026, on a log scale, after costs. Blue is the version with the highest past return, black is Bitcoin. The dot marks the peak.",
    span: "30 years of funds, 6 years of crypto",
    status: "Published",
    updated: "2026-12-31",
    why: "I enter trading competitions, and in some of them the score is the return and nothing else. That changes what a sensible entry looks like, because a big loss costs no more than a small one. I wanted to know what that kind of goal picks, and what happens to someone who follows it with real savings.",
    data: "Two free sets that are already in my repositories. Funds: daily returns of stand-ins for 13 US listed ETFs from July 1990 to September 2026. Crypto: daily prices of 589 Binance coins from August 2017 to October 2026, including the ones that later stopped trading.",
    method: "Every version buys the few assets that rose the most and may borrow up to three times its money. I tried 72 versions on funds and 64 on crypto. Each January for funds, and each quarter for crypto, I switched to the version with the highest return so far and recorded what it earned next. Trades happen one day after the signal, cost 10 basis points and pay interest on borrowed money. The rules were committed before the first run.",
    result: "In crypto the pick turned 1 into 30 by September 2021, then lost 81% of that. It ended at 5.6, against 2.7 for Bitcoin, and every bit of its lead comes from 2021. In funds it turned 1 into 26 over 30 years, more than 18 for the S&P 500 and less than 37 for simply holding the NASDAQ 100. Both gaps to the benchmark are within the range of luck.",
    limit: "One boom decides the crypto result, so there is really one observation. The funds are stand-ins for years before the ETFs existed. Small coins may not trade at the closing price in size. I looked at the peak and split the crypto gain by date after seeing the results.",
    problems: [
      {
        title: "The headline number came from one boom",
        text: "My first look showed 34% a year, almost twice Bitcoin. Before writing it up I asked where the gain came from. Start the same strategy in April 2021 and it loses 18%. Start it in 2022 and it loses 70%, while Bitcoin rises 68%.",
      },
      {
        title: "Past return promised far too much",
        text: "When I picked them, the fund versions had grown by 33% a year on average. What followed was 11.6% a year.",
      },
      {
        title: "Borrowing more made less",
        text: "Holding the NASDAQ 100 at three times its daily move made 4.8% a year, against 12.9% without borrowing, and it lost 99.99% at its worst. After a loss that deep, no realistic gain brings the money back.",
      },
      {
        title: "Most versions were wiped out",
        text: "30 of the 64 crypto versions lost more than 90% on unseen data, and only 2 beat Bitcoin. Someone who tried several and showed the best one would look like a genius.",
      },
    ],
    tables: [
      {
        caption: "Funds on unseen data, January 1997 to September 2026. The last two columns count three month windows, which is about the length of a contest.",
        head: ["Holding", "Growth a year", "1 becomes", "Deepest fall", "Windows above +25%", "Windows below -25%"],
        rows: [
          ["Highest return pick", "11.6%", "26.3", "-86%", "20%", "9%"],
          ["S&P 500", "10.3%", "18.3", "-55%", "0%", "1%"],
          ["NASDAQ 100", "12.9%", "37.0", "-83%", "4%", "3%"],
          ["NASDAQ 100, 3x", "4.8%", "4.1", "-100%", "28%", "16%"],
        ],
      },
      {
        caption: "Crypto on unseen data, January 2021 to October 2026.",
        head: ["Holding", "Growth a year", "1 becomes", "Since January 2022", "Deepest fall"],
        rows: [
          ["Highest return pick", "34.3%", "5.59", "0.30", "-85%"],
          ["Bitcoin", "18.4%", "2.68", "1.68", "-77%"],
        ],
      },
    ],
    next: [
      "Work out how much risk to take in a contest from the number of entrants and the days left.",
      "Follow the crypto pick on paper from January 1, 2027, where nothing can be chosen with hindsight.",
      "Test whether leverage that falls when volatility rises keeps more of the return.",
    ],
    repo: "quanter-pipeline",
    repoHref: `${GITHUB}/quanter-pipeline/tree/main/studies/max_return`,
    notebook: "studies/max_return/study.py",
    command: "pip install numpy pandas && python studies/max_return/study.py",
  },
  {
    slug: "vix-premium-and-spy-surface",
    title: "The VIX premium and one day of the SPY surface",
    question:
      "Does VIX overstate the volatility that follows, does it still forecast it, and what does a full SPY surface imply once it is built without assuming a rate or dividend?",
    short: "Yes, in 84% of months since 1995. Selling that gap pays, until a crash takes a large part of it back.",
    why: "My first version of this project compared GARCH with an implied volatility that I had simulated as the GARCH forecast plus two points. It then reported that implied volatility trades about two points above GARCH, so the answer was built into the question. I rebuilt it on 36 years of real VIX and S&P 500 closes to ask the question properly, and used one real SPY option chain to see what the surface adds.",
    chart: "VIX minus the volatility that followed over the next 21 trading days, in volatility points, for 381 periods from 1995 to 2026. Blue bars are the periods when VIX was too low.",
    span: "31 years, 381 periods",
    status: "Published",
    updated: "2026-12-31",
    data: "Daily VIX and S&P 500 closes, 1990 to 2026 (Yahoo Finance). One SPY option chain at 11:14 New York time on 2026-11-17 (Cboe delayed quotes, 7,120 quotes, 18 expiries usable) with that day's Treasury curve (FRED). All committed in the repository.",
    method: "381 non-overlapping 21 trading day blocks from 1995; VIX squared against the realized variance of the next 21 returns, with a GARCH(1,1) refit each year on past data as the competing forecast. For the surface: Treasury discounting, parity forwards at the strikes where calls and puts are closest in price, Black-76 vols of out-of-the-money quotes, one Heston fit against SVI per expiry, static arbitrage checks, and densities checked against put spreads.",
    result: "Yes. VIX was above the volatility that followed in 84% of 381 blocks, by 4.1 vol points on average (t 10.2). Selling variance at VIX squared earned a Sharpe ratio of 0.85 with skewness -4.2, and the three worst blocks lost an amount equal to a quarter of the whole sample's profit. As a forecast, VIX is not significantly worse than GARCH and carries information that past returns do not.",
    limit: "The surface is one day; free feeds serve only the current chain. SPY options are American, so parity forwards are estimates, and a regression of call minus put on the strike gave negative rates and was replaced, which the repository discloses. The variance strategy ignores trading costs and margin, and its tail losses are the point.",
    repo: "options-vol-surface",
    repoHref: `${GITHUB}/options-vol-surface`,
    notebook: "scripts/reproduce.py",
    command: "uv sync && uv run python scripts/reproduce.py",
    problems: [
      {
        title: "The first comparison was circular",
        text: "Simulated implied volatility cannot tell you anything about the real premium. I replaced it with real data and wrote the mistake into the repository's corrections section.",
      },
      {
        title: "My forwards implied negative interest rates",
        text: "I first estimated each forward by regressing call minus put on the strike. SPY options are American, so in-the-money puts carry an early exercise premium that bends that line, and every expiry came out with a negative rate. I switched to the five strikes where the call and put prices are closest, where that premium is small.",
      },
      {
        title: "Free option data was often unusable",
        text: "Yahoo returned zero bids and asks outside market hours. I moved to the Cboe delayed feed and committed the snapshot, so the result can be rerun.",
      },
      {
        title: "One model could not fit every expiry",
        text: "A single Heston fit misses by 0.83 vol points overall and by 1.22 on expiries under 55 days. Fitting SVI to each expiry cuts the miss to 0.18, at the cost of many more parameters.",
      },
    ],
    tables: [
      {
        caption: "Forecasts of the variance over the next 21 trading days. Lower MSE and QLIKE are better. MSE is x 1e-4.",
        head: ["Forecast", "Mean forecast vol", "MSE", "QLIKE", "R2"],
        rows: [
          ["VIX squared", "20.0", "23.48", "0.327", "0.50"],
          ["GARCH(1,1), refit yearly", "16.5", "22.86", "0.300", "0.48"],
          ["Trailing 21 day realized", "16.0", "33.61", "0.454", "0.38"],
        ],
      },
    ],
    figure: "VIX against the volatility that followed, and the running profit from selling the gap, 1995 to 2026",
    figureSrc: "/vix/vix_vs_realized.png",
    extraFigures: [{ src: "/vix/smiles.png", caption: "One day of SPY implied volatility, with SVI and Heston fits" }],
    next: [
      "Add trading costs and margin to the variance selling strategy.",
      "Test whether the gap between VIX and realized volatility predicts stock returns.",
      "Collect more option snapshots, since one day says nothing about how the surface moves.",
    ],
  },
  {
    slug: "regime-aware-volatility",
    title: "Can machine learning beat HAR at forecasting volatility?",
    question: "Do lasso, random forest and gradient boosting forecast US equity variance better out of sample than HAR, a simple regression on the last day, week and month?",
    short: "Sometimes, but an older model, GJR-GARCH, beats HAR at short horizons and no machine learning model significantly beats it.",
    chart: "QLIKE forecast loss compared with HAR. The number in each circle is the forecast horizon in trading days. A filled blue circle is significantly better than HAR at the 5% level.",
    span: "26 years, 6,725 days",
    status: "Published",
    updated: "2026-12-31",
    data: "Free open data: daily US market total return from the Ken French library and VIX from FRED, 1990-01-02 to 2026-09-30. Every model is refitted each January on earlier data only; forecasts run from 2000 (6725 out-of-sample days).",
    method: "Target: the mean squared daily return over the next 1, 5 or 22 days, which never overlaps the inputs. Eleven models: no change, EWMA, GARCH, GJR-GARCH, a VIX regression, HAR, HAR with VIX and leverage, lasso, random forest, gradient boosting and a blend. Compared with QLIKE and squared error, Diebold-Mariano tests against HAR with Newey-West errors.",
    result: "Sometimes, and HAR was the wrong model to compare against. A random forest beats HAR at 1 and 5 days under QLIKE (t = -5.7 and -2.9) but not at 22 days and not under squared error. GJR-GARCH, a 1993 model in which falling prices raise variance more than rising ones, beats HAR at 1 and 5 days (t = -6.7 and -4.7), and no machine learning model is significantly better than it at any horizon.",
    limit: "One asset. Squared daily returns are a noisy proxy for variance, and free intraday history is not available. The comparison against GJR-GARCH and the log models were added after seeing the first results, and the repository says so.",
    figure: "The same comparison for every model in the study",
    repo: "Volatility-Forecast-HAR",
    repoHref: `${GITHUB}/Volatility-Forecast-HAR`,
    notebook: "scripts/reproduce.py",
    command: "pip install -r requirements.txt && python scripts/reproduce.py",
    why: "The first version of this project reported an R squared above 0.7 and said HAR wins. That was too good for volatility, and it turned out the target shared four of its five days with the inputs. I rebuilt the study to find out what is left once that overlap is gone.",
    problems: [
      {
        title: "The target overlapped its inputs",
        text: "Forecasting tomorrow's 5 day rolling volatility mostly means repeating today's. The target is now the variance of the next 1, 5 or 22 days, which never overlaps the data the forecast uses.",
      },
      {
        title: "I had compared against the wrong model",
        text: "HAR was the benchmark, but GJR-GARCH turned out to be the model to beat. I added a direct comparison and labelled it as added after the first run.",
      },
      {
        title: "Near-zero forecasts dominated the loss",
        text: "Regressions in levels sometimes forecast almost no variance on calm days, which QLIKE punishes heavily. My first floor rule did not stop that, so I changed it once and disclosed it. Refitting the VIX regression in logs fixed the cause: VIX alone then beats HAR at 1 and 5 days (t = -6.2 and -3.8).",
      },
    ],
    tables: [
      {
        caption: "QLIKE loss relative to HAR, with the Diebold-Mariano t-statistic in brackets. Negative is better than HAR.",
        head: ["Model", "1 day", "5 days", "22 days"],
        rows: [
          ["GJR-GARCH", "-0.056 (-6.7)", "-0.036 (-4.7)", "-0.017 (-1.6)"],
          ["Random forest", "-0.057 (-5.7)", "-0.029 (-2.9)", "+0.024 (+1.1)"],
          ["Lasso", "+0.133 (+4.8)", "+0.027 (+1.5)", "-0.007 (-0.5)"],
          ["Gradient boosting", "+0.102 (+2.7)", "+0.053 (+1.7)", "+0.102 (+2.5)"],
        ],
      },
    ],
    figureSrc: "/vol/qlike.png",
    next: [
      "Use range-based variance from daily highs and lows, a less noisy target that is still free.",
      "Transform the target for the tree models, which was only tried for the linear ones.",
      "Repeat the test on other assets.",
    ],
  },
  {
    slug: "var-models-backtest",
    title: "Which VaR models survive an honest backtest?",
    question:
      "Ten standard ways to compute a 99% one day Value-at-Risk are re-estimated on past data only and scored on 25 years they have not seen. How many pass?",
    short: "One of ten, and none under a stricter timing test. Counting bad days is easier than predicting when they cluster.",
    chart: "Days on which the loss was larger than the model's 99% VaR, out of 6,474. The vertical line marks the 65 days a correct model would expect. On wide screens, a hollow circle shows the count when the model is fitted once on the whole sample.",
    span: "25 years, 6,474 days",
    status: "Published",
    updated: "2026-12-31",
    why: "The first version of this project fitted each model on the whole sample and then tested it on that same sample. A backtest like that knows the future: the models had already seen 2008 and 2020 before being asked to predict them. I rebuilt it to measure how much that shortcut flatters a risk model.",
    data: "Free data from the Ken French library and FRED. A fixed portfolio of US equities (39%), the NASDAQ 100 (33%), developed markets outside the US (17%) and 20 year Treasuries (11%), rebalanced daily. The test covers 6,474 days from January 2001 to September 2026.",
    method: "Every model is re-estimated each 21 trading days on all earlier returns, 309 times in total. The volatility for a day uses returns up to the day before. The verdict uses the Kupiec and Christoffersen tests at the 5% level, with the Dynamic Quantile test as a stricter check. Settings were fixed before the run.",
    result: "One. GJR-GARCH-t had 75 violations against 65 expected and passed all three standard tests. Under the Dynamic Quantile test, which asks whether a violation could have been predicted from the last four days, none of the ten passes. Historical simulation, the simplest method, had 102 violations.",
    limit: "One portfolio, one confidence level and a one day horizon. The assets are open data stand-ins for funds. With only 65 expected violations, a pass is weaker evidence than a fail. The Dynamic Quantile test was added after the first results were published.",
    problems: [
      {
        title: "The shortcut made models look better",
        text: "Fitted once on the whole sample, three models pass instead of one. FHS-GARCH drops from 83 violations to 64, because its tail estimate has already seen the crises it is being tested on.",
      },
      {
        title: "The right count can hide bad timing",
        text: "Five models had an acceptable number of violations, but only one also spread them out. A model whose failures cluster is the one that fails several days running in a crisis.",
      },
      {
        title: "The best VaR model was not the best at sizing losses",
        text: "Once a loss went past its VaR, GJR-GARCH-t understated how large it would be (t = 2.5). Models that take the tail from past residuals did not have that problem, but their violations clustered.",
      },
      {
        title: "Too many models, and two errors",
        text: "I had thirteen models, several of which the data could not tell apart, and mistakes in the Student-t quantile and the volatility lag. I fixed the errors and cut the list to ten.",
      },
    ],
    tables: [
      {
        caption: "Violations over 6,474 days, with 65 expected. The last column fits each model once on the whole sample; n/a means the shortcut does not apply.",
        head: ["Model", "Violations", "Verdict", "Violations with the shortcut"],
        rows: [
          ["GJR-GARCH-t", "75", "Pass", "74"],
          ["GJR-EVT", "62", "Fails timing", "56"],
          ["FHS-GJR", "70", "Fails timing", "65"],
          ["GARCH-t", "79", "Fails timing", "74"],
          ["EGARCH-t", "79", "Fails timing", "78"],
          ["FHS-GARCH", "83", "Fails count and timing", "64"],
          ["FHS-EWMA", "83", "Fails count and timing", "n/a"],
          ["GARCH-N", "102", "Fails count", "101"],
          ["Historical simulation", "102", "Fails count and timing", "n/a"],
          ["EWMA-N", "121", "Fails count", "n/a"],
        ],
      },
    ],
    figure: "VaR violations in the last 250 days for three of the ten models, with the Basel green, yellow and red zones",
    figureSrc: "/var/rolling_exceptions.png",
    next: [
      "Repeat the test for expected shortfall at 97.5%, the measure bank rules use now.",
      "Try a ten day horizon.",
      "Run the same models on other portfolios.",
    ],
    repo: "Portfolio-VaR",
    repoHref: `${GITHUB}/Portfolio-VaR`,
    notebook: "scripts/reproduce.py",
    command: "pip install -r requirements.txt && python scripts/reproduce.py",
  },
  {
    slug: "ai-agents-and-luck",
    title: "Can you trust a signal an AI agent found?",
    question:
      "An AI agent can backtest hundreds of ideas in an afternoon, and the best one will look great by luck. If every test is logged and counted, what is left?",
    short: "Trying more ideas made real ones harder to confirm: 50% of the time after 100 random tries, 95% after 6 written down first.",
    chart: "Average Sharpe ratio of each agent's pick, in the backtest and then on hidden data, over 20 markets each. Trying 100 random ideas costs more on hidden data than testing 6 planned ones.",
    span: "40 simulated markets, then 49 US industries",
    status: "Published",
    updated: "2026-12-31",
    why: "A single backtest means little without knowing how many others were tried. People forget to report that number, and an AI agent can push it into the hundreds. I built alphaledger so the count cannot be left out: the agent reaches the data only through a gateway that logs every test, including the failures.",
    data: "Forty synthetic markets of 100 assets over 8 years, half with a real edge planted in them and half pure noise. Then 49 US industry portfolios from the Ken French library, daily from 1990 to 2026.",
    method: "Two agents work on identical markets. One tries 100 random signals. The other tests 6 ideas fixed before any data existed. Each picks its best signal and opens a hidden holdout once. A pick is certified when its Sharpe ratio, adjusted for the number of independent tries, has at least a 95% chance of being real.",
    result: "Neither agent had a false signal certified on the 20 noise markets. Where a real edge existed, the random agent got its pick certified half the time and the planned one 95% of the time. On the real industry data, neither pick could be certified.",
    limit: "I wrote the synthetic markets, the agents and the study. The 6 planned ideas also match the edge I planted, so this is the favorable case for planning ahead. The real data is one history of one market. The gateway counts only the tests that go through it.",
    problems: [
      {
        title: "Luck was easy to find on real data",
        text: "The random agent's pick looked slightly better in sample, with a Sharpe ratio of 0.46 against 0.42, and then lost money on the holdout. The planned pick, plain industry momentum, stayed positive at 0.28 but was too weak to certify.",
      },
      {
        title: "One hundred tries were not one hundred ideas",
        text: "Many random signals were close copies of each other. The 100 tries were worth about 38 independent ones, so I count effective tries. Counting all 100 would have raised the bar further than it should be.",
      },
      {
        title: "The log itself could be rewritten",
        text: "My first ledger chained its records together, but someone could rebuild the whole chain unnoticed. Starting a fresh file also reset the count. I added signing, outside anchoring and a registry.",
      },
      {
        title: "A missing price looked like a bankruptcy",
        text: "One stock had no price for the latest day, and the backtester booked a 30% delisting loss. It now waits for a gap of at least five trading days.",
      },
    ],
    tables: [
      {
        caption: "Controlled study, 20 markets per column. Sharpe ratios are averages for each agent's pick.",
        head: ["Measure", "Real edge, random", "Real edge, planned", "Noise, random", "Noise, planned"],
        rows: [
          ["Ideas tried", "100", "6", "100", "6"],
          ["Pick certified", "50%", "95%", "0%", "0%"],
          ["Sharpe in sample", "1.57", "1.49", "0.70", "0.37"],
          ["Sharpe on the holdout", "1.03", "1.33", "-0.38", "-0.21"],
        ],
      },
      {
        caption: "49 US industry portfolios. The holdout runs from May 2019 to September 2026.",
        head: ["Measure", "Planned, 6 ideas", "Random, 100 ideas"],
        rows: [
          ["Sharpe in sample", "0.42", "0.46"],
          ["Sharpe on the holdout", "0.28", "-0.13"],
          ["Certified", "No", "No"],
        ],
      },
    ],
    next: [
      "Give the planned agent wrong ideas and measure what that costs.",
      "Run the study with a language model choosing the signals.",
      "Test more real markets, since one history proves little.",
    ],
    repo: "alphaledger",
    repoHref: `${GITHUB}/alphaledger`,
    notebook: "examples/controlled_study.py",
    command: "pip install -e .[dev] && python examples/controlled_study.py",
  },
  {
    slug: "ml-views-multi-asset",
    title: "A machine learning strategy that lost to equal weight",
    question:
      "In a 13 asset portfolio, does a machine learning return forecast add anything over equal weight once it is tested on 30 years of data with realistic costs?",
    short: "No. The model ranked assets better than chance, but trading costs used up the gain and the skill faded after 2010.",
    chart: "Growth of 1 above Treasury bills, after costs, October 1996 to September 2026, on a log scale. Blue is the machine learning portfolio, black is equal weight.",
    span: "30 years, 361 monthly rebalances",
    minor: true,
    status: "Published",
    updated: "2026-12-31",
    why: "Machine learning is easy to make look good in a portfolio backtest, because the assets, the optimiser and the costs often change along with the forecast. I wanted a test the model could lose. Every portfolio here shares the same assets, rebalance dates, risk estimate, optimiser and costs. Only the forecast differs, so any gap comes from the forecast.",
    data: "Free data with no API key: Ken French library and FRED series standing in for 13 equity, sector, bond and oil ETFs, daily from July 1990. The first 60 months train the first model. The test runs from October 1996 to September 2026, which is 361 monthly rebalances.",
    method: "One pooled model for all assets, ridge and gradient boosting averaged, on 18 technical features. It is refitted every month on past data only. The scores enter a Black-Litterman model that starts from equal weight, followed by a long-only optimiser with a 30% cap per asset. Trades cost 8 to 15 basis points per side. Settings were fixed before the 30 year run.",
    result: "No. After costs the machine learning portfolio had a Sharpe ratio of 0.56 against 0.60 for equal weight, and the gap is not significant (p = 0.63). The model does rank assets better than chance (rank IC 0.052, t = 2.4), and before costs its Sharpe was 0.68. Trading 6.7 times its capital a year used up that gain, and almost all of the skill came before 2010.",
    limit: "The series are stand-ins, not tradable funds: oil has no futures roll and the corporate bond series ignores defaults. Costs from the ETF era are applied to the 1990s. Nine of the 13 assets are equities, and a long-only portfolio can use only part of a ranking. Thirty years still cannot separate a small positive edge from a small negative one.",
    problems: [
      {
        title: "The first version could not have worked",
        text: "It trained a separate model for each asset on about 24 independent observations and tested on three years. I pooled the assets into one model, which raised the training set to between 754 and 5,460 asset-months, and made the test ten times longer. I also removed the regime switch and the GARCH model, because the evidence could not support their extra thresholds.",
      },
      {
        title: "Trading costs erased the edge",
        text: "The model changes its mind quickly, so I tested moving only a quarter of the way to each new target. Turnover fell from 6.7 to 1.6 times a year and the Sharpe ratio rose to 0.59. Equal weight still came out ahead. This check was added after the main result, so I treat it as an explanation and not as new evidence.",
      },
      {
        title: "A good average hid a dead signal",
        text: "The 30 year average IC looks healthy. Split by period, it was 0.10 in 1996-2006 and 0.13 in 2007-2009, then 0.02 in 2010-2019 and -0.01 since 2020.",
      },
      {
        title: "I needed to know if one lucky setting drove the result",
        text: "I wrote the rules for four more checks and committed them before running anything. Across 18 combinations of model and portfolio settings, the machine learning portfolio never beat equal weight. Removing one asset at a time put it level or slightly ahead in 6 of 13 runs, by at most 0.03. The forecast skill itself held up in all 22 refits.",
      },
      {
        title: "The signal goes stale within days",
        text: "Trading one day late cut the Sharpe ratio from 0.56 to 0.50, and five days late to 0.46. A signal that fast has to be traded often, which is exactly what makes it expensive.",
      },
      {
        title: "Some of my own statistics were wrong",
        text: "An earlier version reported t-statistics near 100 from overlapping windows and used a mislabelled Deflated Sharpe Ratio. I deleted the first, corrected the second, and listed both in the repository.",
      },
    ],
    tables: [
      {
        caption: "After costs, October 1996 to September 2026. Sharpe ratios are in excess of Treasury bills.",
        head: ["Portfolio", "Excess return", "Volatility", "Sharpe", "Max drawdown", "Turnover a year"],
        rows: [
          ["Equal weight", "8.2%", "13.7%", "0.60", "-44%", "0.2x"],
          ["Inverse volatility", "6.6%", "9.2%", "0.72", "-28%", "0.4x"],
          ["Momentum", "8.3%", "15.3%", "0.54", "-42%", "2.6x"],
          ["Machine learning", "6.9%", "12.3%", "0.56", "-36%", "6.7x"],
        ],
      },
      {
        caption: "Sharpe ratio when the cost assumption changes.",
        head: ["Costs", "Equal weight", "Momentum", "Machine learning"],
        rows: [
          ["None", "0.60", "0.58", "0.68"],
          ["Base case", "0.60", "0.54", "0.56"],
          ["Double", "0.59", "0.51", "0.44"],
        ],
      },
      {
        caption: "The same test split by period.",
        head: ["Measure", "1996-2006", "2007-2009", "2010-2019", "2020-2026"],
        rows: [
          ["Sharpe, equal weight", "0.64", "0.03", "0.87", "0.63"],
          ["Sharpe, machine learning", "0.69", "0.14", "0.79", "0.42"],
          ["Mean IC, machine learning", "0.102", "0.126", "0.016", "-0.006"],
        ],
      },
      {
        caption: "What happens when trades are made late, on one common sample. Equal weight barely trades, so the delay does not matter to it.",
        head: ["Trades happen", "Equal weight", "Momentum", "Machine learning"],
        rows: [
          ["Same day", "0.59", "0.54", "0.56"],
          ["1 day late", "0.60", "0.53", "0.50"],
          ["5 days late", "0.60", "0.53", "0.46"],
        ],
      },
      {
        caption: "Forecast skill (mean rank IC) in calm and turbulent months. Turbulent means market volatility was above its own past median the day before trading.",
        head: ["Period", "Calm", "Turbulent"],
        rows: [
          ["1996-2009", "0.057", "0.127"],
          ["2010-2026", "0.050", "-0.033"],
        ],
      },
    ],
    figure: "Forecast skill over time: 36 month average rank IC",
    figureSrc: "/alpha-engine/rolling_ic.png",
    next: [
      "Test the same scores in a long-short portfolio, which can use the whole ranking.",
      "Follow up the regime split. Since 2010 the skill was gone in turbulent months but not in calm ones. With about 100 months on each side and no test of the difference, that is a lead and not a finding.",
      "Choose a turnover rule in advance and test it on data this study has not touched.",
    ],
    repo: "Alpha-Engine",
    repoHref: `${GITHUB}/Alpha-Engine`,
    notebook: "scripts/reproduce.py",
    command: "uv sync && uv run python scripts/reproduce.py",
  },
  {
    slug: "behavioral-signals-cross-section",
    title: "Behavioral signals in the cross-section of returns",
    question:
      "Do six behavioral signals, from lottery preference to the disposition effect, predict S&P 500 stock returns after costs, and do they hold up in a holdout that was locked before any test?",
    short: "Not so far. None of the four signals that could be tested was confirmed from 2005 to 2022.",
    chart: "Share of S&P 500 stock days with no price in the free source, by year. The missing names are mostly companies that were acquired, delisted or went bankrupt.",
    span: "18 years, plus a locked holdout from 2023",
    minor: true,
    status: "In progress",
    updated: "2026-12-31",
    data: "Free data only: point-in-time S&P 500 membership rebuilt from the public change log, daily prices from Yahoo Finance, and Ken French factors. Development window 2005-01-03 to 2022, with a holdout from 2023-01-03 that the engine refuses to read.",
    method: "Six signals with signs locked before any real data was loaded: MAX lottery demand, 52-week-high anchoring, short-term reversal, capital gains overhang, realized skewness and abnormal volume. Quintile long-short portfolios rebalanced every 21 trading days, a deflated Sharpe ratio that counts every registered trial, and a comparison of mean-variance, risk parity and HRP weighting.",
    result: "Two findings, both negative. First, free data cannot carry the stock-level test: 38 percent of index member days have no price in 2005 and 6 percent in 2022, so the gate on stock-level results stays shut. Second, on published portfolios built from the full CRSP universe, none of the four testable locked signs is confirmed over 2005 to 2022 (largest t = 1.73), although three of the four were significant before 2005.",
    limit: "Yahoo Finance has no delisted tickers, so free price data biases every return estimate upward. The repo applies an assumed delisting loss and reports a sensitivity grid, but the true missing prices cannot be recovered from free sources.",
    repo: "sentinel",
    repoHref: `${GITHUB}/sentinel`,
    notebook: "docs/hypotheses.md (pre-registration) and docs/REAL_DATA_GATE.md",
    command: "make all",
    why: "Behavioral signals bet on the stocks most likely to disappear: lottery stocks, recent losers and firms in trouble. That makes them easy to overstate with free data. I locked the expected sign of each signal before loading any data, so I could not pick the direction afterwards.",
    problems: [
      {
        title: "The missing stocks are the ones that matter",
        text: "The free price source drops companies that were acquired, went bankrupt or were delisted. An equal-weight portfolio of the names that remain earns 12.7% a year. Charging the missing names a penalty of 5 or 15 percent a year, two assumptions and not estimates, lowers it to 11.3% or 8.7%. That range is wider than any premium I expected to find.",
      },
      {
        title: "My rebuilt index was wrong at first",
        text: "The change log never records ticker renames, so a company such as Meta sat in the index years before it joined. A rename table fixed it, and the rebuilt count is now 499 to 505 in every month.",
      },
      {
        title: "The replacement test has low power",
        text: "I moved to published portfolios that include delisted stocks. If each premium were half its old size, the test would confirm it only 8 to 19 percent of the time, so not confirmed is weak evidence that a premium is gone.",
      },
    ],
    tables: [
      {
        caption: "Value-weighted long-short returns per year, with t-statistics in brackets. Positive means the locked sign held.",
        head: ["Locked signal", "2005 to 2022", "Before 2005", "Verdict"],
        rows: [
          ["52 week high anchoring", "3.4% (0.59)", "6.6% (2.43)", "Not confirmed"],
          ["Lottery stocks", "2.8% (0.58)", "5.8% (2.27)", "Not confirmed"],
          ["Realized skewness", "2.7% (1.73)", "0.7% (0.82)", "Not confirmed"],
          ["Short-term reversal", "-4.4% (-1.09)", "6.2% (3.10)", "Not confirmed"],
        ],
      },
    ],
    next: [
      "Run the same locked signs on global factor data, with the rules written down first.",
      "Open the 2023 holdout only after the stock-level data passes its checks.",
    ],
  },
];

export interface SmallProject {
  title: string;
  text: string;
  href: string;
}

// Listed on the code page.
export const smaller: SmallProject[] = [
  {
    title: "Next-day return prediction stopped working around 2000",
    text: "Across 94 years of daily forecasts, yesterday's return explained 3.1% of next-day market variance from 1970 to 1999, and a one-line regression did that as well as machine learning. Since 2000 no model beats buy and hold after costs.",
    href: `${GITHUB}/Stock-Return-Prediction`,
  },
  {
    title: "Fed sentiment risk monitor",
    text: "Scores the latest FOMC statement from -100 (dovish) to +100 (hawkish) and shows how markets moved after the most similar past statements.",
    href: `${GITHUB}/fed-sentiment-risk-monitor`,
  },
  {
    title: "QuantQuest interview prep",
    text: "Quant interview practice with a skill tree, spaced review and a timed mode. Every question is checked by code before it can appear.",
    href: `${GITHUB}/quantquest.github.io`,
  },
  {
    title: "Model demos",
    text: "Browser versions of the core model in each repository, with inputs you can change.",
    href: "https://rxj0102.github.io",
  },
];

export interface Contest {
  name: string;
  host: string;
  rank: number;
  of: number;
  score: string;
  task: string;
  how: string;
  href: string;
}

// Public leaderboard positions, read from the site on RANKED_ON.
export const RANKED_ON = "2026-12-31";
const ENS = "https://challengedata.ens.fr/challenges";
export const contests: Contest[] = [
  {
    name: "Insurance premium prediction",
    host: "Crédit Agricole Assurances",
    rank: 2,
    of: 426,
    score: "Error 5,592.86, best 5,588.03",
    task: "Predict insurance claims for farms.",
    how: "The biggest gain came from noticing that the same farms appear in more than one year, and that some claims are exact copies. That is a quirk of this data set. It helps in the contest, but it could not be used to set real prices.",
    href: `${ENS}/161`,
  },
  {
    name: "Liquid asset performance",
    host: "QRT",
    rank: 7,
    of: 514,
    score: "Accuracy 0.7565, best 0.7738",
    task: "Predict how liquid assets move from the returns of less liquid ones.",
    how: "The days were shuffled. I recovered an approximate order from the data itself and used neighbouring days as extra information. A live trading signal would not have that information.",
    href: `${ENS}/44`,
  },
  {
    name: "Auction volume prediction",
    host: "CFM",
    rank: 6,
    of: 234,
    score: "Error 0.3897, best 0.3550",
    task: "Predict how much of each US stock trades in the closing auction.",
    how: "Auction volume jumps at month end, at quarterly expiries and when indices rebalance in June. The page numbers the days without dating them, so I matched the pattern to the market calendar and added those events.",
    href: `${ENS}/60`,
  },
  {
    name: "Guess the stock",
    host: "CFM",
    rank: 15,
    of: 236,
    score: "Accuracy 0.5597, best 0.7210",
    task: "Name the stock from a short stretch of order book events.",
    how: "A neural network on the event sequence. My own tests promised more than the site gave, because the test period behaves differently from the training period. A later network that looked better at home scored lower.",
    href: `${ENS}/146`,
  },
  {
    name: "End-of-day stock moves",
    host: "CFM",
    rank: 22,
    of: 305,
    score: "Accuracy 0.4260, best 0.5210",
    task: "Predict whether a US stock rises, falls or stays flat in the last two hours.",
    how: "One model predicts whether the price stays flat and a second predicts the direction. The second is trained with ups and downs balanced within each day, so it cannot simply memorise which days went up.",
    href: `${ENS}/84`,
  },
  {
    name: "Volatility prediction",
    host: "CFM",
    rank: 2,
    of: 24,
    score: "Error 20.22, best 18.83",
    task: "Predict the volatility of US stocks over the last two hours of the day.",
    how: "A small field, so second place says less here than in the others.",
    href: `${ENS}/22`,
  },
];

export const otherContests: { name: string; text: string; href: string }[] = [
  { name: "WorldQuant BRAIN", text: "874 active alphas as of December 31, 2026, each past the platform's checks for Sharpe ratio, fitness, turnover and overlap.", href: "https://rxj0102.github.io/#brain" },
  { name: "Numerai", text: "RXJ0102_MED10K has submitted predictions every round since December 2026. Rounds take about three months to score, so the first results come in late February 2027.", href: "https://numer.ai/rxj0102_med10k" },
  { name: "CrunchDAO", text: "Market neutral equity ranking, with a model that retrains itself on live rounds. No live scores yet.", href: "https://hub.crunchdao.com/competitions/datacrunch-2" },
];

export interface Signal {
  claim: string;
  t: number;
  detail: string;
  href: string;
}

// t-statistics as published by each repository.
export const signals: Signal[] = [
  { claim: "Stocks jump when they join the S&P 400", t: 17.6, detail: "6.6% above the market by the next morning, since 2020.", href: `${GITHUB}/index-drift-alpha` },
  { claim: "VIX sits above the volatility that follows", t: 10.2, detail: "By 4.1 points on average, over 381 periods since 1995.", href: "/research/vix-premium-and-spy-surface" },
  { claim: "A 1993 volatility model beats the popular HAR", t: 6.7, detail: "At one day ahead, over 26 years.", href: "/research/regime-aware-volatility" },
  { claim: "Machine learning beats HAR at one day ahead", t: 5.7, detail: "A random forest, over 26 years.", href: "/research/regime-aware-volatility" },
  { claim: "Using today's index list inflates a backtest", t: 5.4, detail: "It adds 6.8% a year to the size factor.", href: `${GITHUB}/factor-research` },
  { claim: "Stocks move against late-filing members of Congress", t: 3.4, detail: "By 0.66% over the 20 days after the filing.", href: `${GITHUB}/congressional-trading-alpha` },
];

export interface Repo {
  name: string;
  what: string;
  result: string;
  lang: string;
  best?: boolean; // shown on the homepage
}

// Fixes merged into projects I do not own.
export const openSource: { project: string; about: string; fix: string; href: string }[] = [
  { project: "NautilusTrader", about: "A live trading platform", fix: "Its Kalshi connection could freeze live prices while it refreshed the list of markets. My fix keeps the prices flowing.", href: "https://github.com/nautechsystems/nautilus_trader/pull/5844" },
  { project: "edgartools", about: "A library for reading SEC filings", fix: "It tried to read files that were not financial data when opening a filing from a folder. My fix makes it read only the right ones.", href: "https://github.com/dgunning/edgartools/pull/2102" },
];

export const repoGroups: { title: string; repos: Repo[] }[] = [
  {
    title: "Engineering",
    repos: [
      { name: "hft", what: "Trading engine from market data to order, with an order book, risk checks and failure drills. Connected only to a simulated exchange.", result: "115 to 127 ns median reaction time on a shared machine", lang: "C++20", best: true },
      { name: "limit-order-book-matching-engine", what: "Order book and matching engine, checked by replaying a full real Nasdaq day against a separate Python version.", result: "268.7 million messages read without an error", lang: "C++20", best: true },
      { name: "alphaledger", what: "Logs every backtest an AI agent runs and adjusts the result for luck.", result: "No false signal certified in 20 noise markets", lang: "Python", best: true },
      { name: "quanter-pipeline", what: "Runs two paper strategies every day and keeps a log that is never edited.", result: "Feeds the live page of this site", lang: "Python" },
    ],
  },
  {
    title: "Risk",
    repos: [
      { name: "Portfolio-VaR", what: "Ten VaR models refitted on past data only and scored on 25 years.", result: "1 of 10 passes the standard tests", lang: "Python", best: true },
      { name: "var-confidence-audit", what: "Reads 106 bank-years of risk backtests from 10-K filings.", result: "99% limits broken 2.5 times too often in crisis years", lang: "Python", best: true },
      { name: "options-vol-surface", what: "36 years of the VIX premium and a full SPY option surface.", result: "VIX too high in 84% of months", lang: "Python", best: true },
    ],
  },
  {
    title: "Signals",
    repos: [
      { name: "index-drift-alpha", what: "658 changes to the S&P 400 and what the price does around them.", result: "6.6% jump, t = 17.6", lang: "Python", best: true },
      { name: "factor-research", what: "Measures how much a common shortcut flatters a factor backtest.", result: "Size premium drops from 12.5% to 5.7%", lang: "Python", best: true },
      { name: "Volatility-Forecast-HAR", what: "Eleven volatility models on 6,725 unseen days.", result: "GJR-GARCH beats HAR, t = 6.7", lang: "Python" },
      { name: "congressional-trading-alpha", what: "37,096 House stock trades read from the official filings.", result: "Late filings point the wrong way, t = 3.4", lang: "Python" },
    ],
  },
  {
    title: "Finance",
    repos: [
      { name: "corporate-fpa-toolkit", what: "Five Below in Excel from the 10-Ks: three statements, a DCF, comparable companies and a memo.", result: "$205 a share against a price of $183", lang: "Excel, Python" },
      { name: "buyout-underwriting-toolkit", what: "An LBO with a debt schedule and cash sweep, checked against a Python version. Synthetic company.", result: "4.62x in the base case, 0.17x under stress", lang: "Excel, Python" },
      { name: "structured-credit-cashflow-model", what: "A loan pool with a tranche waterfall and loss simulation. Synthetic loans.", result: "Mezzanine loss 12% once loans pay down", lang: "Python" },
    ],
  },
];

// Shown on the method page. Each one is told in full on its study page.
export const corrections: { wrong: string; fix: string; slug: string }[] = [
  {
    wrong: "I compared GARCH with an implied volatility I had simulated from GARCH, so the answer was built into the question.",
    fix: "Rebuilt on 36 years of real VIX and S&P 500 closes.",
    slug: "vix-premium-and-spy-surface",
  },
  {
    wrong: "My volatility target shared four of its five days with the inputs, which gave an R squared above 0.7.",
    fix: "The target now covers only days after the forecast is made.",
    slug: "regime-aware-volatility",
  },
  {
    wrong: "I fitted risk models on the same history I tested them on. Three models passed.",
    fix: "Refitted every 21 days on past data only. One passes.",
    slug: "var-models-backtest",
  },
  {
    wrong: "I reported t-statistics near 100 that came from overlapping windows.",
    fix: "Deleted, and listed in the repository.",
    slug: "ml-views-multi-asset",
  },
  {
    wrong: "One missing price was booked as a bankruptcy with a 30% loss.",
    fix: "A stock now needs a gap of at least five trading days to count as delisted.",
    slug: "ai-agents-and-luck",
  },
  {
    wrong: "Ticker renames were missing, so Meta sat in my S&P 500 years before it joined.",
    fix: "Added a rename table. The index now holds 499 to 505 names in every month.",
    slug: "behavioral-signals-cross-section",
  },
];

export const processSteps = [
  { title: "Write the reason first", text: "The economic reason for a signal is written down before any test is run." },
  { title: "Check the data", text: "Look-ahead, missing companies and the timing of every field are checked before modeling." },
  { title: "Charge the costs", text: "Trading costs are part of the first run, not an afterthought." },
  { title: "Test on unseen data", text: "A held-out period decides whether a strategy moves to paper trading." },
  { title: "Set the size", text: "Position sizes follow a volatility target, with a hard cap on exposure." },
  { title: "Watch for decay", text: "New results are compared with the tested range, and a strategy is flagged when it leaves that range." },
];

export const about = [
  "I am completing an MS in Quantitative Finance and Risk Management at the Fox School of Business at Temple University, graduating in May 2027. Before that I earned a B.Tech in Computer Science at NIT Warangal.",
  "Quanter is where I do the work I want to do professionally: quant research, behavioral quant and risk. I am looking for roles in those areas after graduation.",
];

export const disclaimer =
  "Quanter is an independent research and paper-trading project. It does not manage client money and nothing here is investment advice. Backtested and simulated results have inherent limits and do not guarantee future performance.";
