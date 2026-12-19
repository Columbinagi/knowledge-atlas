## 244. SmCo Samarium Cobalt Magnet

- id: `smco`
- 主题: `t1`
- 分类: `c27`

### 是什么
SmCo (samarium cobalt) is a rare-earth permanent magnet of samarium and cobalt, in two generations, SmCo5 (1:5 type) and Sm2Co17 (2:17 type), each divided into grades by energy product and temperature resistance within the same system, and often called a military-grade magnet. Its position is clear: a temperature-resistant and demagnetization-resistant performer that still works steadily at the 350°C level — its coercivity temperature coefficient is small, a hot magnetic circuit need not be designed with a large discount, and unlike NdFeB it does not have to rely on a coating against rust. The price is cost and brittleness: samarium and cobalt are both strategic elements, and the price is far above NdFeB; the grain boundaries are weak, so edges chip easily in machining and assembly. It appears mainly in aerospace sensors and motors, high-temperature magnetic pumps and magnetic couplings, and travelling-wave tube focusing — posts where temperature and reliability come first — not in consumer electronics.

### 别名
SmCo magnet body, SmCo permanent magnet

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="SmCo schematic: on the demagnetization curve SmCo falls in a straight line to the 350 degree level with no knee, while NdFeB shows a knee at high temperature and drops sharply; the cobalt base has a high Curie temperature and resists heat, and the system is corrosion-resistant enough to serve bare"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">SmCo: no knee on the demag curve</text><line x1="50" y1="140" x2="360" y2="140" stroke="var(--border)" stroke-width="1.5"/><line x1="50" y1="140" x2="50" y2="40" stroke="var(--border)" stroke-width="1.5"/><text x="356" y="154" text-anchor="end" font-size="12" fill="var(--text-3)">Reverse field →</text><text x="44" y="36" text-anchor="middle" font-size="12" fill="var(--text-3)">Flux density</text><line x1="60" y1="56" x2="330" y2="118" stroke="var(--brand)" stroke-width="2"/><text x="336" y="114" font-size="13" font-weight="700" fill="var(--brand)">SmCo</text><path d="M 60 48 L 190 72 L 206 96 L 232 132" fill="none" stroke="var(--orange)" stroke-width="1.5"/><circle cx="206" cy="96" r="4" fill="none" stroke="var(--orange)" stroke-width="1.5"/><text x="214" y="88" font-size="12" fill="var(--orange)">NdFeB: knee, then dive</text><text x="230" y="132" text-anchor="middle" font-size="12" fill="var(--text-3)">Still no knee at 350°C</text><rect x="14" y="162" width="372" height="26" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="179" text-anchor="middle" font-size="12" fill="var(--text-2)">High Curie cobalt base — coercivity holds, hot circuits keep margin</text><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--brand)">Aero sensors, hot magnetic pumps — bare service, no plating</text><text x="200" y="220" text-anchor="middle" font-size="12" fill="var(--text-3)">Costly and brittle — impact assembly needs cushioning blocks</text></svg>
```

### 一句话
The military bearing of SmCo is written on the demagnetization curve: the cobalt base with its high Curie temperature keeps it straight and predictable at 350°C with no knee, while NdFeB knees and dives at high temperature; add that the cobalt system is naturally corrosion-resistant and can serve bare without a coating — the premium paid in high-temperature and high-reliability posts buys exactly that certainty.

### 演示注解
Figure note: in the coordinates the bright line runs smooth all the way (no knee), while the orange line bends midway and circles the knee — demagnetization turns from predictable into an avalanche; the long bar below gives the sources of the cobalt base's heat and corrosion resistance.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Sm</b><small>Samarium — a rare-earth element</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>Co</b><small>Cobalt — transition metal, 1:5 or 2:17 ratio</small></div>
</div>
```

1. Sm (Samarium)：the rare-earth main ingredient — forms strong magnetocrystalline anisotropy
2. Co (Cobalt)：high Curie temperature — the source of temperature resistance; two generations, 1:5 and 2:17

### 正文分点
#### King of High-Temperature Magnetic Properties
A permanent magnet fears heat because coercivity falls with temperature, and once the operating point slides below the knee of the demagnetization curve it never comes back. The coercivity temperature coefficient of SmCo is small, and its magnetic properties hold well at the 300–350°C level, so the margin left at the operating point can be smaller; an ordinary NdFeB grade, by contrast, fades noticeably at the 80°C level, and the gap is generational. This comes from the high anisotropy field and the higher Curie temperature of the cobalt-base compound itself. But heat resistance has a ceiling: beyond the temperature a grade allows it demagnetizes too, and long service at high temperature has to reckon with oxidation and structural change. What to check when selecting is the demagnetization curve of the grade at the target temperature, not just a single temperature number.

#### Corrosion Resistance: An Unexpected Advantage
The other card of SmCo is corrosion resistance. The iron base of NdFeB rusts easily in damp environments and must be nickel-plated, zinc-plated or coated; the cobalt base of SmCo is itself corrosion-resistant and can serve bare without plating, and without the plating there are no blisters or peeling to worry about, and one cost and one process step disappear. For magnetic circuits that sit long in hot-humid, salt-fog or vacuum environments this is practical. Of course corrosion-resistant does not mean leave it anywhere: strong acids and alkalis and some cleaning agents still attack it, the surface condition and the cleaning process must be checked against the drawing notes, and it must not be used like stainless steel.

#### Two Bills: Cost and Brittleness
Cost and brittleness are two bills SmCo cannot walk away from. Samarium and cobalt are both strategic elements, the raw material price is high and volatile, and for the same energy product a SmCo magnet costs far more than NdFeB, so the first question at selection is whether the temperature really needs it. Brittleness is a structural matter: sintered SmCo has weak grain boundaries and chips at edges and corners during cutting, grinding and assembly, so the design should avoid sharp corners and thin walls, impact assembly needs cushioning, fitting blocks or a protective sleeve, and fastening should use adhesive bonding and clamping plates rather than hard hammering. Its brittleness also means it cannot be shaped by plastic deformation — the blank is basically formed by powder sintering, and complex shapes need generous machining allowance.

### 使用场景
**什么时候用**

- Aerospace sensors and motors, high-temperature magnetic pumps and magnetic couplings, travelling-wave tube focusing
- Magnetic circuits that face both heat and demagnetization — sensing and actuating parts in engine bays and near hot ends
- Corrosive environments such as hot-humid, salt fog and vacuum — magnets that do not want to depend on a coating

**什么时候不用**

- Consumer electronics and ordinary motors — NdFeB crushes it on cost performance
- Impact assembly without protection — chipping risk
- Volume parts extremely sensitive to cost — raw material price swings pass straight through to the unit price

### 容易混淆
- vs **ndfeb**：a ladder of temperature and price — NdFeB has the highest energy product but fears heat and corrosion, SmCo is stable but costs a tier more; for consumer goods look to NdFeB, for military high temperature look to SmCo.
- vs **alnico**：both are heat-resistant veterans — SmCo has coercivity a grade higher (it fights reverse fields), alnico has high remanence but fears reversal; the magnetic circuit is designed by asking who will demagnetize.
- vs **ferrite**：a trade of temperature against energy product — ferrite is cheap and heat-resistant enough, but its energy product is an order of magnitude lower; SmCo is called for only when a small, hot magnetic circuit is wanted, and when volume does not matter ferrite is the better deal.

### 选择题
A high-temperature motor magnet is chosen between SmCo and a heat-resistant NdFeB grade — what is the core advantage of SmCo?
- A. It is cheaper
- B. Magnetic properties hold above 300°C and it resists demagnetization — the circuit margin under hot duty is genuinely reliable
- C. Higher energy product
- D. Lighter

答案: B

解析: The heat-resistant grades of NdFeB rely on heavy rare earths to compensate the temperature coefficient — coercivity still fades markedly at high temperature; the cobalt base of SmCo has a high Curie temperature and resists by nature, and the certainty of long hot service is what its premium buys.

### 接下来学什么
- [[ndfeb]] —— the energy-product king contrast
- [[alnico]] —— the veteran contrast

### 来源
- The two generations of SmCo and their temperature-resistance level are general practice for the permanent-magnet industry (as of 2026-10)
