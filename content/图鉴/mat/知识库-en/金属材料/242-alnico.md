## 242. Alnico Permanent Magnet

- id: `alnico`
- 主题: `t1`
- 分类: `c27`

### 是什么
Alnico (AlNiCo) is a cast permanent-magnet alloy of the iron-aluminium-nickel-cobalt family, which gains its magnetic hardness from precipitates lined up along the field direction, and industrially it is divided into grades by remanence and coercivity. It is the veteran of the permanent-magnet family: high remanence and the best temperature stability, with the flux from room temperature to the 400°C level almost a flat line, and a short excursion to a higher temperature does not lose the magnetism at once; medium coercivity is its soft spot, and when the magnetic circuit is open or meets a reverse field the operating point slides away easily. Its energy product is only on the order of a tenth of that of NdFeB, so it is not the main magnet of a motor but keeps posts such as instruments, sensors and travelling-wave tubes where temperature stability comes first. The process is mainly casting and oriented casting, and the properties are finally settled by ageing in a magnetic field.

### 别名
Alnico magnet steel, AlNiCo magnet body

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Alnico schematic: three permanent magnets compared by service temperature — an ordinary NdFeB grade fades at the 80 degree level, SmCo holds to the 350 degree level, alnico to the 400 degree level with almost no flux loss; its soft spot is medium coercivity and a fear of reverse fields"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Alnico: the veteran of the heat exam</text><line x1="50" y1="150" x2="370" y2="150" stroke="var(--border)" stroke-width="1.5"/><text x="366" y="150" text-anchor="end" font-size="12" fill="var(--text-3)">Service temp →</text><rect x="70" y="128" width="60" height="22" fill="var(--surface)" stroke="var(--border)"/><text x="100" y="122" text-anchor="middle" font-size="12" fill="var(--text-3)">80°C fade</text><rect x="180" y="54" width="60" height="96" fill="var(--bg-soft)" stroke="var(--border)"/><text x="210" y="48" text-anchor="middle" font-size="12" fill="var(--text-3)">~350°C</text><rect x="290" y="40" width="60" height="110" fill="var(--brand)" stroke="var(--brand)"/><text x="320" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">~400°C</text><text x="100" y="166" text-anchor="middle" font-size="12" fill="var(--text-2)">NdFeB (basic)</text><text x="210" y="166" text-anchor="middle" font-size="12" fill="var(--text-2)">SmCo</text><text x="320" y="166" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Alnico</text><text x="100" y="182" text-anchor="middle" font-size="12" fill="var(--text-3)">Energy king</text><text x="210" y="182" text-anchor="middle" font-size="12" fill="var(--text-3)">High coercivity</text><text x="320" y="182" text-anchor="middle" font-size="12" fill="var(--text-3)">No drift decades</text><rect x="14" y="192" width="372" height="14" rx="4" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">Soft spot: medium coercivity — fears reverse fields</text><text x="200" y="219" text-anchor="middle" font-size="12" fill="var(--text-3)">Instrument pick: scales hold — energy product not its game</text></svg>
```

### 一句话
The house skill of alnico is temperature stability: its remanence temperature coefficient is very small, and at the 400°C level the flux hardly drops — instrument scales do not drift for decades; the price is medium coercivity, a fear of reverse fields, and an energy product far below NdFeB — yet for cases that fear demagnetization this veteran is still named.

### 演示注解
Figure note: three temperature bars compete in one frame — an ordinary NdFeB grade falls away at the 80°C level, while SmCo and alnico hold tall bars to 350–400°C; the three lines of small text under the bars are each family's signature and soft spot.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Fe</b><small>The iron base</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>AlNiCo</b><small>Alnico precipitates — the source of magnetic hardening</small></div>
</div>
```

1. Fe (Iron base)：the main ingredient that provides the saturation flux density
2. AlNiCo (Nano precipitates)：the needle-like strong magnetic phase thrown out on precipitation — single-domain particles in array realize magnetic hardening

### 正文分点
#### The Veteran's House Skill: Temperature Stability
A permanent magnet loses remanence as temperature changes — most magnets drop a few percent per 100°C rise, and an instrument scale then drifts; the remanence temperature coefficient of alnico is the smallest in the permanent-magnet family (on the order of -0.02% per °C, per the grade document), the flux from room temperature to the 400°C level is almost a flat line, and the Curie temperature is high too. This comes from the composition and the precipitate structure of the strong magnetic phase: the iron-cobalt base has a high Curie point and low temperature sensitivity. The price is that stable is not the same as strong: the energy product is only on the order of a tenth of that of NdFeB, so the same flux needs a larger volume; coercivity is medium, so once the magnetic circuit opens or meets a reverse field the operating point slides away, and a keeper is often needed when the part is fitted or removed.

#### The Route of Precipitation Hardening
The hardness of alnico comes from precipitation hardening: at high temperature it is a single-phase solid solution, quenching freezes the high-temperature state, and ageing in a magnetic field then precipitates fine particles of the strong magnetic phase along the field direction, arranged into arrays, whose shape anisotropy lifts the coercivity — crystallizing in a field and ageing in a field is its process signature. Oriented casting further aligns the easy directions of the grains, and remanence rises another grade; an unoriented equiaxed casting is isotropic and a step lower in properties. The proportions of aluminium, nickel and cobalt in the composition, together with the cooling rate, decide the final grade, so two alloys both called alnico can differ widely, and selection must read the specific grade curve rather than the material name alone.

#### The Ecological Niche Squeezed by NdFeB
After NdFeB raised the energy product by an order of magnitude, the territory of alnico shrank to two specialties, temperature stability and high remanence: moving-coil instruments, odometer sensors, the focusing magnetic circuits of travelling-wave tubes and magnetrons, and some high-temperature sensors still name it. Its advantage in these posts is not how strongly it magnetizes but that it does not drift for decades and does not fail after a short over-temperature. Another legacy advantage is castability — it can be cast into fairly complex shapes. Conversely, wherever small volume and high power density are wanted, alnico mostly gives way; a magnetic circuit that will be fitted and removed, or that sits in a strong reverse field, must first be checked for whether it can withstand demagnetization.

### 使用场景
**什么时候用**

- Magnet steel for moving-coil instruments, focusing in travelling-wave tubes and magnetrons, magnetic circuits of high-temperature sensors
- Magnetic circuits that must not drift in temperature — damping and deflecting magnet steel of precision meters, where the service temperature span is wide and calibration is costly
- Cast magnets of unusual shape — complex shape, small batch, and a stable remanence required

**什么时候不用**

- The main magnet of a motor — NdFeB crushes it on volume efficiency
- Strong reverse-field environments — low coercivity, easy demagnetization
- Cases chasing small volume with high flux — the energy-product gap is there, and extra volume cannot buy it back

### 容易混淆
- vs **ndfeb**：an exchange of energy product against temperature stability — NdFeB is strong but fears heat (ordinary grades at the 80°C level), alnico is weak but heat-stable; for high-temperature instruments look to alnico.
- vs **smco**：both are temperature-resistant permanent magnets — SmCo has far higher coercivity and can fight a reverse field, while alnico has high remanence but fears reversal; the two divide the work by temperature and demagnetization resistance.
- vs **ferrite**：a division between remanence and cost — ferrite is cheap and has high coercivity but remanence a step lower; when temperature stability and high remanence are wanted together alnico still wins, and cost-sensitive volume parts look to ferrite.

### 选择题
Moving-coil instruments have used alnico magnet steel for decades — which key property is being sought?
- A. A very small remanence temperature coefficient — the instrument scale does not drift with ambient temperature
- B. The highest energy product
- C. The lowest cost
- D. The lightest

答案: A

解析: The life-and-death point of an instrument is that it does not drift after calibration — the temperature stability of the magnet steel decides the long-term consistency of the reading; the combination of high remanence and a low temperature coefficient in alnico is the answer proven over decades, and the energy product is not its strength.

### 接下来学什么
- [[ndfeb]] —— the new king NdFeB contrast
- [[smco]] —— the temperature-resistant rare-earth magnet contrast

### 来源
- The temperature coefficient of alnico and the mechanism of its precipitation hardening are general practice for the permanent-magnet industry (as of 2026-10)
