## 136. Nameplate and Ratings

- id: `nameplate-and-ratings`
- 主题: `t1`

### 你可能会说

> A row of numbers on the plate: power, voltage, current, speed, S1, insulation class… which numbers pair with which, and how do they read together?

### 是什么
The nameplate and ratings are the motor's ID card: the rating system binds power, voltage, current, speed, duty, insulation class and ingress protection into one self-consistent rated operating point — reading it correctly is the basis for selection, wiring and protection settings — get it wrong and all three become guesswork.

### 别名
Motor nameplate、Rating plate、Rated data、Nameplate data

### 正文分点
#### Ratings are one operating point, not loose numbers
Rated power, voltage, current and speed are bound together: at rated voltage delivering rated power continuously, the current lands exactly at its rated value and the speed sits near its rated value. The binding relation is P = T·n/9550: a 7.5 kW, 4-pole motor at 1450 r/min has roughly 49.4 N·m of rated torque (calculated value); switch to 2 poles and 2900 r/min and the same 7.5 kW leaves only about 24.7 N·m. So "7.5 kW" without a speed is meaningless — quote power, speed and torque together. On the current side, P = √3·U·I·cosφ·η inverts to: 380 V, 15.4 A, efficiency about 87% and power factor about 0.85 gives just about 7.5 kW (typical values, varying by manufacturer); change any of the three and the other two must be recalculated. Change any one number and the rest must be re-read.

#### What rows a plate actually carries
An industrial motor plate usually lists a dozen-plus rows in a fixed order: manufacturer and type, serial number, rated power, rated voltage, rated current, rated frequency, rated speed, duty, insulation class, degree of protection, cooling method, mounting arrangement, connection, efficiency and power factor, mass, and the standard it is built to. GB/T 755-2025 Rotating Electrical Machines — Rating and Performance defines these ratings and their marking (identical to IEC 60034-1:2022); the manufacturer's catalogue supplies the actual entries. The first step in reading is not the numbers but confirming "is this plate on this motor": match type, serial number and frame size. If those three do not match, the motor has been swapped, the plate has been swapped, or the delivered model is simply wrong.

#### Duty types S1 to S10
GB/T 755-2025 divides duty into S1–S10; the core difference is how load varies with time:
- S1 continuous constant load: rated load applied indefinitely, thermal equilibrium set by the whole machine's heat rejection; a plate with no duty marking is read as S1 by industrial convention.
- S2 short-time: run for a while, then stop to cool; the permitted output is higher than at S1.
- S3 intermittent periodic: run-stop cycles, expressed as a cyclic duration factor (e.g. S3 40%) for the running share.
- S4–S10: S3 patterns with starting, electrical braking or speed changes added (S4 with starting, S5 with electrical braking, S6 continuous periodic, S7 periodic with electrical braking, S8 periodic with speed changes, S9 non-periodic, S10 discrete values).
The common trap is using the "available power" of S2/S3 as if it were S1: short-time or intermittent duty may exceed the rating because the heat has not built up before the stop; run it continuously and the whole heat bill comes due. Conversely, running an S1 motor as S2 wastes its thermal capacity. The criterion is temperature rise: after a duty change the measured rise must still stay inside the GB/T 755-2025 limit for the insulation class; the actual limit values are per the standard text.

#### Each code guards one thing
The letter-number strings on the plate look like noise, but each code covers a single item:
- Insulation class (F, H): per GB/T 11021-2014 Electrical Insulation — Thermal Classification and Designation, class F corresponds to 155 °C and class H to 180 °C thermal endurance. It describes the temperature class the insulation system can withstand long-term — not the permitted temperature rise, and not the case temperature; rise limits are used together with the class (measured by resistance method), with values per GB/T 755-2025.
- Degree of protection IP: per GB/T 4942-2021, the first digit covers solids, the second water. IP55 = dust protected + protected against water jets; IP23 = protected against solid objects over 12.5 mm + protected against spraying water. The higher the IP, the tighter the seal and the worse the heat rejection — at equal power an IP55 machine typically runs hotter than IP23 and needs a larger frame or fan to compensate.
- Cooling method IC: per GB/T 1993-1993, IC411 is the common totally enclosed fan-cooled arrangement (heat shed from the frame surface, air recirculated internally), the familiar TEFC, written in full as IC4A1A1. IC answers "where does the heat go", IP answers "what gets in" — they are usually quoted together.
- Mounting arrangement IM: per GB/T 997-2022, IM B3 is horizontal foot-mounted, IM V1 vertical flange-mounted; the arrangement sets the bearing's axial load and the direction of foot reaction, and the horizontal-versus-vertical trade-off is in [[horizontal-vs-vertical-mounting|Horizontal vs Vertical Mounting]].
- Efficiency class: GB 18613-2020 Minimum Allowable Values of Energy Efficiency and Energy Efficiency Grades for Motors splits motor efficiency into 3 grades, grade 3 being the minimum allowable value; the international IE code per IEC 60034-30-1:2014 runs IE1–IE4. The two systems are not one-to-one: check the correspondence in the standard text rather than treating IE3 as Chinese grade 3.

#### How to split the type line
The type code is not decoration; it encodes the frame interface and the pole count. Per GB/T 4831-2016 Method for Compiling the Product Type of Rotating Electrical Machines, the specification code is built from centre height, frame length (S short / M medium / L long), core length and number of poles; GB/T 4772.1-2025 fixes the frame-size (shaft centre height) to output series. Take the common Y2-132M-4: Y2 is the series, 132 is 132 mm shaft centre height, M is medium frame length, 4 is four poles, matching 7.5 kW at 1450 r/min (typical, varying by manufacturer). Reading the type immediately rules out half the wrong candidates: mismatch the centre height and foot height, shaft extension height and coupling alignment all have to be redone; mismatch the pole count and both speed and torque are wrong.

#### The practical reading order
First voltage, frequency and connection (how to wire): when the plate says 380 V △ / 660 V Y, delta is for a 380 V supply and star for 660 V; wire a 380 V delta motor in star on a 380 V supply and each phase sees only 220 V — undervoltage (connection and star-delta switching belong to [[star-delta-connection|Star-Delta Connection]]). Then power, speed and torque (is it enough); then duty and insulation class (how long it can run); finally IP, IC, IM and efficiency (environment fit and running cost). For the protector setting, take 1.05–1.1 times the rated current on the plate (typical field practice) rather than estimating from power — at equal power, pole count and efficiency can shift rated current by more than 10%. When entering drive parameters, get voltage, current, frequency and pole count all right; one missing entry distorts the motor model in vector control.

#### Common variants (typology)
"Nameplate" means four different parameter systems on four machine families; mixing them up leads to errors:
- Industrial general-purpose induction motor (the default scope of this card): one rated operating point + duty + efficiency grade + IP/IC/IM; the plate is the whole contract.
- Automotive traction motor: peak and continuous power/torque pairs, an efficiency map and a voltage platform; "peak" is meaningless unless its duration is defined.
- Servo motor: continuous torque, peak torque, maximum speed, torque constant and encoder type; rated power is not the main parameter — selection follows the torque-speed envelope.
- Explosion-protected motor: an extra Ex marking plate (Ex code, temperature class) beside the ordinary plate; if ingress protection or temperature class is not met, it cannot go on site. The full Ex code system belongs to the explosion-protection topic; this card only notes that an Ex motor carries two plates.

#### Failure modes and field criteria
Misreading the plate returns to the field as four typical symptoms:
- Wrong connection: a 380 V delta motor wired in star on a 380 V supply sees only 220 V per phase — hard starting under load, current too low, torque short; the reverse mistake (a 380 V delta motor run in delta on 660 V) overvoltages the winding and temperature rise runs away. Criterion: the no-load-to-rated current ratio deviates clearly from normal — no-load current of a three-phase induction motor is typically 20%–50% of rated (typical, varying with pole count and air gap).
- Wrong frequency: a 50 Hz motor on 60 Hz runs about 20% faster with more iron loss and fan noise; a 60 Hz motor on 50 Hz draws more current at equal torque and runs hotter. Criterion: measured speed deviates from the plate speed beyond the normal slip band for that load.
- Wrong duty: an S2/S3 motor run continuously as S1 climbs in temperature rise for hours and trips the thermal protector repeatedly; criterion: rise exceeds the insulation-class limit and does not fall back after cleaning and checking the cooling path.
- Overstated or re-stamped plate: an inflated S1 power or efficiency shows as full-load current above the plate value, rise over limit and measured efficiency below the marked grade. Criterion: measured electrical data or type-test results disagree with the plate — then the plate is not the reference, the measurement is; the test basis in GB/T 1032-2023 Test Methods for Three-Phase Induction Motors exists precisely for this.

#### How to use the standard clauses
Each standard guards one segment; do not cross them: GB/T 755-2025 covers ratings, duty and temperature rise (the definition of every plate rating comes from it); GB/T 4831-2016 covers how the type is compiled; GB/T 4772.1-2025 covers frame sizes and mounting dimensions; GB 18613-2020 covers efficiency grades and minimum values; GB/T 4942-2021, GB/T 1993-1993 and GB/T 997-2022 cover the IP, IC and IM codes respectively; GB/T 11021-2014 covers insulation thermal class. Judging ingress protection by the efficiency standard, or inferring temperature rise from the IP code, is using the wrong clause.

Boundary: this card covers only how to read the rated values, duty and codes on the plate; translating a full specification belongs to [[requirements-and-specs|Requirements and Specifications]], overload capability and the rated point to [[rated-point-and-overload|Rated Point and Overload]], how these ratings are verified in test to t9, and the frame-size and mounting-dimension interface to t6.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Orthographic front view of a motor nameplate: five data rows read model Y2-132M-4, 7.5 kW with 380 V delta and 15.4 A, 1450 r/min with 50 Hz, S1 with class F and IP55 and IE3, IM B3 with IC411; the left bracket groups all five rows into one rated operating point.">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="30" y="24" width="258" height="172" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <line x1="30" y1="72" x2="288" y2="72" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="38" y1="84" x2="38" y2="188" stroke="var(--brand)" stroke-width="2.4"/>
    <line x1="38" y1="84" x2="44" y2="84" stroke="var(--brand)" stroke-width="2.4"/>
    <line x1="38" y1="188" x2="44" y2="188" stroke="var(--brand)" stroke-width="2.4"/>
    <text x="44" y="52" font-size="13" fill="var(--brand)">Model Y2-132M-4</text>
    <text x="48" y="92" font-size="12" fill="var(--text-2)">7.5 kW · 380 V△ · 15.4 A</text>
    <text x="48" y="118" font-size="12" fill="var(--text-2)">1450 r/min · 50 Hz</text>
    <text x="48" y="144" font-size="12" fill="var(--text-2)">S1 · Class F · IP55 · IE3</text>
    <text x="48" y="170" font-size="12" fill="var(--text-2)">IM B3 · IC411</text>
    <text x="86" y="216" font-size="12" fill="var(--text-3)">Front view: five rows, one operating point</text>
  </g>
</svg>
```

### 一句话
Four rated numbers bind into one point; move one, re-read all.

### 使用场景
**什么时候用**
- Accepting a new motor, checking the delivered model against design requirements
- Setting protection current or feeding rated data into a drive
- Confirming duty versus real load before chasing overheating trips

**什么时候不用**
- Deep selection stage — [[requirements-and-specs|Requirements and Specifications]] covers full spec translation
- Efficiency and standards grading only — the t9 efficiency-class card is more focused
- Non-motor equipment (transformers, pumps) — their nameplate rules differ

### 主线位置
当前: 1
标题: Know the machine
说明: Seventh machine card: learn to read a real motor's ID card, connecting part knowledge to the field

1. Read bound —— the four rated numbers are one point, not four piles
2. Know duty —— S1 to S10 sets the time basis of "rated"
3. Scan codes —— IP, IC and IE each guard one aspect
4. Follow the order —— wiring, sufficiency, duration, environment

### 容易混淆
- vs **Design data sheet**：the design sheet carries full-load characteristics (efficiency maps, heating curves); the nameplate gives only the rated point and codes — different scopes.
- vs **Peak figures**：automotive traction motors often quote peak and continuous beside the plate; industrial plates default to S1 wording, and "peak" always needs its own time definition.
- vs **Connection marking △/Y**：it is part of the rated values (paired with voltage), not an independent switch — wrong wiring means under- or over-voltage running.

### 选择题
A motor is rated 7.5 kW at S1, but a load needs 9 kW continuously. Is this machine suitable?
- A. Yes, 20 percent overload is fine
- B. No: the S1 rating is the continuous-run ceiling; 9 kW continuous exceeds it and temperature rise will pass limits
- C. Yes, with an extra fan
- D. Cannot be judged
答案: B
解析: The S1 rated power is the continuous-duty ceiling; running 9 kW continuously means permanent overload heating, sharply shortening insulation life — step up a frame size instead.

### 接下来学什么
- [[rated-point-and-overload]] —— the t8 card on the full rating and overload system
- [[assembly-relationships]] —— back to the structure side for the closing fit network
- [[test-overview]] —— how t9's tests verify these rated values

### 来源
- GB/T 755-2025《旋转电机 定额与性能》Rotating Electrical Machines - Rating and Performance (identical to IEC 60034-1:2022, supersedes GB/T 755-2019): State Administration for Market Regulation and Standardization Administration of China, 2025
- GB/T 2900.25-2008《电工术语 旋转电机》Electrotechnical Terminology - Rotating Electrical Machines: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008
- GB/T 4831-2016《旋转电机产品型号编制方法》Method for Compiling the Product Type of Rotating Electrical Machines: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2016
- GB/T 4772.1-2025《旋转电机 尺寸和输出功率等级 第1部分：机座号 56～400 和凸缘号 55～1080》Rotating Electrical Machines - Dimensions and Output Series - Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080: State Administration for Market Regulation and Standardization Administration of China, 2025
- GB 18613-2020《电动机能效限定值及能效等级》Minimum Allowable Values of Energy Efficiency and Energy Efficiency Grades for Motors: State Administration for Market Regulation and Standardization Administration of China, 2020
- GB/T 11021-2014《电气绝缘 耐热性和表示方法》Electrical Insulation - Thermal Classification and Designation: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2014
- GB/T 4942-2021《旋转电机整体结构的防护等级（IP代码）分级》Degrees of Protection Provided by the Integral Design of Rotating Electrical Machines (IP Code) - Classification: State Administration for Market Regulation and Standardization Administration of China, 2021
- GB/T 1993-1993《旋转电机冷却方法》Cooling Methods for Rotating Electrical Machines: State Bureau of Technical Supervision, 1993
- GB/T 997-2022《旋转电机结构型式、安装型式及接线盒位置的分类（IM代码）》Classification of Types of Construction, Mounting Arrangements and Terminal Box Position (IM Code) for Rotating Electrical Machines: State Administration for Market Regulation and Standardization Administration of China, 2022
- GB/T 1032-2023《三相异步电动机试验方法》Test Methods for Three-Phase Induction Motors: State Administration for Market Regulation and Standardization Administration of China, 2023
- IEC 60034-1:2022 Rotating electrical machines - Part 1: Rating and performance, International Electrotechnical Commission, 2022
- IEC 60034-30-1:2014 Rotating electrical machines - Part 30-1: Efficiency classes of line operated AC motors (IE code), International Electrotechnical Commission, 2014
