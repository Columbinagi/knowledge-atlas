## 1712. Superconducting Material

- id: `superconductor`
- 主题: `t7`

### 是什么
A superconducting material has truly zero resistance below its critical temperature — zero loss in DC power transmission — and at the same time expels all magnetic flux from its interior (the Meissner effect), so it can carry huge currents stably and make strong magnetic fields. It is the field maker behind MRI, fusion devices and maglev. It is not a material usable at room temperature but a set of working states fenced in by cryogenics: exceed the temperature, the field or the current density and the superconducting state is gone, resistance and flux both returning. Practically there are two generations: low-temperature superconductors (NbTi, Nb3Sn, cooled by liquid helium) are process-mature with controllable cost; high-temperature superconductors (YBCO and REBCO tape) can run on liquid nitrogen or conduction cooling, have a higher field ceiling and cost more, and "high temperature" only means high relative to liquid helium.

### 别名
Superconductor, low-temperature NbTi/Nb3Sn, high-temperature YBCO/REBCO

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Superconductor: at the critical temperature Tc the resistance drops steeply to zero while copper only falls to a residual value, and the Meissner effect expels the field lines so a magnet floats; NbTi needs liquid helium and YBCO only liquid nitrogen, and crossing any of the three critical values quenches it"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Superconductor: zero resistance + field exclusion</text><line x1="50" y1="36" x2="50" y2="160" stroke="var(--border)" stroke-width="1.5"/><line x1="50" y1="160" x2="230" y2="160" stroke="var(--border)" stroke-width="1.5"/><text x="36" y="48" text-anchor="middle" font-size="12" fill="var(--text-3)">Resistance</text><text x="222" y="172" text-anchor="middle" font-size="12" fill="var(--text-3)">Temperature</text><line x1="140" y1="160" x2="140" y2="70" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/><text x="140" y="172" text-anchor="middle" font-size="12" fill="var(--text-3)">Tc</text><path d="M60 62 Q140 84 225 96" stroke="var(--text-3)" fill="none" stroke-width="1.5" stroke-dasharray="5 3"/><text x="196" y="72" text-anchor="middle" font-size="12" fill="var(--text-3)">Copper: residual, not zero</text><path d="M60 62 Q104 72 136 82 L146 86 Q150 100 150 158 L225 158" stroke="var(--brand)" fill="none" stroke-width="2"/><text x="192" y="132" text-anchor="middle" font-size="12" fill="var(--brand)">Superconductor: zero</text><rect x="298" y="76" width="46" height="14" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.5"/><text x="321" y="86" text-anchor="middle" font-size="12" fill="var(--orange)">Magnet</text><path d="M300 90 Q268 100 266 116" stroke="var(--orange)" fill="none" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M342 90 Q374 100 376 116" stroke="var(--orange)" fill="none" stroke-width="1.2" stroke-dasharray="4 3"/><rect x="266" y="118" width="110" height="20" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.5"/><text x="321" y="131" text-anchor="middle" font-size="12" fill="var(--brand)">Superconductor</text><text x="360" y="84" text-anchor="start" font-size="12" fill="var(--text-2)">Float</text><text x="321" y="170" text-anchor="middle" font-size="12" fill="var(--text-3)">Meissner: no field</text><text x="200" y="155" text-anchor="middle" font-size="12" fill="var(--text-2)">NbTi 9.2 K helium · YBCO 92 K nitrogen (77 K)</text><text x="200" y="186" text-anchor="middle" font-size="12" fill="var(--text-3)">Crossing any critical value quenches it — protect it</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Field maker: MRI · fusion · maglev</text></svg>
```

### 一句话
Drop below the critical temperature Tc and the resistance does not shrink but truly goes to zero, so a current can be locked in and hold a field forever; the Meissner effect then expels the field lines — zero resistance and diamagnetism make superconductors the field makers behind MRI, fusion and maglev, at the price of never leaving the cryogenic system.

### 演示注解
Figure note: in the left panel the brand-coloured curve drops vertically to the zero axis at Tc while the grey dashed line is copper falling only to a residual value; on the right a magnet floats above the superconductor with the field lines routing around it — one of the two effects fills each half.

### 正文分点
#### Superconductivity Is a "Conditional State"
Three critical values fence in the working area: critical temperature Tc, critical field and critical current density — cross any one and superconductivity disappears. So-called "high-temperature" superconductivity is only high relative to liquid helium (4.2 K): YBCO at 92 K already runs on cheap liquid nitrogen (77 K), and "high temperature" does not mean room temperature. Three types really run in engineering: NbTi (Tc 9.2 K) is easy to process and cost-controlled and is the absolute mainstay of MRI and research magnets; Nb3Sn gives higher field but is more brittle and dearer; REBCO tape pushes the upper critical field to tens of tesla — the darling of high-field fusion routes. Three materials map to three field ranges, so fix the field first when selecting.

#### High-Current Applications Are the Main Front
Zero resistance means a coil can lock its current and run forever: MRI magnet 1.5–3 T stable field, the confining magnets of tokamak fusion devices, maglev trains and superconducting transmission demonstration lines — high magnetic field is almost a synonym for superconductivity. What it saves is not only electricity: at the same field a superconducting magnet is far smaller and lighter than a copper coil, which is what allows compact magnet design. The weak-current side matters just as much: SQUID can measure down to the 10⁻¹⁴ T level (magnetoencephalography), and superconducting qubits are a mainstream route in quantum computing. For the same material, high-current work wants current density while weak-current work wants low noise and coherence, and the two lines use completely different material forms.

#### The Engineering Account
The cryogenic system is a fixed cost: liquid helium is expensive and hard to replenish, the refrigerator has to run year-round, so modern magnets mostly pair with a refrigerator in a closed cycle, and power draw and maintenance both enter the life-cycle account. More dangerous is a quench — one spot locally returns to normal resistance, the entire stored energy turns into Joule heat in an instant, and the magnet can burn out, so quench protection (detection, heater-driven spreading, energy dump) is a mandatory subject for every superconducting magnet. On the material side, the manufacturing cost and length consistency of REBCO tape remain the bottleneck for scale-up; NbTi is cheap but cannot reach high field, and the two routes each hold their ground.

#### Selection and the Frontier
Selection starts from field and bore: below 3 T for routine MRI and research magnets, NbTi has the best value; above 15 T for high-field research and fusion, Nb3Sn and REBCO are mixed; where high field and high-temperature operation are both needed, REBCO tape is almost the only choice. The frontier sits in three places: lowering REBCO tape cost and joint technology (the longer a fusion magnet, the more joint resistance matters), helium-free high-temperature superconducting magnets (conduction cooling by refrigerator), and superconducting power-equipment demonstrations (fault current limiters, motors, transmission). Landing in engineering also depends on coil winding, impregnation and quench protection — a good material is not the same as a good magnet. Room-temperature superconductivity currently has no reproducible material, and claims about it should be treated as not independently reproduced.

### 使用场景
**什么时候用**

- MRI and research strong magnets, fusion confinement magnets, quantum devices, superconducting transmission demonstrations
- Medical and research high fields (MRI, NMR, accelerator and spectrometer magnets)
- High-field experimental and fusion magnets (Nb3Sn, REBCO route)
- SQUID ultra-weak-field measurement and superconducting qubits

**什么时候不用**

- Routine duty without cryogenics — a superconductor always needs cooling
- Small and medium field needs — an electromagnet is cheaper and simpler
- High-current but room-temperature electrical work — copper and aluminium remain the most economical

### 容易混淆
- vs **Good conductors such as copper and silver**：a good conductor has low resistance but not zero; a superconductor has zero plus Meissner diamagnetism — irreplaceable for transmission loss and maglev.
- vs **Permanent magnets**：a permanent magnet stops at about the 1 T level and cannot be tuned; a superconducting magnet reaches 3–20 T+ with a designable field shape — "want a strong field and only superconductors will do".
- vs **Low-temperature and high-temperature superconductors**：the split is not the temperature range but the material system — the low-temperature system (NbTi/Nb3Sn) needs liquid helium, is process-mature and cheap; the high-temperature system (YBCO/REBCO) runs on liquid nitrogen or conduction cooling and has a higher field ceiling, but the tape is expensive and joints are hard — fix field and budget first when selecting.

### 选择题
An MRI uses a NbTi superconducting magnet rather than an electromagnet; the core reason is?
- A. Cheaper
- B. Zero resistance plus locked high current gives a 3 T stable field with no Joule heat
- C. No cooling needed
- D. Field uniformity comes from permanent magnets

答案: B

解析: at 3 T the Joule heat of an electromagnet is a megawatt-scale disaster; once the NbTi coil current is locked the losses are zero and the field is stable long-term — field uniformity and stability are exactly the lifeline of MRI; the cryogenic system is the necessary price.

### 接下来学什么
- [[thermoelectric]] —— another pole of the energy-conversion-efficiency problem
- [[amorphous-alloy]] —— a soft-magnetic material on the same electrical-loss campaign

### 来源
- NbTi Tc 9.2 K, YBCO Tc 92 K and MRI magnets of 1.5–3 T are common figures in the superconducting industry (as of 2026-10)
- Quench protection is a standard engineering subject for superconducting magnets
