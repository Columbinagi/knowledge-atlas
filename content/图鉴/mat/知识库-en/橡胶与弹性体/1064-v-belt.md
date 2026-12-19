## 1064. V-Belt

- id: `v-belt`
- 主题: `t3`
- 分类: `c12`

### 是什么
A V-belt is an endless friction drive belt with a trapezoidal cross-section, mounted on pulleys and transmitting power by the friction of its two flanks against the groove. Its physical basis is the wedge effect: for the same tension force, the two trapezoidal flanks generate a much larger normal pressure in the V-groove than a flat belt, friction rises with it, and a belt of small cross-section can transmit no small power. Structurally it is built in several layers: top cover and bottom cover are the rubber body, the middle is a cord fabric or cord rope skeleton bearing the tension, and an outside rubberized fabric improves wear resistance and crack resistance. It is friction drive "with slip", unable to keep an exact speed ratio, but simple in structure, low in cost and able to cushion and absorb vibration — from engine fans and water pumps to machine tools and fans, it has been the default part of general mechanical drive for over a hundred years. Common forms are the classical V-belt, the narrow V-belt and the joined belt of several belts.

### 别名
Triangular belt, V-belt, v-belt

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="V-belt: trapezoid cross-section friction drive"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">V-belt: the wedge dividend</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Wedge amplifies normal pressure</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Engine and machine drive</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Wedge in groove — century drive belt</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">V-belt: trapezoid cross-section friction drive</text></svg>
```


### 一句话
The geometric dividend of wedging into the groove — a century-old drive belt that transmits large power in a small size.

### 演示注解
Figure note: the wedge angle amplifies the normal pressure.

### 正文分点
#### The positioning of the cord skeleton
The tension of a V-belt is almost entirely borne by the skeleton: the rubber provides the friction surface and the cross-section shape, while it is the cord fabric or cord rope buried in the belt body that really holds the two pulleys. In running, the belt bends repeatedly, is pulled and heats up; the elongation of the skeleton decides whether it grows longer and longer, and its fatigue resistance decides how many bends it takes to break. The common grade mostly uses polyester or nylon cord rope, low in cost and adequate; aramid cord rope has little stretch, high modulus and good fatigue resistance, used in high-end and heavy-load drives at the price of high price and higher sensitivity to pulley alignment. In selection, the cord material often influences life more than the rubber formula — a belt that is loose, long or broken mostly has the skeleton failing first. The skeleton also decides length stability: the length difference among a group of belts must be small, or load is uneven and the shortest one fails first.

#### The geometric dividend of the wedge angle
The 40° wedge angle is the nominal cross-section angle of a V-belt, while the groove angle is taken between 32°–38° depending on pulley diameter — a small pulley takes a smaller groove angle, because the belt cross-section is pressed narrower after bending around it and the actual wedge angle shrinks, so the groove angle compensates and the two flanks can fit evenly. This pair of angles is the balance point between "self-locking without escaping the groove" and "climbing out of the groove smoothly": too small an angle and the belt wedges too dead, making removal and heat build-up a problem; too large and the wedge effect weakens and slipping comes easily. The normal pressure amplified by the wedge is the core of the geometric dividend — the same tension force buys a larger friction drive force. The price is sensitivity to groove surface accuracy and wear: after the groove is worn wide and the belt flank thinned, the belt sits deeper, the fit is broken, and slipping and heat follow.

#### The discipline of tensioning
A V-belt transmits power by friction, so the tension force has a window that is neither wide nor narrow: too loose and the belt slips, heats and wears fast, and power does not get through; too tight and the pulley shaft and bearings take an extra radial force, and bearings, shaft seals and the belt itself all live short. So "moderate tension" is not a polite phrase but the switch of the whole drive's life. When power is insufficient, add belts rather than tensioning harder. Multiple belts in parallel have one more rule: each belt in the group must be of the same specification, same length and same batch; if the length difference is large, load concentrates on the shortest, which breaks first and the rest fail one after another. A belt elongates after running, so a new belt must be re-tensioned once per procedure; the tension pulley must be placed on the slack side, near the large pulley, so that the wrap angle is enough. Daily inspection looks at three things: tension, groove wear, and cracks or oil stains on the belt body.

#### Selection and substitution
Selecting a V-belt starts from three things: transmitted power, speed and center distance. For large power, choose a narrow V-belt or a joined belt — narrow cross-section, high load capacity, more power in the same pulley width; for large center distance, need of cushioning and vibration absorption, and no exact speed ratio, a V-belt is easier than gear or chain drive. For exact synchronization, change to a synchronous belt — tooth engagement has no slip, but overload has no "slip" insurance, so shock goes straight into the mechanism; for high-speed light load, a flat belt may be used, thin and light to reduce centrifugal loss; for low-speed heavy load in dirty environments, chain drive is tougher. The V-belt's own weakness is slip and aging: oil, dust and high temperature all shorten life. When substituting, do not look only at the cross-section size — groove type, number of belts and tensioning space must be checked together, or the new belt will not run either.

### 使用场景
**什么时候用**
- Engine accessory drive (fan / alternator)
- Power transmission of machine tools and agricultural machinery
- Variable-speed drive of general machinery
- Fan and pump drive with large center distance and need of cushioning
- Low-speed heavy-load drive in general dusty environments (with guard)

**什么时候不用**
- Drives requiring exact synchronization — a synchronous belt has no slip
- High temperature and heavy oil contamination — rubber ages fast, chain or gear is steadier
- Mechanisms with limited space and high transmission accuracy — a synchronous belt or gear fits better

### 容易混淆
- vs **cord-fabric**：cord fabric is the skeleton reinforcement material (supplied for tire belt selection); a V-belt is a drive product containing the skeleton (wedge friction power transmission) — "skeleton material" versus "drive part".
- vs **conveyor-belt**：a conveyor belt carries material flat (no torque transmitted), a V-belt transmits torque by wedge friction — "transport" versus "drive".
- vs **synchronous-belt**：both are belt drives — a V-belt relies on wedge friction, has slip but can slip and shed load on overload; a synchronous belt relies on tooth engagement, exact in speed ratio but without cushion on overload. One goes for cheapness and flexibility, the other for precision and compactness.

### 选择题
What is the "wedge" dividend of a V-belt?
- A. A V-belt relies on wedge friction — the wedge angle amplifies the normal pressure to transmit large torque
- B. A V-belt transmits by tooth engagement
- C. A V-belt is a flat belt
- D. A V-belt cannot slip

答案: A

解析: The trapezoidal cross-section wedges into the pulley groove — the normal pressure is amplified several-fold by the wedge angle (wedge effect), the same tension force transmits more torque, so the size shrinks.

### 接下来学什么
- [[cord-fabric]] —— conveyor belt comparison
- [[conveyor-belt]] —— cord fabric comparison

### 来源
- General industry convention (as of 2026-11)
