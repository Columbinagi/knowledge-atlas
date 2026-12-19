## 1546. PC Strand Prestressed Steel Strand

- id: `pc-strand`
- 主题: `t6`
- 分类: `c29`

### 是什么
PC strand is a prestressing tendon twisted from several high-strength steel wires; the commonest construction is 7 wires — 6 edge wires wound helically around 1 center wire. It carries no force by bonding with concrete: it is first tensioned to the design stress with a jack, then locked at both ends of the member with anchorages, storing the tension in the concrete as compressive prestress. Its strength grades run 1570–1960 MPa, four to five times ordinary hot-rolled rebar, so at the same force the section is smaller and the dead weight lighter, which is what makes long-span and heavy-load structures possible. The usual form is bright strand delivered in coils; galvanized and epoxy-coated versions exist too; by relaxation it is classed as normal-relaxation or low-relaxation, and low-relaxation is the mainstream in engineering today.

### 别名
Steel strand, prestressing tendon

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="PC strand schematic: seven wires twisted, 1570-1960 MPa, four to five times ordinary rebar; tensioned and anchored at the beam bottom to prestore compressive stress; load first cancels the precompression before cracking counts; pre-tension and post-tension are two routes"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">PC strand: prestoring compression in concrete</text><circle cx="80" cy="80" r="9" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="100" cy="80" r="9" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="60" cy="80" r="9" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="90" cy="97" r="9" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="70" cy="97" r="9" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="90" cy="63" r="9" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="70" cy="63" r="9" fill="var(--bg-soft)" stroke="var(--border)"/><text x="80" y="126" text-anchor="middle" font-size="12" fill="var(--text-2)">7 wires 1570–1960 MPa</text><text x="80" y="142" text-anchor="middle" font-size="12" fill="var(--text-3)">4–5x plain rebar</text><rect x="170" y="64" width="200" height="34" fill="var(--surface)" stroke="var(--border)"/><line x1="270" y1="36" x2="270" y2="56" stroke="var(--border)" stroke-width="1.5"/><path d="M270 64 l-4 -8 h8 z" fill="var(--border)"/><text x="286" y="46" font-size="12" fill="var(--text-3)">Load</text><path d="M180 104 Q 270 128 360 104" fill="none" stroke="var(--brand)" stroke-width="2"/><text x="270" y="146" text-anchor="middle" font-size="12" fill="var(--text-2)">Tension + anchor → prestress</text><text x="200" y="166" text-anchor="middle" font-size="12" fill="var(--text-2)">Load cancels prestress first — spare compression</text><text x="200" y="180" text-anchor="middle" font-size="12" fill="var(--text-3)">Pre-tension: precast · post-tension: cast-in-place</text><rect x="14" y="194" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="208" text-anchor="middle" font-size="12" fill="var(--on-brand)">Long-span secret — tension only, never welded</text></svg>
```

### 一句话
Several high-strength wires twisted into a 7-wire strand (4–5 times HRB400 in strength); once tensioned and anchored, the pull is turned into compressive prestress in the concrete — load first cancels that prestress before cracking counts, and long spans become possible.

### 演示注解
Figure note: the circles at left, 6 outside and 1 inside, are the strand section; the arc under the beam at right is the tendon after tensioning — the beam was already squeezed tight before any load arrived.

### 正文分点
#### The Counterintuitive Logic of Prestressing
Concrete fears tension, so give it compression in advance: once the strand is tensioned and anchored, its tendency to contract passes compression into the concrete, and the beam is squeezed tight before it carries any load. When real load arrives it must first cancel that precompression before the concrete can go into tension and crack — "using up the concrete's spare compressive capacity" is the whole idea of prestressing. The benefit is not only crack control: precompression makes the member stiffer and its deflection smaller, so the section can be thinner and the span longer. The price is a complex process: anchorages, jacks, tensioning and grouting, plus control of camber and long-term prestress loss, make material and labor dearer than ordinary reinforced concrete.

#### The Twisted Structure Is Where the Performance Comes From
The strength of strand comes from high-strength wire: wire rod is cold-drawn and heat-treated until its strength reaches several times that of ordinary rebar, then twisted into strand. The 7-wire construction is the compromise between strength and flexibility — 6 edge wires wound helically around the center wire share the tensile force, and the twisted whole can still be coiled for transport and threaded on site, unlike a steel bar that can only come as fixed straight lengths. Lay length and lay direction affect the strand's elongation and anchorage and are items specified in the standard. Twisting has a side effect: individual wires shift slightly and do not share load perfectly evenly, so the breaking force of a strand is assessed on the whole strand, and anchorages must be matched to the strand — no casual change of maker or specification.

#### Pre-Tension and Post-Tension, Two Routes
The pre-tension method tensions the strand on a bed first, then sets formwork, ties reinforcement and casts concrete, and releases the tension once the concrete has reached strength; the precompression is passed in through the bond between strand and concrete — precast slabs, beams and pipe piles mostly take this route, which suits factory batch production. The post-tension method leaves ducts in the member, and after the concrete hardens threads the strand, tensions, anchors and grouts it; the precompression is passed to the member by the anchorages — cast-in-place bridges and long-span floors mostly take this route, flexible on site but with more steps. The two routes ask different things of the material: pre-tension looks at bond and at the shock of release, post-tension at anchorages, ducts and grout quality; which one to choose depends on whether the member is precast or cast in place, and on span and site conditions.

#### The Corrosion Bill Under High Stress
Strand works under high stress for years and is far more sensitive to corrosion than ordinary rebar: a rust layer on ordinary rebar can be carried by section reserve, but high-strength wire under high tensile stress plus a corrosive medium may fail brittle without visible deformation. That is why prestressing systems insist on "wrapping it up" — post-tension ducts are fully grouted with cement paste to separate strand from air and water and to pass force into the concrete; unbonded tendons use anti-corrosion grease plus a plastic sheath and carry force through the anchorages; the end anchorages are capped as well. Grout that is not dense, a damaged sheath, a poorly sealed anchorage — these are the hidden troubles prestressed structures dread most; the higher the material strength, the less this protection can be skimped.

### 使用场景
**什么时候用**

- Main girders of bridges, long-span floors, silos and water tanks, rock and soil anchor rods and cables
Precast hollow slabs, roof slabs and pipe piles — pre-tension factory production, steady quality
- Cast-in-place box girders of urban viaducts and continuous beam bridges — post-tension threading and tensioning, suited to long spans

**什么时候不用**

- Ordinary short-span structures — the prestressing process does not pay
- Temporary structures that must be welded or cut on site — high-strength wire cannot be welded
Members that need large openings cut later or frequent repositioning during construction — prestressing tendons are laid by force path, and cutting or shifting breaks the precompression system

### 容易混淆
- vs **HRB400 rebar**：a strength gap plus a system gap — strand is several times stronger but "tension only, never weld" and carries force through anchorages; ordinary rebar relies on bond and welding.
- vs **steel wire (cold-drawn low-carbon wire)**：single wire versus twisted strand, and different strength grades and uses — the multi-wire structure of strand balances strength with flexibility.
- vs **wire rope**：both look like twisted multi-wire products — wire rope serves lifting, hauling and rigging and is judged on flexibility and breaking force; strand serves prestressing and is judged on low relaxation, anchorage efficiency and corrosion protection; their strength systems and acceptance rules differ and they are not interchangeable.

### 选择题
Why do main girders of long-span bridges use prestressing strand rather than ordinary rebar?
- A. strand resists rust better
- B. construction is faster
- C. strand can be welded
- D. it is several times stronger and, through precompression, keeps the concrete from cracking — only high-strength prestressing can carry long-span bending

答案: D

解析: A long-span girder sees a large bending moment — ordinary rebar either runs off the reinforcement schedule or loses crack control; high-strength strand is tensioned first to precompress the concrete, and "compressive stress offsetting tensile stress" is what makes long spans with thin webs possible.

### 接下来学什么
- [[hrb400]] —— the ordinary load-bearing bar for contrast
- [[concrete]] —— the receiver of the precompression

### 来源
- GB/T 5224《预应力混凝土用钢绞线》
- The prestressing mechanism and tensioning systems are common industry practice (as of 2026-10)
