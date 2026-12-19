## 920. The IEC 60034 Family

- id: `iec-60034-family`
- 主题: `t9`

### 你可能会说

> Motor standards come in a maze — what does the IEC 60034 family actually hold, and how should it be cited without mistakes?

### 是什么
IEC 60034 is the international standard family for rotating machines: ratings and performance, test methods, cooling and protection codes, vibration limits and more — the "identity and verification" system of motors. This card maps the family: which theme lives in which part, with no clause numbers. The map is worth drawing separately because standards are organized by theme and iterated by edition: part numbers are added or replaced, themes are not.

### 别名
IEC rotating-machine standards、60034 series、Motor standards map、IEC family

### 正文分点
#### What lives in the family (by theme, not by number)
| Theme | Part (edition) | What it governs | National counterpart |
|---|---|---|---|
| Ratings and performance | IEC 60034-1:2022 | Ratings, duty types (S1/S3 etc.), temperature-rise limits, general test items | GB/T 755-2025 |
| Loss and efficiency tests | IEC 60034-2-1:2014 | Standard methods for determining losses and efficiency from tests | GB/T 1032-2023 (induction), GB/T 1029-2021 (synchronous) |
| Protection | IEC 60034-5:2020 | IP code classification | GB/T 4942-2021 |
| Cooling | IEC 60034-6:1991 | IC codes | GB/T 1993-1993 |
| Mounting and terminal box | IEC 60034-7:2020 | IM codes (structural type, mounting arrangement, terminal-box position) | GB/T 997-2022 |
| Terminal markings and rotation | IEC 60034-8 | Terminal markings and direction of rotation (year not found; number and title only) | not verified |
| Noise | IEC 60034-9:2021 | Noise limits | GB/T 10069.1-2006 |
| Mechanical vibration | IEC 60034-14:2018 | Vibration measurement, evaluation and limits for machines with shaft-centre height 56 mm and above, output ≤50 MW, speed 120–15000 r/min | GB/T 10068-2020 |
| Efficiency classes (line-fed) | IEC 60034-30-1:2014 | IE1–IE4; applies to 0.12–1000 kW, 2/4/6/8 poles, rated voltage >50 V up to 1 kV | GB 18613-2020 |
| Efficiency classes (variable-speed) | IEC TS 60034-30-2:2016 | IE grading for variable-speed machines | GB 30253-2024 |

"Which theme lives in which part" survives edition updates better than numbers: part numbers are added (-30-2 was added later for variable-speed grading), themes are not. The editions in the table are only "current as verified here"; re-check the current catalogue before citing.

#### Each part governs one segment
Parts divide the work; they do not contain one another, and mixing their clauses is worse than citing nothing: -1 is the general part — which duty, which test items, what temperature-rise limits (the design-side rating and overload practice is in [[rated-point-and-overload|Rated Point and Overload]]); -2-1 defines how losses are measured and how efficiency is computed from tests; -30-1 defines where the efficiency pass line sits. So losses measured per -2-1 are looked up in the -30-1 table; -2-1 never serves as the grading criterion itself. -5, -6 and -7 are the code languages (IP, IC, IM) and set no performance limits; -9 and -14 carry the environmental limits (noise, vibration) and a pass verdict must land on those limit tables. -8 governs terminal markings and direction of rotation — wiring and phase-sequence disputes usually find their basis there.

#### Relation to national standards
National motor standard systems map closely onto IEC (adoption relations verified against current editions); but editions are not synchronized: IEC 60034-1 is currently the 2022 edition, corresponding to GB/T 755-2025; efficiency is split more finely on the national side, GB 18613-2020 covering induction motors and GB 30253-2024 permanent-magnet synchronous motors. Export/import projects follow the version named in the agreement — "same theme, different systems" settles by contract (standard name and edition only, no clauses), and one must never assume "IEC edition X equals national standard year Y".

#### The right way to cite
Write "per the IEC 60034 family (the theme part's full title) + edition year" rather than quoting clause numbers from memory; whether an agreement's citation "includes its own references" or "covers only listed items" is a contract question, not a technical one. A sound example: "per IEC 60034-2-1:2014 Rotating electrical machines – Part 2-1: Standard methods for determining losses and efficiency from tests, scope limited to the no-load test and loss determination". A bare "IEC 60034" cites no part; a part without an edition leaves reviewers unable to check it against the contracted edition; an edition without a scope invites the other side to extend it to the whole test suite.

#### Scope boundaries (not every motor belongs here)
IEC 60034-1:2022 states in its scope that it does not apply to machines for rail vehicles and road vehicles — vehicle drive-motor systems follow GB/T 18488-2024 Electric drive motor systems for electric vehicles as a separate system, and the two cannot substitute for each other. The vibration part is bounded too: IEC 60034-14:2018 covers only machines with shaft-centre height 56 mm and above, output ≤50 MW and speed 120–15000 r/min; check the part's scope before citing it for sub-56 mm micro motors or very high-speed machines, and never force "large-machine limits" onto small machines.

#### Common variants (typology)
| Citation form | Example | Sufficient when | Risk |
|---|---|---|---|
| Family name only | "per IEC 60034" | only for verbal discussion of "which system" | no part, no edition — untraceable, undecidable |
| Part only | "per IEC 60034-2-1" | internal technical notes | edition unknown; year-to-year comparison fails |
| Part + edition | "per IEC 60034-2-1:2014" | design documents, test reports | scope unbounded — easily over-extended |
| Part + edition + scope | "…scope limited to the no-load test" | contracts, acceptance agreements | still disputed if the scope wording is vague |
| Cross-cite a national standard | "per GB/T 1032-2023" | domestic delivery and certification | not synchronized with IEC editions; mixing the two misaligns them |

#### Citation failures and their criteria
- Edition failure: the document cites IEC 60034-1:2017 while the current edition is 2022; criterion is that the contract/report date does not match the standard's current-edition catalogue (check the IEC site or the national standards full-text system).
- Part mismatch: efficiency classes cited "per 60034-2-1", or temperature-rise limits cited "per 60034-30-1"; criterion is that the cited part's title does not match the judged content — a part titled "standard methods for determining losses and efficiency from tests" cannot supply a class pass line.
- Scope overreach: judging a vehicle drive motor with 60034-1, or a sub-56 mm motor with 60034-14; criterion is that the standard's scope statement does not match the object under test.
- Family name only: "per the IEC 60034 series" with no part and no year; criterion is that no test-method table or limit table can be located during review.
- System mixing: IEC years and national years listed side by side at random in one report; criterion is that the two systems for the same theme are given neither a mapping nor a statement of which one governs.
Correction: list a "standards register (number + edition + title + scope)" at the head of the document, and let the body cite only entries from that register.

#### Relation to this atlas
All standards content here (codes, limits, methods) explains only the family logic and criteria, and never copies clause text — the current standard's original text governs.

Boundary: this card draws only the IEC 60034 theme map and citation posture; IP code definitions belong to [[ip-ingress-protection|IP Ingress Protection]], IC codes to [[ic-cooling-codes|IC Cooling Codes]], vibration limits to [[vibration-limit-standards|Vibration Limit Standards]]; how each test is run and how its criteria are read belongs to 902–916, the failure tree to 928–934, and selection workflow to 800.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Standards citation workflow (flow view): four vertical steps — pick the theme, match the part, check the current edition, cite full title plus edition plus scope; a footer notes that citing the family name alone is no basis at all">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <text x="200" y="24" text-anchor="middle" fill="var(--text)">Four steps to cite IEC 60034</text>
    <g fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6">
      <rect x="40" y="42" width="300" height="32" rx="5"/>
      <rect x="40" y="86" width="300" height="32" rx="5"/>
      <rect x="40" y="130" width="300" height="32" rx="5"/>
      <rect x="40" y="174" width="300" height="32" rx="5"/>
    </g>
    <text x="190" y="62" text-anchor="middle" fill="var(--text-2)">1 Theme: rating / test / code / limits</text>
    <text x="190" y="106" text-anchor="middle" fill="var(--text-2)">2 Match the part: -1 / -2-1 / -5 / -14</text>
    <text x="190" y="150" text-anchor="middle" fill="var(--text-2)">3 Check the current edition and year</text>
    <text x="190" y="194" text-anchor="middle" fill="var(--text-2)">4 Cite full title + edition + scope + verdict</text>
    <g stroke="var(--gray-4)" stroke-width="1.6">
      <line x1="190" y1="75" x2="190" y2="83"/>
      <line x1="190" y1="119" x2="190" y2="127"/>
      <line x1="190" y1="163" x2="190" y2="171"/>
    </g>
    <g fill="var(--gray-4)">
      <path d="M190 84 l-5 -8 l10 0 Z"/>
      <path d="M190 128 l-5 -8 l10 0 Z"/>
      <path d="M190 172 l-5 -8 l10 0 Z"/>
    </g>
    <text x="200" y="220" text-anchor="middle" font-size="12" fill="var(--text-3)">"IEC 60034" alone = no basis; the edition is not decoration.</text>
  </g>
</svg>
```

### 一句话
Five themed blocks, five parts — find the part by theme, not by number.

### 使用场景
**什么时候用**
- Deciding "which theme to cite" when writing agreements or reports
- Checking current editions and system mappings for new projects
- Explaining "what the standards govern" to non-motor colleagues

**什么时候不用**
- Looking up clause text — the standard's original (not carried here)
- Code definitions — see [[ip-ingress-protection|IP Ingress Protection]] and [[ic-cooling-codes|IC Cooling Codes]]
- Failure criteria — engineering judgment, not standard clauses

### 主线位置
当前: 5
标题: Verify on the ground
说明: The standards-family map: find parts by theme, cite files by edition

1. Know the family —— five theme blocks
2. Know the system mapping —— IEC vs national
3. Fix the citation posture —— full title + edition
4. Return to the original —— never quote clauses from memory

### 容易混淆
- vs **Specific parts**：the family map never replaces a part; citations must land on "theme part + edition", not a bare "IEC 60034".
- vs **National systems**：themes correspond but texts are independent; cross-system projects settle by agreement, never by default equivalence.
- vs **Product standards**：60034 governs "the rotating machine body"; machine/system-level requirements live elsewhere — scope boundaries matter.

### 选择题
The safest way to cite motor test methods in an agreement?
- A. One sentence: "per IEC 60034"
- B. "Per the IEC 60034 family (test-methods part full title) + edition year, scope limited to the listed tests"
- C. Quote clause numbers from memory
- D. No standard, verbal agreement
答案: B
解析: Citations must land on "theme part + edition" with a bounded scope — A leaves the scope vague, C violates "the original text governs", D has no basis; B is the correct full-title-plus-edition-plus-scope posture.

### 接下来学什么
- [[efficiency-class-ie]] —— the family's efficiency grading in use
- [[test-overview]] —— how standards land on the two test lists

### 来源
- IEC 60034-1:2022 Rotating electrical machines – Part 1: Rating and performance, International Electrotechnical Commission, 2022: the general part for ratings, duty types and temperature-rise limits (the former 2017 year was outdated and is corrected to the current edition).
- IEC 60034-2-1:2014 Rotating electrical machines – Part 2-1: Standard methods for determining losses and efficiency from tests, International Electrotechnical Commission, 2014.
- IEC 60034-5:2020 Rotating electrical machines – Part 5: Degrees of protection provided by the integral design of rotating electrical machines (IP code) – Classification, International Electrotechnical Commission, 2020.
- IEC 60034-6:1991 Rotating electrical machines – Part 6: Methods of cooling (IC code), International Electrotechnical Commission, 1991.
- IEC 60034-7:2020 Rotating electrical machines – Part 7: Classification of types of construction, mounting arrangements and terminal box position (IM code), International Electrotechnical Commission, 2020.
- IEC 60034-8 Rotating electrical machines – Part 8: Terminal markings and direction of rotation, International Electrotechnical Commission, year not found, number and title only.
- IEC 60034-9:2021 Rotating electrical machines – Part 9: Noise limits, International Electrotechnical Commission, 2021.
- IEC 60034-14:2018 Rotating electrical machines – Part 14: Mechanical vibration of certain machines with shaft heights 56 mm and higher – Measurement, evaluation and limits of vibration severity, International Electrotechnical Commission, 2018.
- IEC 60034-30-1:2014 Rotating electrical machines – Part 30-1: Efficiency classes of line operated AC motors (IE code), International Electrotechnical Commission, 2014.
- IEC TS 60034-30-2:2016 Rotating electrical machines – Part 30-2: Efficiency classes of variable speed AC motors (IE code), International Electrotechnical Commission, 2016.
- GB/T 755-2025 Rotating electrical machines – Rating and performance, State Administration for Market Regulation & Standardization Administration of China, 2025.
- GB/T 1032-2023 Test procedures for three-phase induction motors, State Administration for Market Regulation & Standardization Administration of China, 2023.
- GB/T 1029-2021 Test procedures for three-phase synchronous machines, State Administration for Market Regulation & Standardization Administration of China, 2021.
- GB/T 4942-2021 Degrees of protection provided by the integral design of rotating electrical machines (IP code) – Classification, State Administration for Market Regulation & Standardization Administration of China, 2021.
- GB/T 1993-1993 Cooling methods for rotating electrical machines, State Bureau of Technical Supervision, 1993.
- GB/T 997-2022 Classification of types of construction, mounting arrangements and terminal box position for rotating electrical machines (IM code), State Administration for Market Regulation & Standardization Administration of China, 2022.
- GB/T 10069.1-2006 Measurement of airborne noise emitted by rotating electrical machines and the noise limits – Part 1: Method for the measurement of airborne noise emitted by rotating electrical machines, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2006.
- GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher – Measurement, evaluation and limits of vibration severity, State Administration for Market Regulation & Standardization Administration of China, 2020.
- GB 18613-2020 Minimum allowable values of energy efficiency and energy efficiency grades for motors, State Administration for Market Regulation & Standardization Administration of China, 2020.
- GB 30253-2024 Minimum allowable values of energy efficiency and energy efficiency grades for permanent magnet synchronous motors, State Administration for Market Regulation & Standardization Administration of China, 2024.
- GB/T 18488-2024 Electric drive motor systems for electric vehicles, State Administration for Market Regulation & Standardization Administration of China, 2024: the separate vehicle-side system, used here to mark 60034's scope boundary.
