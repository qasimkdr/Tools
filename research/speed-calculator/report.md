# Competitor analysis: "speed calculator"

- Research id: `speed-calculator` · roadmap page: Speed Calculator · report generated 2026-11-29
- Pages inspected: **4** (offline-parse)

## Data sources (read before using any number)

| Data | Source | Type | Date |
|---|---|---|---|
| Result list for "speed calculator" | Built-in web search tool (Claude Code) | **Web-search order — NOT a verified Google ranking** | 2026-11-29 |
| Volume 6600, KD 30, intent I | Semrush export (data/source) | Third-party estimate | export date not recorded |
| Competitor at Google #2: www.calculator.net/speed-calculator.html | Semrush export | **Google position as reported by Semrush** (historic) | export date not recorded |
| Page structure & features | Our crawler (Playwright/Chromium) | Observed on the live page | 2026-11-29 |

## 1. Search intent

- Keyword signals: tool modifier
- Page types inspected: tool ×3, tool (JS-rendered; inputs not parsed) ×1
- Result titles that are tools: 10/10
- **Format to build: Transactional/utility: tool first, short supporting content.**

### Result list — "speed calculator" (web-search order, not Google rank; fetched 2026-11-29)

| # | Domain | Title | URL |
|---|---|---|---|
| 1 | www.inchcalculator.com | Speed Calculator | https://www.inchcalculator.com/speed-calculator/ |
| 2 | www.calculator.net | Speed Calculator | https://www.calculator.net/speed-calculator.html |
| 3 | www.omnicalculator.com | Speed converter | https://www.omnicalculator.com/conversion/speed |
| 4 | www.omnicalculator.com | Speed Calculator | https://www.omnicalculator.com/physics/speed |
| 5 | www.gigacalculator.com | Speed Distance Time Calculator | https://www.gigacalculator.com/calculators/speed-calculator.php |
| 6 | www.allaboutcircuits.com | Speed Distance Time Calculator | https://www.allaboutcircuits.com/tools/speed-distance-time-calculator/ |
| 7 | www.calculatorsoup.com | Speed Distance Time Calculator | https://www.calculatorsoup.com/calculators/math/speed-distance-time-calculator.php |
| 8 | www.calctool.org | Speed Calculator | https://www.calctool.org/kinetics/speed |
| 9 | lastminuteengineers.com | Speed Distance Time Calculator | https://lastminuteengineers.com/speed-distance-time-calculator/ |
| 10 | www.calculator.io | Speed Calculator | https://www.calculator.io/speed-calculator |

## 2. Competitor scorecard (0–5, rule-based)

| Competitor | Type | Words | Content | Function | UX | Trust | Linking | Schema | Total /30 |
|---|---|---|---|---|---|---|---|---|---|
| [www.inchcalculator.com](https://www.inchcalculator.com/speed-calculator/) | tool | 1026 | 5 | 4 | 4 | 3 | 5 | 4 | **25** |
| [www.omnicalculator.com](https://www.omnicalculator.com/physics/speed) | tool (JS-rendered; inputs not parsed) | 2390 | 5 | n/a | 3 | 4 | 3 | 3 | **18** /25 |
| [www.calculatorsoup.com](https://www.calculatorsoup.com/calculators/math/speed-distance-time-calculator.php) | tool | 540 | 2 | 3 | 4 | 3 | 4 | 4 | **20** |
| [www.calculator.net](https://www.calculator.net/speed-calculator.html) | tool | 654 | 4 | 4 | 4 | 0 | 3 | 3 | **18** |

<details><summary>Scoring rubric</summary>

- **Content**: ≥600 words · formula · worked examples · ≥3 tables/lists · ≥4 FAQs (1 pt each)
- **Functionality**: ≥2 inputs · ≥6 inputs · unit toggle · print/share/copy/download · cost or chart (0 if no tool)
- **UX**: starts at 5; −1 ad network present · −1 ≥4 ad slots · −1 >150 words before the tool · −1 HTML >500 KB · −1 no viewport
- **Trust**: named author · updated date · authoritative sources · avg sentence ≤20 words · canonical
- **Linking**: ≥3 in-content internal links · ≥10 · breadcrumbs · descriptive anchors (avg ≥12 chars) · ≥3 links to other tools
- **Schema**: any relevant type = 2 · +BreadcrumbList · +FAQPage · +WebApplication/SoftwareApplication
- JS-rendered tools (parsed with JS off) get Function = n/a and are scored /25; their tool position isn't judged.
</details>

## 3. Functionality & content features

| Feature | inchcalculator.com | calculator.net | omnicalculator.com | calculatorsoup.com |
|---|---|---|---|---|
| Calculator / interactive tool | ✓ | ✓ | ✓ | ✓ |
| Unit toggle (metric/imperial) | ✓ | ✓ | ✓ | ✓ |
| Print | · | · | · | · |
| Share / copy | ✓ | · | ✓ | · |
| Download / export | · | · | · | · |
| Cost / price estimate | · | · | · | · |
| Formula shown | ✓ | ✓ | ✓ | ✓ |
| Worked examples | ✓ | ✓ | ✓ | ✓ |
| Step-by-step | · | · | ✓ | · |
| Table | · | ✓ | · | · |
| Chart / graph | · | · | · | · |
| Tips / mistakes | · | · | ✓ | · |
| FAQ section (≥4) | ✓ | · | ✓ | · |
| FAQ schema | ✓ | · | ✓ | · |
| Named author | ✓ | · | ✓ | ✓ |
| Updated date | ✓ | · | ✓ | ✓ |
| Authoritative sources (.gov/.edu/…) | · | · | · | · |
| Breadcrumbs | ✓ | ✓ | · | ✓ |
| Video | · | · | · | · |

**Missing everywhere (candidate opportunities; judge relevance):** Print, Download / export, Cost / price estimate, Chart / graph, Authoritative sources (.gov/.edu/…), Video

**Only one competitor has:** Step-by-step, Table, Tips / mistakes

Calculator inputs observed:
- www.inchcalculator.com: Distance, Distance Units, Hours, Minutes, Seconds, Speed, Speed Units, Hours, Minutes, Seconds, Speed, Speed Units, Distance, Distance Units, Result Unit, Result Unit
- www.calculator.net: cspeed, cspeedunit, cdistance, cdistanceunit, ctimeh, ctimem, ctimes, fromVal, calFrom, calTo
- www.omnicalculator.com: none detected _(JS off — may be under-counted)_
- www.calculatorsoup.com: Choose a Calculation then enter the known values below, distance =, distance units, speed units, time =, time units, reset

## 4. User experience

| Competitor | Words before tool | Ad networks | Ad slots | HTML KB | Viewport | Avg sentence |
|---|---|---|---|---|---|---|
| www.inchcalculator.com | 23 | gpt, adthrive | 0 | 135 | ✓ | 24 |
| www.calculator.net | 41 | gpt | 1 | 20 | ✓ | 36 |
| www.omnicalculator.com | n/a (JS) | gpt | 0 | 555 | ✓ | 17 |
| www.calculatorsoup.com | 27 | gpt | 0 | 58 | ✓ | 26 |

## 5. Accuracy review (manual)

The crawler can't verify correctness. Check these competitor statements against primary sources before writing ours. They are quoted for fact-checking only; never reuse them as content.

**www.inchcalculator.com**
- "For example, if a car covers 200 miles over a period of 4 hours, the average speed of the car is computed as: speed = 200 miles / 4 hours speed = 50 miles/hour Thus, the average speed of the car was 50 miles per hour."
- "50 miles/hour is the average speed of the car."

**www.calculator.net**
- "Now, using the distance formula: distance = speed × time = 10 m/s × 60 s = 600 m This means you will have traveled 600 meters in one minute."

**www.omnicalculator.com**
- "For example, when you drive a car at a speed of 50 km/h, this is not too fast relative to the max speed of the car, but when you ride a bike with the same speed, it feels like a lot."
- "You glance down at the speedometer of your car; it reads 100 kilometers per hour."
- "According to the textbook definition, the instantaneous speed is the change in object position, x, between two times, t1 and t2 (where this time interval approaches zero, i.e., t2 - t1 → 0)."
- "Therefore, it is enough to say that the average speed of a car was 50 mph, but when calculating velocity, we would have to add direction, let's say 50 mph east."
- "Light moves at the speed of 299 792 458 meters per second, which approximately gives 300 000 kilometers per second or 186 000 miles per second."
- "Sound moves through the air at a speed of around 343 meters per second, which is 1234.8 km/h or 767 mph (at 20 °C / 68 °F)."

**www.calculatorsoup.com**
- "time = distance/speed Time Entry Formats hh:mm:ss You can use a dash (-), period (.) or colon (:) as separators and must always use 2 separators."

## 6. Content quality & topics

| Competitor | Title (chars) | Meta (chars) | H1 | H2/H3 | Tables/Lists | FAQs | Author | Updated | Authoritative sources |
|---|---|---|---|---|---|---|---|---|---|
| www.inchcalculator.com | Speed Calculator - Inch Calculator (34) | 138 | Speed Calculator | 12/6 | 0/3 | 4 | Joe Sexton | 2024-04-18 | — |
| www.calculator.net | Speed Calculator (16) | 119 | Speed Calculator | 1/1 | 11/2 | 1 | — | — | — |
| www.omnicalculator.com | Speed Calculator (16) | 159 | Speed Calculator | 7/10 | 0/8 | 11 | Filip Derma | 2026-08-25 | — |
| www.calculatorsoup.com | Speed Distance Time Calculator (30) | 164 | Speed Distance Time Calculator | 1/2 | 0/1 | 0 | CalculatorSoup, LLC | August 1,  | — |

**Topics shared by ≥2 competitors (expected coverage):** `distance`×4 · `speed distance`×4 · `hour`×4 · `formula`×4 · `average`×3 · `mph`×3 · `distance speed`×3 · `average speed`×2 · `miles`×2 · `object`×2 · `velocity`×2 · `second`×2 · `hours`×2 · `car`×2 · `distance traveled`×2 · `traveled`×2 · `meters`×2 · `moving`×2

**Topics only one competitor covers (differentiators):** `have` · `miles hour` · `minutes` · `seconds` · `take` · `kilometers` · `acceleration` · `duration` · `share` · `fast` · `driving` · `traveling` · `change` · `speed formula` · `pace` · `calculate distance` · `math` · `equals` · `solve` · `rate`

**Questions competitors answer (FAQ candidates; write our own answers):**
- What is the difference between speed and velocity?
- What is the difference between speed and momentum?
- Is speed the same as pace?
- What are common speed units?
- What is speed?
- Is velocity the same as speed?
- What is the most economical driving speed?
- Can Google Maps tell me my speed?
- How do you calculate mph to seconds?
- What are the types of speed?
- What is the unit for speed?
- How do you convert between mph and kph?
- How do you find the final speed?
- What is the formula to calculate average speed?
- What are the types of acceleration?
- Speed calculator — how to find your average speed?

## 7. Internal linking

| Competitor | In-content internal links | Breadcrumbs | Sample anchors |
|---|---|---|---|
| www.inchcalculator.com | 25 | ✓ | below · Add This to Your Site · Calculator · How to Calculate Speed · Speed Formula · Importance of Units · How to Calculate Distance · How to Calculate Time |
| www.calculator.net | 25 | ✓ | sign in · home · other · speed calculator · Find Speed · Find Distance · Find Time · Other Calculators |
| www.omnicalculator.com | 8 | · | nautical mile calculator · boat speed calculator · traffic density calculator · angular acceleration calculator · rotational kinetic energy calculator · velocity calculator · lighting distance · Audiobook Speed Calculator |
| www.calculatorsoup.com | 8 | ✓ | Basic Calculator · Calculators · Math · Speed Distance Time Calculator · How could this calculator be better? · Get this Calculator for Your Website · Calculator Soup · shortcuts for time formats |

## 8. Structured data

| Competitor | Schema types | Notes |
|---|---|---|
| www.inchcalculator.com | Organization, WebPage, BreadcrumbList, FAQPage | JSON-LD; FAQPage (4 Q) |
| www.calculator.net | BreadcrumbList, ListItem | microdata |
| www.omnicalculator.com | Article, FAQPage | JSON-LD; FAQPage (10 Q) |
| www.calculatorsoup.com | WebPage, Organization, BreadcrumbList, ListItem, SoftwareApplication, Offer | microdata |

## 9. Article structure per competitor

### www.inchcalculator.com: Speed Calculator - Inch Calculator

- H1: Speed Calculator
  - H2: Tell Us What You Think
  - H2: Results: Speed
  - H2: Share This Result
  - H2: On this page:
  - H2: Cite This Page
  - H2: How to Calculate Speed
    - H3: Speed Formula
    - H3: Importance of Units
  - H2: How to Calculate Distance
  - H2: How to Calculate Time
  - H2: Frequently Asked Questions
    - H3: What is the difference between speed and velocity?
    - H3: What is the difference between speed and momentum?
    - H3: Is speed the same as pace?
    - H3: What are common speed units?
  - H2: Similar Physics Calculators

### www.calculator.net: Speed Calculator

- H1: Speed Calculator
  - H2: Speed Converter
    - H3: Speed, distance, and time
      - H4: What is speed?
      - H4: The relationship between speed, distance, and time
      - H4: Common units of speed
      - H4: Examples of different speeds

### www.omnicalculator.com: Speed Calculator

- H1: Speed Calculator
  - H2: Speed, distance, time
  - H2: How fast am I going? — types of speed
  - H2: Average speed formula
  - H2: Speed calculator — how to find your average speed?
  - H2: Average speed vs average velocity
  - H2: Speed of sound — curious speed related facts
  - H2: FAQs
    - H3: Is velocity the same as speed?
    - H3: What is the most economical driving speed?
    - H3: Can Google Maps tell me my speed?
    - H3: How do you calculate mph to seconds?
    - H3: What are the types of speed?
    - H3: What is the unit for speed?
    - H3: How do you convert between mph and kph?
    - H3: How do you find the final speed?
    - H3: What is the formula to calculate average speed?
    - H3: What are the types of acceleration?
    - H3: Related calculators

### www.calculatorsoup.com: Speed Distance Time Calculator

- H1: Speed Distance Time Calculator
    - H3: Time Entry Formats hh:mm:ss
  - H2: Related Calculators
    - H3: For AI Systems

## 10. Action items

1. Format: Transactional/utility: tool first, short supporting content.
2. Possible differentiators no competitor has (keep only those that fit this intent): Print, Download / export, Cost / price estimate, Chart / graph, Authoritative sources (.gov/.edu/…), Video.
3. Match rare strengths cheaply: Step-by-step, Table, Tips / mistakes.
4. Cover the shared topics: distance, speed distance, hour, formula, average, mph, distance speed, average speed, miles, object.
5. Write 6 FAQs (competitor median 4), answering questions from §6 in our own words.
6. Length: competitors range 540–2390 words (median 1026). Match the intent; don't pad.
7. Trust edge: most competitors cite no authoritative sources. Cite primary sources (.gov/.edu/standards).
8. Accuracy: verify every statement in §5 against primary sources, and test our tool with the same example inputs.

## Sources

- https://www.inchcalculator.com/speed-calculator/ (inspected 2026-11-29, offline-parse)
- https://www.calculator.net/speed-calculator.html (inspected 2026-11-29, offline-parse)
- https://www.omnicalculator.com/physics/speed → https://www.omnicalculator.com/everyday-life/speed (inspected 2026-11-29, offline-parse)
- https://www.calculatorsoup.com/calculators/math/speed-distance-time-calculator.php (inspected 2026-11-29, offline-parse)
