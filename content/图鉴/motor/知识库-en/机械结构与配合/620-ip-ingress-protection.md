## 620. IP Ingress Protection

- id: `ip-ingress-protection`
- 主题: `t6`

### 你可能会说

> IP54, IP55, IP67 — what do the two digits each mean? And is a bigger number always better?

### 是什么
The IP code encodes protection in two digits: the first blocks solids (0–6), the second blocks water (0–9) — each digit is a certificate for passing a defined test, not a performance ranking, and stepping up has a price. It exists because the environment is not chosen by the designer: the same machine may sit in a dry switch room or in a food plant washed down with hot high-pressure water every shift. Writing "what this enclosure keeps out" as two digits on the nameplate gives selection, acceptance and maintenance a common language, instead of vague words like "waterproof" or "dustproof".

### 别名
Ingress protection、IP code、Dust/water protection、Enclosure protection

### 正文分点
#### Reading the two digits
"IP" is followed by two independent certificates, not a combined score. Digit one covers solids: 1 blocks objects over 50 mm, 2 over 12.5 mm, 3 over 2.5 mm, 4 over 1.0 mm; 5 is dust-protected — limited dust may enter but must not affect operation; 6 is dust-tight — no dust inside after the test. Digit two covers water: 1 vertical dripping, 2 dripping with the enclosure tilted 15°, 3 spraying, 4 splashing, 5 jetting, 6 powerful jetting, 7 temporary immersion, 8 continuous immersion, 9K high-pressure high-temperature jetting. The letter X means that digit is not claimed, so IPX7 proves immersion only and says nothing about dust — using it as a "waterproof motor" in a dusty plant is a misreading.

Keep the standards apart: for the machine as a whole, grading, marking and selection requirements come from GB/T 4942-2021 Degrees of Protection Provided by the Integral Design of Rotating Electrical Machines (IP Code) — Classification (identical to IEC 60034-5:2020); the test methods — how much dust digit 5 allows, what nozzle digit 6 uses and for how long — come from GB/T 4208-2017 Degrees of Protection Provided by Enclosures (IP Code) (corresponding to IEC 60529). Selection reads the machine standard; testing reads the method standard; neither replaces the other.

#### How much the neighbouring grades differ
On the solid side, 5 versus 6 is "may dust enter at all", not "how much". On the water side, the difference is written directly into the test conditions: grade 5 uses a φ6.3 mm nozzle, 12.5 L/min, 3 m distance, for 3 min; grade 6 uses a φ12.5 mm nozzle, 100 L/min, the same 3 m and 3 min — eight times the flow, so "IP55 can be washed" and "IP56 can be washed" are not the same sentence. Grade 7 is temporary immersion: 1 m deep, 30 min; grade 8 is continuous immersion with depth and time by agreement between maker and user (commonly 1.5 m/24 h, typical value varying with maker), so IP68 cannot be ranked by its digits alone — ask "how deep, how long". 9K is the hot high-pressure jet: 80 °C, 8–10 MPa, 14–16 L/min, 0.1–0.15 m distance, 30 s, common in food and cleaning equipment.

#### Common motor tiers against environments
Industrial general-purpose frames are mostly IP55 (dust-tight plus jetting); dusty indoor sites without water can use IP54; periodic washdown calls for IP56 or IP65/66; hot high-pressure washdown in food and beverage plants needs IP69K; submersible pumps and immersed equipment use IP68; automotive traction machines are commonly IP67 (temporary immersion — wading, subject to the vehicle agreement); the old open drip-proof IP23 now survives only in dry rooms. The key is not "higher is better" but "in what form the water arrives" — dripping, splashing, jetting and immersion are entirely different tests, and the wrong tier means no protection at all.

#### Three prices for one step up
The first price is cooling: fewer openings mean a fully enclosed machine sheds heat only through the frame. Seal off an originally open air path and, at the same losses, temperature rise climbs visibly, so selection needs margin or a different cooling method (see [[ic-cooling-codes|IC Cooling Codes]]). The second price is seals and machining: end-shield spigots, terminal-box covers and the shaft extension all need O-rings or gaskets. O-rings follow GB/T 3452.1-2005 Fluid Power Systems — O-Rings — Part 1: Inside Diameters, Cross-Sections, Tolerances and Designation Code, and the assembled cross-section compression is usually 20%–30%; 0.1 mm less squeeze can start a leak. Sealing faces need roughness around Ra 1.6 μm and flatness of the order of 0.05 mm, with end-shield spigot fits commonly H8/f7. The third price is maintenance: IP is an as-built claim, seals age, and after a few years real protection is below the nameplate value.

#### Assembly sequence and shop practice
Clean sealing faces to no oil and no old sealant; smear O-rings with a thin silicone grease and seat them in the groove without stretching or twisting; align the end-shield spigot and tighten diagonally in 2–3 stages to the maker's torque (torque by frame size, not by feel); use terminal-box gaskets once only and match the cable gland to the cable OD (an M20 gland takes roughly 6–12 mm cable, typical value varying with maker), then pull the cable to confirm it does not slide; put the drain hole at the lowest point, never facing up; finish with an air-tightness check or sampled IP test. The commonest field mistake is greasing the gasket — grease dries, collects dust, and the joint leaks worse.

#### Failure modes and site criteria
Water after washdown: let the machine stand 24 h, then measure insulation with a 500 V megohmmeter; a 1-minute reading below 1 MΩ means moisture, below 0.5 MΩ must be dried and re-tested; open the terminal box and find standing water or rust to confirm the path. Mismatched gland: water creeps between cable sheath and gland, so insulation drops only in humid weather and a water mark appears at the cable root. Aged seals: O-ring compression set above 25% (measured per GB/T 7759.1-2015 Rubber, Vulcanized or Thermoplastic — Determination of Compression Set — Part 1: At Ambient or Elevated Temperatures), the section stays flat when removed and white scale shows at the joint. Bearing water shows indirectly: grease turns milky, rust spots appear, bearing temperature rises and noise grows. Fully enclosed machines also breathe: as they cool after shutdown the internal negative pressure draws moisture in, so long-idle machines need space heaters, otherwise insulation resistance falls month by month.

Boundary: this card decodes only the IP code, tier selection and failure criteria; seal structures, materials and shaft seals belong to [[motor-sealing]], cooling-method codes to [[ic-cooling-codes]], and corrosion selection follows separate standards (no card in this topic).

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow chart for reading an IP code: start from the environment, then check digit one for solids and digit two for water, land on a common tier, and finally weigh the cooling and sealing price">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="24" y="40" width="104" height="44" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.8"/>
    <text x="76" y="60" text-anchor="middle" fill="var(--text-2)">Environment</text>
    <text x="76" y="76" text-anchor="middle" font-size="12" fill="var(--text-3)">dust · water</text>

    <line x1="130" y1="62" x2="146" y2="62" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M152 62 l-8 -4 v8 z" fill="var(--gray-4)"/>

    <rect x="152" y="40" width="104" height="44" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.8"/>
    <text x="204" y="60" text-anchor="middle" fill="var(--text-2)">Digit 1</text>
    <text x="204" y="76" text-anchor="middle" font-size="12" fill="var(--text-3)">0–6 solids</text>

    <line x1="258" y1="62" x2="274" y2="62" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M280 62 l-8 -4 v8 z" fill="var(--gray-4)"/>

    <rect x="280" y="40" width="104" height="44" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.8"/>
    <text x="332" y="60" text-anchor="middle" fill="var(--text-2)">Digit 2</text>
    <text x="332" y="76" text-anchor="middle" font-size="12" fill="var(--text-3)">0–9 water</text>

    <line x1="332" y1="86" x2="332" y2="102" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M332 108 l-4 -8 h8 z" fill="var(--gray-4)"/>

    <rect x="60" y="110" width="300" height="40" rx="3" fill="var(--surface)" stroke="var(--brand)" stroke-width="2"/>
    <text x="210" y="128" text-anchor="middle" font-size="12" fill="var(--text)">IP55 industrial · IP56 washdown</text>
    <text x="210" y="144" text-anchor="middle" font-size="12" fill="var(--text-3)">IP67 wading · digits combine</text>

    <line x1="210" y1="152" x2="210" y2="166" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M210 172 l-4 -8 h8 z" fill="var(--gray-4)"/>

    <rect x="90" y="174" width="240" height="30" rx="3" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.8"/>
    <text x="210" y="193" text-anchor="middle" font-size="12" fill="var(--text-2)">Step up: less cooling, more seals</text>

    <text x="200" y="220" text-anchor="middle" font-size="12" fill="var(--text-2)">Flow (reading): environment → digits → tier and price</text>
  </g>
</svg>
```

### 一句话
Two digits, two certificates: one for dust, one for water.

### 使用场景
**什么时候用**
- Choosing protection tiers against the site (dust, rain, immersion)
- Verifying protection claims on nameplates and specs
- Discussing feasibility of fully enclosed cooling

**什么时候不用**
- Seal structures — the sealing card
- Cooling method choice — the IC codes card
- Corrosion selection — separate corrosion standards

### 主线位置
当前: 3
标题: 拆解部件
说明: The enclosure's language: two digits, defined tests, environment matching

1. Learn to read —— digit one solids, digit two water
2. Memorize the tiers —— industrial 54, automotive 67
3. Know the price —— higher tiers, tighter cooling
4. Know the boundary —— an as-built claim that aging lowers

### 容易混淆
- vs **Seal structures**：IP is the enclosure's target; seals are the means — goal versus means.
- vs **IC cooling codes**：IC describes how heat leaves; IP describes what stays out — they negotiate over openings.
- vs **IPX7 vs a waterproof motor**：IPX7 passes temporary immersion only, not permanent underwater running — read the test conditions.

### 选择题
A workshop performs periodic high-pressure water washdown. The minimum protection tier for its motors?
- A. IP44
- B. IP54
- C. IP55/IP56 (jetting and above)
- D. IP20
答案: C
解析: High-pressure washdown corresponds to jetting (5) and above, usually paired with dust protection (5/6); IP44 only survives splashing.

### 接下来学什么
- [[motor-sealing]] —— which seals deliver the protection
- [[ic-cooling-codes]] —— cooling strategies under high IP

### 来源
- GB/T 4942-2021 Degrees of Protection Provided by the Integral Design of Rotating Electrical Machines (IP Code) — Classification, Standardization Administration of China, 2021 (identical to IEC 60034-5:2020)
- IEC 60034-5:2020 Rotating Electrical Machines — Part 5: Degrees of Protection Provided by the Integral Design of Rotating Electrical Machines (IP Code) — Classification, International Electrotechnical Commission, 2020
- GB/T 4208-2017 Degrees of Protection Provided by Enclosures (IP Code), Standardization Administration of China, 2017
- IEC 60529:1989+AMD1:1999+AMD2:2013 Degrees of Protection Provided by Enclosures (IP Code), International Electrotechnical Commission, 2013
- GB/T 3452.1-2005 Fluid Power Systems — O-Rings — Part 1: Inside Diameters, Cross-sections, Tolerances and Designation Code, Standardization Administration of China, 2005
- GB/T 7759.1-2015 Rubber, Vulcanized or Thermoplastic — Determination of Compression Set — Part 1: At Ambient or Elevated Temperatures, Standardization Administration of China, 2015
- GB/T 755-2019 Rotating Electrical Machines — Rating and Performance, Standardization Administration of China, 2019
