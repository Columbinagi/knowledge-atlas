## 630. Lifting and Feet

- id: `lifting-and-feet`
- 主题: `t6`

### 你可能会说

> Can the eye bolt be pulled at an angle? What exactly is the shim work under the feet levelling?

### 是什么
An eye bolt may only lift the whole machine vertically along its design direction, and the foot holes anchor the motor to the foundation with shims for levelling — a wrong lift drops the machine, uneven foot load twists the frame and makes the air gap uneven. Get either wrong and the motor loses before it even turns.

### 别名
Eye bolt、Foot holes、Mounting level、Lifting points

### 正文分点
#### Eye bolts: the force direction sets the rating
Eye bolts are designed for vertical lifting. GB/T 825-1988 covers M8–M100, where a single M8 eye bolt rated for vertical lift carries 0.16 t and M10 carries 0.25 t, with a proof load of twice the working load and a minimum breaking load of four times the rating. All these figures assume the sling is perpendicular to the eye-bolt axis; pull at an angle and the thread root takes a bending moment, and capacity is derated by the manufacturer's angle factor (typically down to less than half at 45° — typical values, varying by manufacturer), which is why both the standard and the installation manual forbid side pulls. With two or more lifting points on a large frame a spreader beam is mandatory, otherwise the sling angle magnifies the lateral component. The eye bolt is a handling device, not an installation device: left in place after installation it backs out under vibration, and later misuse overloads it.
A screw-in eye bolt into a threaded pad and a welded lifting lug are two different things: the former is replaceable with a smaller capacity, the latter carries more but after damage can only be re-welded or the frame replaced — check the marking on the frame first.

#### Feet and mounting face: levelling means "no imposed stress"
Foot hole spacing and mounting arrangement follow the frame size and IM code (GB/T 997-2008): B3 foot-mounted horizontal, B5 flange-mounted, B35 foot plus flange. The goal of levelling is not a visually level machine but equal load on all four feet and a frame free of installation stress. Shim packs follow GB 50231-2009: no more than five shims per pack, thin shims thicker than 2 mm, flat shims protruding 10–30 mm and wedge shims 10–50 mm beyond the equipment base, with the pack reaching past the anchor bolt centre. After levelling, check the four corners with a feeler gauge; a single-foot gap above 0.05 mm counts as a soft foot and must be fixed (field criterion). Tighten diagonally in 2–3 passes to the specified torque; an M16 grade 8.8 anchor bolt commonly takes about 190 N·m (typical value, varying with manufacturer and foundation stiffness). Grout is placed once after levelling and tightening; grout thickness and strength follow the foundation design, and a void under the grout leaves the shims hanging in air.

#### Dimension chain: foot face — shim pack — foundation level
One vertical chain sets the motor's resting height: foundation level + grout layer + shim pack + foot thickness = frame centre height; horizontally, foot hole spacing versus the cast-in bolt positions decides whether the motor will even fit. Thinner, more numerous shims give lower stiffness and lose preload; wedge shims are for coarse adjustment and flat shims for fine adjustment, with wedge shims used in pairs and at least 70% contact. Centre-height error finally shows up as coupling misalignment (see [[alignment-and-coupling|Alignment and Coupling]]), so levelling and alignment are the front and back halves of the same chain — level first, align second, or the work is redone.

#### Failure modes and field criteria
Eye-bolt failures are deformation, thread damage and body cracks, almost always from overload and side pull; the criterion is visible ovality of the ring or damaged threads — replace it, never weld it. Foot failures are loose or crushed shims, lost bolt preload and foot cracks, showing as vibration creeping up with running hours and rust or grease squeezed out around the feet. The criterion follows GB/T 10068-2020, Table 1: for machines with 56≤H≤132 rigidly mounted, class A velocity r.m.s. is 1.3 mm/s, and exceeding it calls for action. Check in order: re-tighten the feet and re-check the shims first (if vibration drops clearly after tightening, it was the feet), then alignment, then electromagnetic causes. Frame foot cracks or distortion make the air gap uneven, producing rubbing noise and unbalanced magnetic pull (see [[motor-frame|Motor Frame]]).
Three foundation-side problems — out-of-flat foundation, shims not in contact, grout voids — cannot be compensated by shims from the motor side; when a newly installed motor vibrates while electrical checks are normal, measure the foundation and feet before dismantling the motor.

Boundary: this card covers lift direction, foot levelling and the tightening/troubleshooting order; the frame structure belongs to [[motor-frame|Motor Frame]], frame size and foot hole spacing to [[frame-size-designation|Frame Size Designation]], vibration mechanisms and spectra to [[motor-vibration|Motor Vibration]], and alignment to [[alignment-and-coupling|Alignment and Coupling]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Lifting and feet: side elevation of a motor, the eye bolt on top takes a green vertical lifting force only, while an orange dashed slanted pull is crossed out; two feet sit on orange shims over a hatched concrete base, with anchor bolts through the shims into the base">
  <defs>
    <pattern id="f630a" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="var(--text-3)" stroke-width="1"/></pattern>
  </defs>
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="40" y="182" width="320" height="18" fill="url(#f630a)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="110" y="80" width="190" height="80" rx="6" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2"/>
    <line x1="120" y1="98" x2="290" y2="98" stroke="var(--text-3)" stroke-width="1.2"/>
    <line x1="120" y1="113" x2="290" y2="113" stroke="var(--text-3)" stroke-width="1.2"/>
    <line x1="120" y1="128" x2="290" y2="128" stroke="var(--text-3)" stroke-width="1.2"/>
    <line x1="120" y1="143" x2="290" y2="143" stroke="var(--text-3)" stroke-width="1.2"/>
    <rect x="126" y="72" width="8" height="8" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="146" y="72" width="8" height="8" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="166" y="72" width="8" height="8" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="226" y="72" width="8" height="8" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="246" y="72" width="8" height="8" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="266" y="72" width="8" height="8" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="286" y="72" width="8" height="8" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="300" y="110" width="34" height="20" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="124" y="160" width="46" height="16" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="230" y="160" width="46" height="16" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="124" y="176" width="46" height="6" fill="var(--orange)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="230" y="176" width="46" height="6" fill="var(--orange)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="136" y="162" width="6" height="38" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="248" y="162" width="6" height="38" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="196" y="68" width="8" height="12" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1.2"/>
    <circle cx="200" cy="58" r="9" fill="none" stroke="var(--brand)" stroke-width="2.4"/>
    <line x1="200" y1="49" x2="200" y2="28" stroke="var(--green)" stroke-width="2.4"/>
    <path d="M200 18 l-7 10 h14 Z" fill="var(--green)"/>
    <line x1="200" y1="58" x2="154" y2="26" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="5 3"/>
    <path d="M144 16 l12 12 M156 16 l-12 12" stroke="var(--orange)" stroke-width="2.4"/>
    <text x="232" y="58" font-size="13" fill="var(--text)">Eye bolt</text>
    <line x1="230" y1="60" x2="210" y2="60" stroke="var(--text-2)" stroke-width="1"/>
    <text x="58" y="166" font-size="13" fill="var(--text)">Feet</text>
    <line x1="108" y1="170" x2="126" y2="177" stroke="var(--text-2)" stroke-width="1"/>
    <text x="52" y="214" font-size="13" fill="var(--text)">Base</text>
    <line x1="88" y1="208" x2="88" y2="201" stroke="var(--text-2)" stroke-width="1"/>
    <text x="210" y="24" font-size="13" fill="var(--text)">Vert. lift</text>
    <text x="40" y="20" font-size="13" fill="var(--text)">No side pull</text>
    <line x1="126" y1="22" x2="143" y2="21" stroke="var(--text-2)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
Side view: eye bolt takes vertical pull only, shims even out the foot load

### 使用场景
**什么时候用**
- Writing lifting procedures and checking lifting points
- Troubleshooting vibration on a newly installed motor (feet first)
- Foundation work, shim layout and levelling acceptance

**什么时候不用**
- The frame structure itself — the frame card
- Vibration mechanism and spectra — the vibration card
- Frame size and hole spacing — the frame size card

### 主线位置
当前: 3
标题: 拆解部件
说明: Two chores before the motor lands: how to lift it, how to stand it

1. Keep lift discipline —— vertical, shared load, remove the hook
2. Know the levelling goal —— even foot load, not visual level
3. Follow the tightening order —— diagonal, in passes, to torque
4. Work the chain —— foot face up to foundation level
5. Troubleshoot in order —— feet, then alignment, then electrical

### 容易混淆
- vs **Motor frame**：feet are part of the frame, so is the lifting pad — this card is "how to use it", the frame card is "the part itself".
- vs **Alignment**：alignment lines up motor and load axes at the coupling; levelling makes the motor stand without stress — different jobs, but strictly ordered.
- vs **Eye bolt vs lifting lug**：an eye bolt screws in and can be replaced; a lug is welded to the frame — large frames use lugs with a spreader beam.

### 选择题
A newly installed motor runs with vibration above normal that creeps up over time; electrical and alignment checks are fine. What should be checked next?
- A. Anchor bolt tightness and even shim loading
- B. Replace the bearing type
- C. Raise the supply frequency
- D. Change the winding connection
答案: A
解析: Uneven foot tightening leaves the frame running stressed, so vibration appears and grows — foundation and feet come before detailed electrical checks.

### 接下来学什么
- [[motor-frame]] —— the structure that carries feet and lifting pad
- [[motor-vibration]] —— how foot problems show up in vibration

### 来源
- GB/T 997-2008 Rotating Electrical Machines — Classification of Structural Types, Mounting Arrangements and Terminal Box Positions (IM Code): Standardization Administration of China, 2008 (foot mounting arrangements and orientation)
- GB/T 825-1988 Eye Bolts: Standardization Administration of China, 1988 (M8–M100 sizes, rated lifting capacity and proof load)
- GB 50231-2009 General Code for Construction and Acceptance of Mechanical Equipment Installation Engineering: Ministry of Housing and Urban-Rural Development, 2009 (shim pack count, thickness, protrusion and reach requirements)
- GB/T 10068-2020 Mechanical Vibration of Machines with Shaft Centre Heights of 56 mm and Above — Measurement, Evaluation and Limits: Standardization Administration of China, 2020 (class A rigid-mounting velocity r.m.s. limits)
