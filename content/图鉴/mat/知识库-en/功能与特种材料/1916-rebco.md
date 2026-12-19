## 1916. REBCO HTS Tape

- id: `rebco`
- 主题: `t7`

### 是什么
REBCO HTS tape is a second-generation high-temperature superconductor: a rare-earth barium copper oxide (REBa₂Cu₃O₇₋ₓ) superconducting layer coated onto a flexible metal substrate tape — “a superconducting thin film in the liquid nitrogen temperature range”: it superconducts at 77 K, a generation lower in temperature than NbTi. What separates it from first-generation bismuth-based tape is texture: the metal substrate is first made biaxially textured, and a micrometer-scale superconducting film is then grown epitaxially on it, which the industry calls a coated conductor, or 2G; the first generation packed superconducting powder into a silver tube and drew and rolled it, a completely different route. It ships as thin tape a few millimeters to ten-plus millimeters wide, coiled in lengths from hundreds of meters to the kilometer scale, and can be cut and spliced to suit a coil — far more flexible than brittle bulk material for large-bore magnets. Engineering recognizes only three critical values: a Tc of about 90 K, the critical field, and the critical current density — the latter two vary with temperature, field direction, and tape process, and they are the real basis for selection and quotation.

### 别名
REBCO tape, 2G HTS, coated conductor

### 图解

```html

<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="REBCO HTS tape diagram: REBa2Cu3O coated conductor superconducting in liquid nitrogen"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">REBCO tape: a superconducting thin film</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">REBa₂Cu₃O₇₋ₓ coated conductor · Tc 90 K</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Superconducts at 77 K — a generation above NbTi</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">High-field magnets, superconducting cables</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry common position (as of 2026-10)</text></svg>

```

### 一句话
Superconducts at 77 K — a generation lower in temperature than NbTi.

### 演示注解
Figure note: REBa₂Cu₃O₇₋ₓ coated conductor · Tc 90 K.

### 正文分点
#### The physics of the 90 K critical temperature
REBCO is a copper oxide with a layered perovskite structure: the supercurrent flows mainly within the Cu-O planes, and current carrying along the c axis is far weaker — this layered character is the common source of both the anisotropy and the need for texture discussed below. Its critical temperature Tc is around 90 K, above the 77 K of liquid nitrogen, so it can operate while immersed in liquid nitrogen; conventional low-temperature superconductors such as NbTi have a Tc of only about 9.2 K and must use liquid helium. The biggest benefit of a high Tc is cooling cost: liquid nitrogen is cheap and readily available, and the refrigeration system is one complexity tier simpler. But Tc is only one of the three critical values; the other two are the critical field and the critical current density — in the liquid nitrogen range those two are what limit the critical current Ic, and a high Tc does not mean “as easy to use as copper wire”. The pairing mechanism is unconventional superconductivity; engineering does not need to wrestle with the physics, and memorizing the three critical values is enough.

#### The process route for biaxially textured substrate tape
The REBCO superconducting layer is only micrometer-scale thick and too brittle to be a material on its own, so it must grow on a metal substrate. The tape is a five-layer sandwich: substrate (Hastelloy/SS and similar), buffer layer, REBCO layer, silver protective layer, and copper stabilizer layer. The substrate provides strength; the buffer transmits the substrate orientation to the superconducting layer and blocks element diffusion; the silver layer protects the superconducting surface and carries current out; the copper layer serves as stabilizer and soldering layer, shunting current when the tape loses stability. The hard part is biaxial texture: supercurrent must cross grain boundaries, and if grains are misoriented by a few degrees the boundary becomes a “weak link” that blocks current, so the superconducting layer must be laid out as neatly as floor tiles. Two routes: IBAD (ion beam assisted deposition) grows a textured buffer on a non-textured substrate; RABiTS (rolling assisted biaxially textured substrate) gives nickel alloy tape its own texture through rolling and annealing. The whole line deposits roll-to-roll continuously, and length uniformity is the main cost driver.

#### Anisotropy and field applications
Anisotropy is REBCO's inherent weak point: supercurrent flows most freely in the Cu-O planes, so when the field direction changes, Ic changes with it — Ic is highest when the field is parallel to the tape surface (the ab plane) and drops noticeably when the field is perpendicular (parallel to the c axis), which is the problem that field angle management must solve. The effect on magnet design is direct: when winding a coil, keep the tape surface as parallel as possible to the main field so the current capacity of every turn is fully used; in oblique field regions, discount by the measured anisotropy curve rather than brute-forcing with self-field data. By industry convention, commercial tape at 77 K in self field carries an Ic of a few hundred amperes per centimeter of width, decaying along the anisotropy curve under strong field; the vendor's Ic-B-θ data governs. This is also why REBCO magnet design is fussier than NbTi: you cannot memorize a single Ic number, you have to hold a whole surface that varies with field angle.

#### Tape selection and winding
Four things to check first: the Ic grade (amperes per centimeter of width at 77 K, self field), the width (a few millimeters to ten-plus millimeters; narrow tape suits small coils, wide tape suits high-current busbars), the substrate and copper configuration (a thicker copper layer raises the stability margin but adds weight and AC loss), and the length and joint scheme. REBCO tape is a “length commodity”: the joint resistance in the middle of a long tape directly determines whether the magnet can hold current stably for long periods, so joints must use a low-resistance soldering process and be measured segment by segment. Winding is most afraid of bending — a cracked superconducting layer is scrap; the minimum bend radius is set per model, and both tooling and tension must be controlled. Storage should be moisture-proof and oxidation-proof; the Ic scan along the length ships with each batch, so ask for that data before discussing price.

### 使用场景
**什么时候用**

- High-field magnets (>20 T NMR/fusion)
- Superconducting power transmission demonstration lines
- Superconducting fault current limiters
- High-field coils for fusion and accelerators (pushing field strength above 20 T in the cryogenic region)
- Superconducting power equipment prototypes: superconducting motors and maglev windings

**什么时候不用**

- REBCO thin-film biaxially textured substrate (IBAD/RABiTS) processes are complex
- Critical current density is sensitive to field angle (anisotropy)
- Budget-sensitive conventional electromagnets that only need a few tesla — the cryogenic system cost cannot be amortized
- High-frequency windings sensitive to AC loss — tape loss and joint heating must be accounted for separately

### 容易混淆
- vs **superconductor**：conventional superconducting NbTi “4 K liquid helium”, REBCO “77 K liquid nitrogen” — the temperature divide between “liquid helium” and “liquid nitrogen”.
- vs **ndfeb**：NdFeB “permanent magnets (never lose power but limited field)”, REBCO “superconducting magnets (energize to produce an extremely strong field)” — how permanent and electromagnetic magnets generate field.
- vs **bi-2223**：first-generation HTS tape used the bismuth-based silver-sheathed powder-in-tube method; its Tc is higher, but its irreversible field and in-field current capacity at liquid nitrogen temperature fall short of REBCO, and it uses much more silver; REBCO takes the coated conductor route with better 77 K high-field performance — the divide between “first generation” and “second generation” is the texture process.

### 选择题
Why can REBCO superconduct at 77 K when NbTi needs 4 K?
- A. REBCO superconducts at room temperature
- B. REBCO inherently carries more current
- C. NbTi loses its magnetism at 77 K
- D. REBCO's critical temperature of about 90 K is above liquid nitrogen's 77 K; NbTi needs liquid helium at 4 K — liquid nitrogen is a hundred times cheaper

答案: D

解析: REBCO's Tc (critical temperature) is about 90 K — above liquid nitrogen's 77 K; NbTi's Tc is 9.2 K — it needs liquid helium at 4 K; “liquid nitrogen (77 K) is 100 times cheaper than liquid helium (4 K)” — the economics of high-temperature superconductivity.

### 接下来学什么
- [[superconductor]] —— superconductor family comparison
- [[ndfeb]] —— permanent magnet comparison

### 来源
- Industry common position (as of 2026-10)