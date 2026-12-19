## 055. Chassis Tuning & Subjective Evaluation

- id: `chassis-tuning`
- 分类: `c32`

### 你可能会说

> "Two cars have almost the same spec sheet — the same suspension type, the same tire size — yet one drives like a boat and the other like a go-kart. What is the thing in between called? And who decides it?"

### 是什么

Chassis tuning is the engineering stage that, once the hardware is fixed, translates parameters into feel: spring stiffness, damper-valve characteristics, bushing stiffness, the steering assist curve, brake pedal feel, the intervention personality of the electronic stability system — the trade-off made on each parameter maps directly onto a personality you can feel. Verifying it stands on two legs: objective testing (the K&C rig, steady-state cornering, the moose test and so on, which have standards to follow — China's test method for handling stability is GB/T 6323-2014) and subjective evaluation (evaluators score by attribute, and each company's system differs). Tuning is not black magic: feel is a function of the parameters; but neither is it purely objective — the final verdict on "good to drive" comes from a human evaluation system.

### 详解

- What tuning works on is a list of parameters: spring stiffness and anti-roll bar diameter set the baseline for body roll; the characteristic curve of the damper valves (how the low-speed and high-speed valves each open) sets residual oscillation and any sense of looseness; bushing stiffness sets the split between ride isolation and road feel; the steering assist curve and steering-system friction set weight, self-centering and centre feel; the brake pedal ratio sets the linearity of pedal feel; and the timing and strength of ESP intervention set the personality of "someone there to catch you before you lose stability". These parameters constrain one another — stiffening one end usually means softening another — and the whole craft of tuning lies in the compromise.
- Objective testing answers "how much": the K&C rig measures the kinematics and compliance of the suspension (how wheel alignment angles change with applied force); tests such as steady-state cornering and steering return-to-centre measure handling stability (in China under GB/T 6323-2014, which adopts the international standard method); the moose test (the internationally common ISO 3888-1 double lane change around an obstacle) measures controllability in an extreme lane change. Objective metrics are reproducible and comparable, but they cover only "the dimensions that can be measured" — whether a car is "good to drive", "follows your hands" or "feels premium" is something instruments cannot say.
- Subjective evaluation answers "is it good": trained evaluators score by attribute (steering feel, body control, suspension comfort and noise each have their own attributes and rating scales), driving back to back in groups over routes and conditions, and the results are pooled into development decisions. Every carmaker has its own evaluation system and scales (an internal method whose details are not published; the common industry practice is a 10-point scale, and production lines usually have to clear a fairly high band) — it is the "final review" of new-car development, and one of the reasons the same hardware drives so differently under different brands.
- Electric cars have rewritten part of the tuning question: laying the battery flat pushes the centre of mass down a long way, so roll is inherently better off (the mass side of the account belongs to [[vehicle-mass]]); but sprung mass is larger too, and that inertia means braking, tires and suspension all have to be matched afresh; blending regenerative braking with hydraulic braking has changed pedal-feel engineering (belonging to [[brake-by-wire]] and [[regen-braking]]); and instant full torque in acceleration demands finer traction control. In one sentence: tuning experience from the combustion era cannot simply be carried over wholesale — it has to be recalibrated around the new mass distribution and power characteristics.
- "Can it be OTA'd" has to be answered in layers: electronic calibration — assist curves, damper maps (damping calibration that looks up a table by operating condition), ESP thresholds, regeneration strength — can be updated over the air (this too is part of "software-defined chassis", and the coordination layer belongs to [[chassis-domain]]); mechanical and structural items — spring stiffness, bushings, geometry hard points — are fixed the moment they go on the car and can only wait for the next generation. So with the claim "a later OTA improves the handling", what can change is the calibration layer, not the mechanical layer.
- Boundaries: the hardware of suspension, steering and braking belongs to [[air-suspension]] (780), [[steer-by-wire]] (770) and [[brake-by-wire]] (775); coordination across components at run time belongs to [[chassis-domain]] (785), while this entry covers how the parameters are settled before the factory; the half of the story that is the texture of noise and vibration belongs to [[vehicle-nvh]] (795); and the basis for mass distribution belongs to [[vehicle-mass]] (270).

### 先知道

- Chassis Domain Control（见 [[chassis-domain]]）
- Vehicle Mass（见 [[vehicle-mass]]）

### 别名

chassis calibration、handling tuning、subjective evaluation、chassis development

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Curve view: piston velocity runs across and damper force up, with the comfort, balance and sport curves rising in that order — one damper valve tuned three ways."><defs><marker id="mk-chassis-tuning-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-chassis-tuning-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-chassis-tuning-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-chassis-tuning-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-chassis-tuning-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-chassis-tuning-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="45" y1="190" x2="372" y2="190" stroke="var(--gray-4)" stroke-width="1.2"/><line x1="45" y1="32" x2="45" y2="190" stroke="var(--gray-4)" stroke-width="1.2"/><text x="44" y="20" font-size="12" fill="var(--text-3)">Damper force</text><text x="372" y="208" font-size="12" text-anchor="end" fill="var(--text-3)">Piston speed</text><polyline points="52,182 90,172 140,157 190,146 240,138 300,132 340,130" fill="none" stroke="var(--green)" stroke-width="2.2"/><polyline points="52,183 90,166 140,144 190,128 240,117 300,110 340,107" fill="none" stroke="var(--brand)" stroke-width="2.2"/><polyline points="52,184 90,155 140,120 190,96 240,80 300,70 340,66" fill="none" stroke="var(--orange)" stroke-width="2.2"/><text x="372" y="134" text-anchor="end" fill="var(--green)">Comfort</text><text x="372" y="111" text-anchor="end" fill="var(--brand)">Balance</text><text x="372" y="70" text-anchor="end" fill="var(--orange)">Sport</text></g></svg>
```

### 一句话

Chassis tuning is the engineering of translating parameters into feel: springs, damping, assist, pedal feel and electronic intervention, each parameter mapping onto a personality and every trade-off being a compromise; verification stands on two lines, objective testing (with standards to follow) and subjective evaluation (evaluators scoring) — "good to drive" is a function of the parameters, but the final verdict rests with a human evaluation system.

### 演示注解


Figure note: Curve view — one damper valve, three tunes trading comfort for control.

Diagram: the new figure is a curve view and answers only one question — how the three tunes differ. Piston velocity runs across and damper force up, and the comfort, balance and sport curves rise in that order: one valve family, opening early is soft and opening late is firm, and the trade-off is filtering versus body control. The axes carry no ticks or numbers; the curves are qualitative, not the measured characteristic of any particular car.

Removed from the old figure: the title and subtitle, the four parameter-to-feel mappings (spring stiffness and anti-roll bar, damper-valve curves, steering assist and friction, brake pedal ratio and ESP intervention) with all their sub-labels, the two verification lines below (moose test ISO 3888-1, K&C rig, steady-state cornering GB/T 6323-2014; evaluators scoring by attribute), and the two footnotes on the EV question and on "OTA retuning only the calibration layer". The four parameters and the feel each produces are in the body section "The parameter list: feel is a function of the parameters"; the two verification lines are in "Objective testing" and "Subjective evaluation"; the EV question and the OTA layering are in "The tuning question has changed in the electric era".

Original note kept (the old figure's note, verbatim): The schematic maps the four most intuitive groups of tuning parameters, while real tuning works on far more than these (bushings, tires, self-aligning torque, fade matching and so on are all included); the left-to-right correspondences are qualitative, and there is still a great deal of compromise inside each mapping. Each carmaker's subjective evaluation system is an internal method whose details are not published, and the figure states only the common industry practice.

### 主线位置

当前: 6

标题: Where this term sits in the "ADAS & Chassis" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Who is responsible —— ADAS levels and the responsibility divide
2. What it sees with and how it thinks —— perception hardware and decision algorithms
3. How it interacts —— smart cockpit and the vehicle-OS ecosystem
4. How it executes —— steer-by-wire and brake-by-wire
5. Suspension and the chassis domain —— how firmness and height are adjusted, and who coordinates them
6. Feel and noise —— chassis tuning and vehicle NVH
7. The parking loop —— the scenario where perception plus by-wire closes most easily

### 正文分点

#### The parameter list: feel is a function of the parameters

Fuzzy impressions such as "handles well" or "premium chassis" come apart into a list of parameters: spring stiffness and anti-roll bar diameter fix the baseline for roll — how far the body leans in a corner and how many times it wobbles over a pothole in a straight line; damper-valve characteristics fix "how quickly the movement is gathered up" — the opening curve of each of the compression and rebound stages decides whether a bump is "pressed down in one go" or "bounces twice"; bushing stiffness decides the split between ride isolation and road feel — too soft and it floats, too stiff and it turns harsh; the steering assist curve and system friction fix the main axis of feel — is it light at low speed, stable at high speed, does it self-centre naturally, does it follow your hands in the centre zone; the brake pedal ratio and boost characteristics fix pedal feel — initial dead travel, linearity, confidence when you press hard; and the intervention threshold and strength of the electronic stability system fix the "fallback personality" — does it quietly lend a hand, or grab control abruptly and give you a fright. The parameters constrain one another (comfort against support, road feel against ride isolation), and the engineering effort of tuning is finding the optimum for the current model's positioning inside that web of constraints.

#### Objective testing: only what can be measured has consensus

The value of objective testing is that it is reproducible and comparable. The K&C rig mounts the suspension on its own and measures kinematics and compliance — how wheel alignment angles change with longitudinal force, lateral force and vertical travel, and these characteristics decide "the chassis fundamentals of this car"; tests such as steady-state cornering and steering return-to-centre produce quantified curves of handling stability (in China under GB/T 6323-2014, which adopts the international standard method); and the moose test (the internationally accepted ISO 3888-1 double lane change course) measures the controllability and the passing speed of the "human + car" system in an extreme lane change. Note the basis of the objective metrics: a moose-test result depends on the test protocol and on the driver's skill, so results from different outlets cannot be compared directly; change the tire specification on the same car and the result may shift noticeably — objective testing answers "how much, under what conditions", not "where does this car rank for handling".

#### Subjective evaluation: the final verdict is human

Judgements such as "good to drive", "premium" and "follows your hands" cannot be measured by instruments — they live in a subjective evaluation system: trained evaluators give scores by attribute (steering, body control, comfort and clarity of feedback each have their own attributes), driving back to back in groups over a fixed route and set of conditions, with the results pooled into statistics that feed development decisions. Each company's attribute definitions and rating scales are internal methods that are not published (the common industry practice is a 10-point scale, with production lines having to clear a fairly high band), but the existence of the system is itself the conclusion: the final review of chassis development is not an instrument but trained people. That also explains a common phenomenon — the same supplier hardware behaving completely differently under different brands: different parameter choices and different rating scales mean a different definition of "good".

#### The tuning question has changed in the electric era

An electric car is not "a combustion car minus the engine"; the chassis parameter space has been reshuffled. On the favourable side: laying the battery flat lowers the centre of mass, so roll is inherently improved and cornering attitude is steadier (the basis for mass belongs to [[vehicle-mass]]). On the cost side: sprung mass is generally larger, and at the same lateral acceleration the inertia is stronger — braking distance, tire load and suspension load carrying all have to be matched afresh; instant full torque makes "lurching" easier, so traction control has to be calibrated more finely; and blending the feel of regenerative braking with hydraulic braking is new engineering (belonging to [[brake-by-wire]]). Add one more variable: the coordination layer has entered the software era ([[chassis-domain]]), and part of the "personality" has moved from factory calibration to run time, updatable over the air — but the boundary has to be kept clear: what can be changed online is the calibration layer (curves, thresholds, maps), while mechanical and structural items (springs, bushings, hard points) are fixed the moment they go on the car. Seeing the claim "an OTA improves the handling", it is worth asking: which layer is being changed?

#### Quantifiable tuning targets: a few common figures and their basis

Tuning is finally decided by subjective evaluation, but the targets themselves are quantifiable; these are the common groups:

- Ride frequency: the vertical natural frequency of the body f ≈ (1/2π)√(k/m); production passenger cars usually land at 1.0–1.8 Hz front and rear (comfort-oriented 1.0–1.3 Hz, sport-oriented 1.4–1.8 Hz, basis at kerb weight). Once spring stiffness is fixed the ride frequency is fixed — this is the most direct quantitative expression of "soft or stiff springs"; the front-to-rear frequency ratio (the rear usually slightly higher than the front) decides the phase of body pitch over a bump, and is where the "nose dive / squat" calibration starts.
- Damping ratio: the damping ratio paired with the ride frequency is commonly 0.2–0.4 (dimensionless); too low and residual oscillation grows, too high and road feel turns harsh; the high- and low-speed valves in the compression and rebound stages are exactly the split of "soft on small ripples, firm on big impacts" on top of that overall damping ratio.
- Pedal and steering: brake pedal total travel is mostly 80–120 mm (model basis varies widely) and maximum pedal force is on the order of 200–300 N; torque hysteresis caused by steering-system friction is usually held around the 1–2 N·m order (steering-wheel basis), and the assist gradient in the centre zone (steering wheel around ±10°) decides whether it "follows your hands".
- Limit conditions: steady-state cornering is often judged at 0.4 g lateral acceleration for front/rear roll-stiffness distribution and understeer/oversteer character (the test-method basis of GB/T 6323-2014); the moose test (ISO 3888-1 double lane change) looks at passing speed — but, as noted, results across outlets and tire specifications cannot be compared directly.

These figures are not "pass lines" but a design language: within the same model positioning, 0.2 Hz more ride frequency or 0.05 less damping ratio changes the personality the driver feels. When these numbers appear in a calibration report, line up the basis first — kerb weight or full load, tire specification, road surface and temperature all affect comparability.

#### Failure symptoms and field criteria: the typical symptoms of a tuning problem

When tuning goes wrong the symptoms usually show up earlier than any fault code; the key is to translate them into criteria that can be measured:

- Too much residual oscillation (the "boat" feel): after passing a standard speed bump at 30 km/h, the vertical body acceleration has not decayed to 1/10 of its peak within 1 s, or the body visibly rocks back and forth more than twice before settling. Criterion: damping ratio too low (commonly <0.2) or the high-speed valve opening too small; the handling is to add damping and revise the valve shims for the model's positioning; prevention is to settle the ride-frequency/damping-ratio pairing during the K&C and whole-vehicle road-test stages.
- Brake pedal feel that is "empty up front and grabs at the end": within the first 1/3 of pedal travel the braking force grows by less than half the slope of the linear section, or pedal force has to exceed 300 N to reach the target deceleration. Criterion: the pedal ratio and boost-curve calibration do not match the target, or the brake fluid contains air; the handling is to recalibrate the pedal ratio and boost characteristic and bleed the system; prevention is to make the "pedal force versus deceleration" curve an objective acceptance item.
- Straight-line pull and poor return-to-centre: at 60 km/h on a straight road more than ±5° of continuous correction is needed to hold the lane, or after a low-speed U-turn the residual steering-wheel angle exceeds 10°. Criterion: wheel-alignment deviation, excessive steering-system friction, or an asymmetric assist curve; the handling is to perform a four-wheel alignment and re-measure steering friction; prevention is to list straight-line stability and return-to-centre among the mandatory checks after production and after every OTA.
- Objective and subjective in conflict: the moose-test passing speed is on target, yet evaluators report "no feel" in the centre zone. Criterion: the objective result sits inside the class band while the subjective steering-attribute score falls below the internal threshold; the handling is first to check whether tire specification and assist gradient share the same basis as the benchmark car, rather than continuing to chase limit results.

### 使用场景

**什么时候用**

- When reading reviews and test drives, use it to translate "good to drive" and "premium" back into parameters and bases: for feel ask which curve, for a result ask which protocol

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>"this car is good to drive"</span><span class="mk-tag blue">break it into parameters and basis</span></div><div class="mk-row between"><span class="mk-tag gray">feel maps to which curve</span><span class="mk-tag gray">a result maps to which protocol</span></div></div>
```

- When comparing two cars with "the same spec", use it to explain where the difference comes from: the same hardware, different tuning — parameter trade-offs and rating scales are both sources of difference

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>same spec, different personality</span><span class="mk-tag blue">the gap is tuning and scales</span></div><div class="mk-row between"><span class="mk-tag gray">different parameter trade-offs</span><span class="mk-tag gray">different definitions of "good"</span></div></div>
```

**什么时候不用**

- Do not take a moose-test result for an overall handling score: it measures one condition, an extreme lane change, and results from different outlets or tire specifications cannot be compared directly

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">fast in the moose test = good handling</span><span>one condition ≠ an overall score</span></div><div class="mk-row between"><span class="mk-tag gray">protocol and tires affect the result</span><span class="mk-tag gray">line up the basis before comparing</span></div></div>
```

- Do not expect an OTA to change the mechanical parts: an OTA that "improves the handling" changes the calibration layer, while springs, bushings and geometry are fixed the moment they go on the car

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">an OTA can change mechanical parts</span><span>it only changes the calibration layer</span></div><div class="mk-row between"><span class="mk-tag gray">curves and thresholds can be OTA'd</span><span class="mk-tag gray">springs and hard points cannot</span></div></div>
```

### 容易混淆

- vs **tuning and specification**：a spec sheet answers "what is fitted" while tuning answers "what personality what is fitted has" — the same air suspension plus CDC can be calibrated sporty or comfortable, and the same specification does not mean the same feel.
- vs **subjective evaluation and gut feeling**：subjective evaluation is a systematic method (attribute definitions, rating scales, back-to-back groups), not "going by feel"; it is complementary to objective testing — instruments measure "how much", people judge "how good".
- vs **tuning and domain control**：tuning is how the parameters are settled before the factory, domain control is coordination across components at run time ([[chassis-domain]]); going software turns part of "tuning" into run-time variables, but the mechanical baseline is still set by tuning.
- vs **handling and NVH**：the "feel" of tuning and the "sound" and "touch" of NVH are the two great blocks of subjective evaluation — the muffled "thud" over a speed bump is an NVH matter (belonging to [[vehicle-nvh]]), not a handling matter.

### 选择题

Two models on the same platform have completely identical suspension type and tire specification, yet one drives sporty and the other comfortable. On this entry's framework, what is the most reasonable explanation?

- A. One of them actually has better suspension hardware; the maker just did not put it on the spec sheet
- B. The same hardware with different tuning: different trade-offs in the spring and damper parameters, different assist curves and different calibration of the electronic intervention personality — plus the two companies' different subjective rating scales; "sporty" and "comfortable" are personalities dialled in on purpose
- C. It shows that one brand's tuning skill is poor, since good tuning should cover everything at once

答案: B

解析: The same specification with a different personality is exactly a difference at the tuning layer — the parameter trade-offs (springs/dampers/assist/intervention personality) together with the rating scales decide the finished personality, and "sporty" and "comfortable" are both legitimate tuning goals. A has nothing behind it (when suspension type and tires match, the difference comes mainly from calibration); C treats "covering everything at once" as full marks for tuning — the parameters constrain one another, and the essence of tuning is making a compromise for the model's positioning, so there is no "optimal solution" that covers everything.

### 告诉 AI

Explain "chassis tuning and subjective evaluation" as "translating parameters into feel + two verification lines". Parameter list: spring stiffness and anti-roll bar (the baseline of roll), damper-valve characteristics (residual oscillation and looseness), bushing stiffness (the split of ride isolation and road feel), steering assist and friction curves (weight, self-centering, centre feel), brake pedal ratio (linearity of pedal feel) and ESP intervention timing and strength (the fallback personality); the parameters constrain one another, and tuning = making a compromise for the model's positioning. Two verification lines: objective testing (the K&C rig, steady-state cornering and steering return-to-centre — in China under GB/T 6323-2014, the test method for vehicle handling stability, in force 2014-06-01; the moose test under the internationally common ISO 3888-1 double lane change) and subjective evaluation (evaluators scoring by attribute; each company's system is an internal method that is not published, and the common industry practice is a 10-point scale). The electric-car rewrite: a low centre of mass helps roll, a large sprung mass means large inertia, and blending regeneration with hydraulic pedal feel is new engineering; what can be OTA'd is the calibration layer (curves, thresholds, maps) while mechanical and structural items cannot be. Whenever citing a result, the protocol and conditions must come with it (moose-test results from different outlets cannot be compared directly); do not write investment advice and do not rank companies. Boundaries: hardware belongs to 780 air-suspension / 770 steer-by-wire / 775 brake-by-wire, run-time coordination to 785 chassis-domain, NVH to 795 vehicle-nvh and the basis for mass to 270 vehicle-mass.

### 接下来学什么

- [[vehicle-nvh]] —— next in line: the other half of subjective evaluation — the texture of noise and vibration
- [[chassis-domain]] —— a comparison: where factory tuning ends and run-time coordination begins
- [[vehicle-mass]] —— a look back: how the electric car's mass distribution rewrites the tuning question

### 来源

- National Standards Full-Text Public Service Platform search page: GB/T 6323-2014 "Test method for vehicle handling stability" (current voluntary national standard, adopting the international standard; issued 2013-12-13, in force 2014-06-01)：https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=6323
- Wikipedia, "Elk test" (further reading: the course protocol and historical background of the moose test)：https://en.wikipedia.org/wiki/Elk_test
- Wikipedia, "Vehicle dynamics" (further reading: vehicle dynamics — the academic foundation of handling stability)：https://en.wikipedia.org/wiki/Vehicle_dynamics
