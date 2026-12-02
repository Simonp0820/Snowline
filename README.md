# Snowline — national market explorer

Version 8 · all-market research profiles added 1 December 2026 · geography snapshot 18 November 2026 · original automatic pricing reviewed 19 November 2026; additional provider evidence checked 1 December 2026.

Explore official Canadian municipalities and U.S. places and counties, choose two areas with independent left/right dropdowns, compare the available evidence, and test seasonal-contract economics. The directory is geographically broad; it does not certify that every area is a profitable snow-removal market.

## Use

Open `index.html` from the GitHub upload folder, or `dist/index.html` from the source checkout, or use the hosted website. The two market selectors are independent. Either side can use Canada or the United States, including comparisons within the same country. Neither is a baseline.

The five tabs follow the research process:

1. **Markets & opportunity:** choose any two areas, review the rating's evidence, and expand the rating-weight sensitivity table.
2. **Seasonal economics:** inspect automatic pricing sources, enter costs, startup spending and a cash reserve, and compare the seven financial scenarios. The optional **Fill missing planning inputs** button inserts clearly labelled examples only into blank fields. It does not research local prices.
3. **Market research:** examine available local evidence, work through entry questions, and save your own sourced notes and recommendation. **Download comparison report** saves a standalone HTML report that can be opened or printed from a browser.
4. **Project & research:** read the research method, academic connections, documented development milestones, AI disclosure and presentation walkthrough.
5. **Sources & method:** inspect data periods, geographic coverage, calculations and limitations.

All analysis functions work for every directory selection. Every area now has a visible official-data profile, a competitor-package workspace, wage context, jurisdiction entry guidance and route/financial analysis. The profile is independent of price availability. No interviews, provider calls, pilots or work-hour records are claimed.

## Version 8: research for any selected market

- **Market evidence:** population, occupied households, matched annual station snowfall, ownership and income appear where available, with source periods and uncertainty. Missing observations remain missing. A northern area without a matching station is not described as having no snow. The availability count is not an evidence-quality score.
- **Provider packages:** 11 additional verified provider records cover Edmonton, Ottawa, Whitehorse, Duluth (Minnesota), Anchorage, Minneapolis, Buffalo (New York), Green Bay, Burlington (Vermont), Montréal and Québec City. Existing Winnipeg/Calgary/service-area pricing and Fargo/Regina research appear in the same section. Published packages remain limited to verified exact-market service areas; they do not cover all 40,346 areas. Starting, monthly, per-event, component-derived and quote-only offers are shown with their actual terms, and remain excluded from automatic full-season averages.
- **Your own packages:** add dated provider observations to any market, record the billing basis and source, and optionally use a full-season amount as a custom calculator price. These records are browser-local and not independently verified. They never enter the automatic published-price average. They follow the market through swaps and appear in reports.
- **Wage context:** 12 Canadian province/territory medians use Job Bank's November 18, 2026 release (2024–2025 reference period). Nunavut has no published median. U.S. markets without stronger research show the same clearly labelled national landscaping/groundskeeping median from BLS (May 2025), not 51 separate state estimates. Fargo/Regina's existing regional evidence takes priority. The optional 25% employer-cost uplift remains a planning assumption.
- **Entry guidance:** all 13 Canadian provinces/territories and all 50 U.S. states plus D.C. have official registration links and sourced country guidance. Link metadata distinguishes national-directory verification from an authority page review. These are starting points appropriate to the operator's structure; they do not establish municipal snow deadlines, permit exemptions, tax treatment or permission to work. Detailed municipal rules remain limited to previously researched areas. Market-specific search links help find missing local sources and are explicitly not verified evidence themselves.
- **Analysis without a local price:** the research page still calculates operating costs, required price to cover those costs, route capacity, and the entered customer target as a fraction of all households. This last figure is a scale comparison, not achievable market share. It does not assume all households are detached homes or prospective customers.

Geographic coverage does not mean every local business fact has been researched. The site is a static evidence snapshot and browser-local workspace, not a live competitor-search service. The 11 new provider records expand research coverage without inventing seasonal prices for unsupported markets.

Research notes stay in this browser, are attached to the census-area ID and follow a market when sides are swapped. They do not sync between devices or between the private preview and GitHub Pages. Download a report before clearing browser data. Notes and scenario edits are not uploaded to a server.

## Version 7: profitability, funding and sensitivity

Operating profit remains revenue minus labour, variable costs, customer acquisition and seasonal fixed operating costs. Startup spending is deducted only in the separate **cash after startup spending** measure. The cash reserve is held liquidity, not an expense. Startup funding is startup spending plus the reserve; it is not a complete cash-flow schedule. Sales tax collected is not revenue; income tax, financing and depreciation remain outside this model.

The seven scenarios are current plan, at least 32 visits, 25% fewer customers (rounded down), 20% higher labour cost, 10% lower price, 25% longer job/travel time, and all five downsides together. These are uncalibrated planning tests, with no probabilities assigned. They retain fixed operating costs; extra crews, overtime or equipment can create additional costs. Annual snow normals do not predict service visits.

The separate business verdict checks price availability, customer count, route capacity, operating profit, downside tests and startup inputs. **Promising under assumptions** requires a strong initial market rating, positive operating results and feasible routes in all tested scenarios, entered startup/reserve figures, and baseline profit above startup spending. This label does not establish real demand, financing availability or legal readiness.

Example planning fills are CAD 1,200 / USD 1,000 seasonal price only when missing, CAD 18,000 / USD 14,000 startup spending, and CAD 6,000 / USD 5,000 cash reserve. They are illustrative currency-based budgets, not researched market estimates. Local wage buttons apply a published historical median plus an explicitly assumed 25% employer-cost uplift; that uplift is not a payroll quote.

The rating's headline weights remain 60% snow and 40% households. A sensitivity table repeats the screen at 40/60, 50/50, 60/40 and 80/20. It flags changing leads/categories and the 50,000-household cap. It tests a modelling choice; it does not validate the model. The OECD/JRC composite-indicator handbook supports transparency and sensitivity analysis, not Snowline's particular weights or thresholds.

## Project submission and presentation

The supplied brief asks for an iterative project, a website or justified output, preserved development history, and a presentation explaining results and evolution. Its market-entry example includes competition, target customers, economic conditions, regulations and entry strategy. These are research dimensions, not a supplied numerical grading rubric. The tool supports this work; missing local evidence and untested customer hypotheses still require investigation.

Present a selected comparison, explain source dates and gaps, demonstrate how costs and downside assumptions change the decision, and show the research notes and conditional entry recommendation. Use the Project & research tab for the documented evolution and academic context. Keep genuine work records separately; no hours or primary research have been invented.

Public submission links: [website](https://simonp0820.github.io/Snowline/) and [repository](https://github.com/Simonp0820/Snowline). Updating the private preview does not update GitHub. To publish this release, upload **all contents** of the supplied Version 8 folder to the existing repository root, retaining `index.html` at the top level. Use a meaningful commit message such as `Expand research profiles and jurisdiction guidance to all markets`. Preserve earlier commits and inspect the live website after publication. No build, server, account system or API key is required.

The upload contains the static website assets and this README, not complete AI conversations or private credentials. The development checkout additionally retains calculation checks in `checks/`.

On each side, choose a country, then a province/territory/state or type a market name. Select a market in that side's dropdown. The evidence table and seasonal calculator update immediately in left-to-right order. Use **Swap sides** to reverse the entire selection and its search filters; financial inputs stay attached to their market. **Clear** resets just that panel. Panel headings show the selected market name and return to **Choose a market** when cleared.

Each side has its own optional area-type, station-snowfall and household filters. Unknown snowfall can remain included. Changing a country or region clears only that side's market. Search and optional filters keep the current selection while looking for another. A nearby station's snow normal does not describe every property or predict service visits.

The dropdown lists up to 3,000 alphabetical matches; narrower search terms or a region make every directory record discoverable. Duplicate area names include official type/identifier labels. The same market cannot occupy both slots. County and local-place totals overlap and must not be added together.

Fresh comparisons start with both market slots empty. Version-3 selections are not migrated, so no former default city becomes an automatic reference. Validated financial assumptions are retained. Version-5 market selections, independent filters, price modes and calculator inputs are saved in this browser when storage is available; they are not uploaded or shared with other visitors. The calculator reset button restores automatic local pricing and example operating inputs.

## Exact coverage


- Canada: all 5,161 census subdivisions in the 2021 Census, across 10 provinces and 3 territories. This includes municipalities, reserves and municipal equivalents; it is not a list of every neighbourhood or named settlement.
- U.S.: all 32,041 places and 3,144 counties/county equivalents in the 2024 Census Gazetteer for the 50 states and D.C. Puerto Rico and other U.S. territories are excluded. Counties provide a regional way to investigate areas outside named Census places.
- Total: 40,346 geographic records across 64 province/territory/state/D.C. categories.
- Snow: 5,906 official station/composite annual normals with values, all for 1991–2020. A nearest same-country station within 50 km is matched to 37,529 areas. The other 2,817 areas remain unknown, not zero-snow.

Canadian population and occupied dwellings use the 2021 Census. Missing figures remain null. Ownership and income supplement only the five originally researched Canadian cities; no nationwide values are invented. Those income figures generally refer to 2020 CAD, and Saskatoon's source has a distinct, incompletely verified universe noted in the app.

U.S. population, occupied households, ownership and income use 2020–2024 ACS 5-year estimates, aligned to 2024 geography. Income is in 2024 USD. Published 90% margins of error are shown for counts and income where available. Ownership is derived from owner-occupied / occupied counts; its percentage margin of error is not calculated. Open-ended income estimates are labelled “at least” or “at most.”

Canadian points are derived interior points from simplified official CSD boundaries. U.S. points are Census Gazetteer internal points. These are not necessarily population centres. Coordinates are used only to match nearby snowfall stations; there is no home-city distance filter or baseline.

## Snow matching

The closest station with a valid annual snowfall value in the same country and within 50 km is used, regardless of completeness class. This is a disclosed screening rule, not a claim that the station represents the entire area. ECCC normals may combine constituent stations. Large rural boundaries, mountains, elevation and lake effects require local investigation.

Canada has 245 annual snowfall composites: 33 A, 6 B, 112 C and 94 D. U.S. data has 5,661 stations: 771 standard S and 4,890 provisional P. A reference period of 1991–2020 does not imply 30 complete contributing years: some D Canadian records have only 15 years and P U.S. records may have only 10. The UI shows quality and actual contributing years when supplied.

NOAA's X flag means positive snowfall rounded to zero. These 98 records display “Rounded nonzero” and pass the positive-snow filter. U.S. inches are converted using 2.54 cm per inch. Annual snowfall cannot be divided by a service trigger to predict visits.

## Sources

- Statistics Canada table 98-10-0002: https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810000201
- Canadian official CSD boundary layer: https://geo.statcan.gc.ca/geo_wa/rest/services/2021/Digital_boundary_files/MapServer/9
- U.S. 2024 Gazetteer: https://www.census.gov/geographies/reference-files/time-series/geo/gazetteer-files.2024.html
- U.S. ACS 2024 table-based summary files: https://www.census.gov/programs-surveys/acs/data/summary-file.2024.html
- Environment and Climate Change Canada normals: https://climate.weather.gc.ca/climate_normals/
- NOAA Climate Normals: https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals

The app links selected metric data files and individual matched station records. `national.js` contains the compact national snapshot, source registry and stations; `markets.js` preserves the original Canadian income/tenure source supplements. Census names are those of their source vintage and can differ from current names.

The six Winnipeg/Fargo provider examples retain their original review date, 2 October 2026. They have not been refreshed or generalized to other markets. They do not measure total competition or market-wide prices.

## Economics

Revenue = customers × seasonal contract price. Labour = customers × visits × elapsed minutes including route travel / 60 × workers × cost per worker-hour. Other variable cost = customers × (visits × supplies/fuel per property + acquisition cost). Operating profit = revenue − labour − other variable costs − fixed seasonal operating costs.

Break-even customers = fixed costs / contribution per customer, rounded up; non-positive contribution has no attainable break-even in this simplified model. Route hours = customers × elapsed minutes / 60 for one locally based crew.

Operating-cost and workload defaults are common examples by currency, not researched local costs or forecasts. Seasonal prices use the automatic evidence or a clearly labelled custom value described below. Include owner time in labour or management costs. Results exclude tax, financing, startup equipment purchases and working capital. Costs may increase when another crew is needed. Shared 12/20/32-visit tests compare workloads without implying local weather predictions.

## Publishing and course work

This is a buildless static website. Publish the contents of `dist` to the root of a GitHub Pages repository, including `national.js`. The downloadable ZIP places the files at its top level. Sites hosting is configured for owner-only access and is separate from public GitHub Pages.

Keep meaningful project history and submit the repository and website links required by the course. Further research includes local prices, competition, entry requirements, academic literature and the evidence behind your final recommendation.

Version 1 compared Winnipeg and Fargo. Version 2 added a ten-city shortlist. Version 3 added national geography and unified 1991–2020 station normals. Version 4 replaces the shared picker with independent left/right selectors, an empty initial comparison, optional per-side filters and a swap control. Winnipeg-based distance filtering and comparison were removed. WebMCP configuration accepts explicit nullable leftMarket/rightMarket IDs and preserves the same positions in the table and calculator. No external libraries, trackers, protected API keys or live forecast requests are used by the website.


## Automatic seasonal pricing (Version 5)

Standard service: **driveway + walkway + steps**. The price automatically looks up the selected census-area ID and currency in `dist/pricing.js`. No province/state, neighbouring city or county estimate is substituted. Current qualifying coverage: Winnipeg (2 published packages), Fargo / West Fargo / Moorhead, Minnesota (one OARA package explicitly covering those routes), and Calgary (one provider serving south Calgary only). Most of the 40,346 directory areas do not yet have pricing evidence.

Multiple providers use an unweighted mean of one eligible seasonal package each, rounded to cents. This is a small, non-random published-package sample, not a citywide market average. A single source is labelled as a single-provider package. Starting rates, unclear step coverage and old-season offers are excluded. Source links, checked dates, included/excluded records, property size, season, trigger, taxes, extras and route limitations appear in the calculator. Season lengths are not prorated. Pricing is a curated snapshot, not live web scraping. Records cease automatic use after 180 days without review.

Current automatic values: Winnipeg CAD 1,149.88 (mean of 999.75 and 1,300); Fargo / West Fargo / Moorhead USD 1,049; Calgary CAD 1,190. OARA does not state tax treatment or exact season dates. Calgary's package covers six months and includes ice melt; Winnipeg examples cover five. These are not standardized transaction-price estimates.

Unsupported markets leave price blank and suppress revenue, profit, break-even and profit bars until **Enter my own price** is used. Costs and route capacity remain visible. Manual prices are labelled as assumptions and stay with the selected market through swaps/reloads. **Automatic local pricing** restores the current source-backed value, or missing status. Reset restores automatic prices and the example operating assumptions.

Storage migrates `snowline-pair-v4` into `snowline-pricing-v5`, retaining selections, filters and operating inputs. Old common example prices (950 CAD / 850 USD) switch to automatic lookup; other valid saved prices remain clearly labelled custom assumptions. Browser storage cannot distinguish a deliberately entered value equal to an old default. No data is uploaded. WebMCP exposes pricing provenance and supports `priceMode: auto/custom`; writing a price selects custom mode. Missing price results remain null.


## Opportunity rating (Version 6)

Each selected market receives an independent 0–100 initial-potential rating when both household counts and matched-station snowfall are available. The rating is a screening aid for choosing where to research, not a predicted return, success probability, validated demand measure or recommendation to open a branch.

The Snowline v1 formula uses 60% snowfall and 40% household base. Snowfall points = min(annual cm / 150, 1) × 60. Household points use linear interpolation between 0→0, 1,000→10, 5,000→20, 20,000→30, and 50,000→40; larger areas are capped at 40. Below 25 cm of annual snowfall the total score is capped at 39. An area reporting zero occupied households scores 0. Final scores round to whole numbers: 70+ strong initial potential, 40–69 mixed initial potential, below 40 limited initial potential. The weights, anchors, caps, category labels, 25 km station-distance caution and 5-point comparison rule are explicit design assumptions for this student tool, not calibrated industry standards.

Both data inputs are required. Unknown is not zero and weights are never redistributed for missing data. A provisional/limited station record, long/unknown station distance, contributing years below 20, substantial household sampling uncertainty or county scope are flagged. Standard source coverage is not evidence of confirmed customer demand. A household-only score range, when available, propagates the published count margin of error through this formula; it is not a confidence interval for business opportunity and does not model snow uncertainty. Comparisons avoid declaring a lead for differences under 5 points, overlapping household-only ranges, or county-versus-local geographies. Canadian municipal and U.S. local boundaries may still differ in scale and composition.

Income, tenure, pricing and unmeasured competition do not enter the rating. Income/tenure coverage is uneven. The number of providers in the curated pricing sample is not a competition count. Household totals include renters and apartments and do not establish detached-home demand, senior households or customers willing to pay.

The separate financial check uses the selected market's current calculator assumptions. Version 7 extends it to flag missing price, zero customers, capacity problems, non-positive profit, all five downside assumptions, and startup funding gaps. These are illustrative workload tests, not local weather predictions. Costs, taxes, startup cash needs, competition, demand, route density and staffing still require local verification. Price/currency edits change financial outcomes but never change the market-data rating. Scores and financial checks refresh when selection, workload or costs change; swaps preserve market-specific inputs. WebMCP includes the rating method, components, limitations and comparison result.
