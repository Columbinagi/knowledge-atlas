## 106. Automotive AI Accelerator

- id: `automotive-ai-accelerator`
- 主题: `t1`

### 你可能会说

> ADAS chips advertise hundreds of TOPS — how do I actually read that number?

### 是什么
An automotive AI accelerator (NPU — a matrix-compute unit optimized for neural-network workloads, either inside a SoC or as a standalone co-processor) runs perception and planning models on the vehicle. The problem it solves: the bulk of neural-network compute is massive matrix multiplication, which general CPU pipelines and cache structures execute with very poor efficiency, so a dedicated data path is needed to push multiply-accumulate throughput to the limit. Compared with a GPU, it trades general programmability for higher effective compute per unit area and unit power.

### 别名
NPU、neural network accelerator、AI compute engine、inference accelerator、matrix accelerator、tensor unit

### 正文分点
#### Principle
The core is a systolic or dataflow array: hundreds to thousands of multiply-accumulate units (PEs) working simultaneously, passing data directly between cells to avoid repeated memory round trips. The bottleneck is usually not the multiplication but the feeding — weights and feature maps must be moved between SRAM and external memory, and when bandwidth runs out the PEs idle. That is the physical reason why a large TOPS number and a fast car are not the same claim.

Data reuse is what makes the array cheap to feed: convolution and fully connected layers both collapse into matrix multiply-add, one weight participates in many activation computations, and one feature map serves many output channels. CPUs are strong at branches and cache hits, GPUs at general parallelism, but both carry general-purpose overhead; the accelerator cuts that overhead away and spends it on array size and reuse.

The architectures differ in which data they pin inside the array for reuse: weight-stationary keeps weights in the PEs and streams activations; output-stationary keeps partial sums in the PEs to accumulate; row-stationary is a compromise. Convolution layers have many channels and high weight reuse, so weight-stationary saves more bandwidth; attention layers reuse data in different shapes, so the best dataflow changes with them. The same NPU can show several-fold differences in measured utilization across models — precisely because the array is optimized for one class of dataflow, and the PEs can only wait when shapes do not match.

#### Feeding bottleneck
Every multiply-accumulate needs two operands first; when those operands live in external memory, fetching them costs far more time and energy than the multiply itself. Architecture uses arithmetic intensity — operations per byte moved — to judge whether a layer is worth accelerating: high-intensity layers belong in the array, while low-intensity layers (element-wise ops, normalization) are bandwidth-bound and adding more PEs does nothing. The roofline model says exactly this: actual performance is the smaller of peak compute and bandwidth times arithmetic intensity.

Three engineering corollaries. First, external bandwidth is shared: vehicles generally use LPDDR, and CPU, GPU, ISP and NPU compete for the same channel — the NPU can shine in isolation and sag under whole-system concurrency. Second, on-chip SRAM is expensive as it grows, so only part of the weights and feature maps fit; the rest still goes off-chip, which makes cache capacity a hidden selection parameter. Third, moving data costs about a hundred times the energy of a multiply (typical order of magnitude), so the big win in efficiency is moving less data rather than raising frequency — which is why accelerators generally take the large-array, low-frequency route.

#### What it does
On the vehicle it carries inference, not training: camera detection and segmentation, radar point-cloud processing, BEV (bird's-eye-view) perception, occupancy networks and planning models. The deployment chain runs "cloud training → quantization compression → on-vehicle compiler adaptation → inference"; quantizing to INT8 cuts compute demand by an order of magnitude — the practical precondition for running large models in the car.

By dataflow the tasks fall into three classes. Per-frame perception backbones that can be batched (detection, segmentation, BEV, occupancy networks) have stable input sizes and fixed per-frame compute — the best fit for an array. Temporal and fusion tasks (multi-sensor alignment, tracking, trajectory prediction) are light on arithmetic but depend on memory access and scheduling, and typically run mixed on CPU and NPU. Planning-control models, plus the end-to-end and multimodal large models now entering vehicles, are parameter-heavy and memory-intensive, so capacity and bandwidth matter more than TOPS. Form follows the task: a pure-perception NPU can grow the array and narrow precision, while an NPU that must run attention and end-to-end models has to support those operators with a larger cache and wider memory interface, and its area and power rise accordingly.

#### Key metrics or failure modes
Three disciplines when reading compute specs: the precision wording (INT8 and FP16 TOPS cannot be compared directly), measured utilization (same TOPS can differ several-fold), and memory bandwidth with the cache hierarchy. Typical failure scene: a model validated on a lab PC loses accuracy after moving to the car — usually quantization error, or operators falling back to a slow path because the on-vehicle compiler lacks support, showing up as a sudden frame-rate drop.

TOPS literally means trillions of operations per second, and the marketing wording is vague in three places. First, how operations are counted: one multiply-accumulate contains one multiply and one add and is usually counted as two operations, so the peak for M multiply-accumulate units at frequency f is 2×M×f. Second, precision: the same array has different throughput on INT8 and FP16, and lower precision often fits more multiply-accumulates per cycle, so a "few hundred TOPS" without a precision label cannot be compared with another chip. Third, peak versus effective: the industry also quotes sparsity gains (skipping zero weights) and utilization-adjusted figures (illustrative).

Failures split into two kinds by nature. A functional failure means a wrong result: SRAM ECC, bus protection and independent logic on a safety island checking outputs for plausibility are the backstops (see [[chip-level-safety]]); arrays usually do not lock-step every core, so the safety argument leans on output plausibility checks plus degraded modes. Performance failures are more common in the field: thermal throttling (frame rate sags as cooling degrades), bandwidth contention (competing with the cockpit or ISP for LPDDR), and compiler fallback (frame rate halves after a model or toolchain change). Functional failures raise fault codes; performance failures only show up as "the user feels it lagging" — start troubleshooting with temperature and per-frame time logs.

#### Deployment chain
A model goes through four gates from cloud to vehicle: training (cloud cluster), quantization and compression, compiler adaptation, and the on-vehicle inference runtime. Quantization pushes weights and activations to INT8 or lower, with quantization-aware training when needed; the compiler handles operator fusion, graph partitioning and memory planning, translating the model into array instructions. The last two gates break most often: unsupported operators fall back to the CPU, and one fallback can slow a whole layer; poor calibration clips the activation range and drops accuracy.

The quantization trade is worth doing the math: taking weights from FP16 to INT8 roughly halves model size and bandwidth demand, and multiply-accumulate throughput for the same area can more than double (typical order of magnitude); the price is accuracy — calibration data must cover real conditions (night, backlight, rain and fog), with a few high-precision layers kept for compensation. The classic symptom is "good accuracy in the lab, drops in the car", usually from three mismatches: a calibration set that misses the long tail, preprocessing (normalization, color space) differing between the two ends, or operators being replaced with approximations. The troubleshooting order is therefore fixed: align preprocessing first, then inspect the fallback operator list, and only then suspect the model.

#### When not to use it
Rule-based algorithms (state machines, geometric constraints, PID) gain nothing on an NPU; training stays in the cloud cluster — the car only infers; and sizing an accelerator for peak scenarios wastes power — pruning the model is usually cheaper than adding silicon.

Two more misuse cases. First, early development where the model changes frequently and operators are immature: the compiler has to re-validate every time, so a more programmable GPU or FPGA fits better (see [[automotive-fpga]]). Second, tasks with very high integrity requirements that cannot check output plausibility: internal array coverage is limited, so safety cores and safety mechanisms must carry the argument. Low-end control tasks should not use an accelerator at all — an MCU is more real-time and more power-efficient (see [[automotive-mcu]]).

#### How to choose
Selection can follow four steps. First, size the need: run your own model to count multiply-accumulates and memory traffic per frame, multiply by frame rate and camera count, and get the operations and bandwidth required per second. Second, divide by utilization to back out paper compute: if expected utilization is only 30 percent, paper compute needs a three-fold margin (illustrative, judged by compiler maturity and model fit) — this beats comparing TOPS directly. Third, check the surrounding budget: memory capacity, bandwidth, power and cooling, and operator coverage. Fourth, check the long-term items: toolchain support window, safety certification status and supply cadence.

Three common traps: comparing TOPS across precision wordings; looking only at the peak and not the throttling curve under sustained power; and treating "it runs" as "it runs well" — results on a dev board do not mean stable results at vehicle temperature under multi-task concurrency. If the roadmap heads toward end-to-end and large models, choose for bandwidth and capacity up front (for whole-vehicle compute concentration see [[domain-controller]]).

Boundary: this card covers only the accelerator's own arithmetic principles, compute wording, deployment chain and selection criteria. Heterogeneous cooperation within a SoC belongs to [[automotive-soc]]; the memory hierarchy and bandwidth parameters to [[automotive-memory]]; automotive qualification items to [[aec-q100]]; failure physics to [[chip-failure-mechanisms]]; low-power architecture to [[low-power-design]]; custom silicon routes to [[custom-asic]]; the camera front end to [[camera-module]] and radar point clouds to [[radar-sensor]]; functional safety levels to [[asil-functional-safety]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="NPU inference dataflow: external memory feeds weights and feature maps through the memory controller into on-chip SRAM, the PE array performs matrix operations and emits outputs, annotated bandwidth as the bottleneck">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">NPU: multiply-accumulate array plus a feeding bottleneck</text>
  <rect x="18" y="80" width="70" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="53" y="102" font-size="12" fill="var(--text-2)" text-anchor="middle">External memory</text>
  <text x="53" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">weights / maps</text>
  <rect x="112" y="80" width="62" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="143" y="102" font-size="12" fill="var(--text-2)" text-anchor="middle">Memory ctrl</text>
  <text x="143" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">bandwidth</text>
  <rect x="196" y="46" width="76" height="42" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="234" y="64" font-size="12" fill="var(--text-2)" text-anchor="middle">SRAM</text>
  <text x="234" y="80" font-size="12" fill="var(--text-2)" text-anchor="middle">on-chip cache</text>
  <rect x="196" y="108" width="76" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <g fill="var(--brand)" opacity="0.55">
    <rect x="206" y="118" width="13" height="13" rx="2"/>
    <rect x="224" y="118" width="13" height="13" rx="2"/>
    <rect x="242" y="118" width="13" height="13" rx="2"/>
    <rect x="206" y="136" width="13" height="13" rx="2"/>
    <rect x="224" y="136" width="13" height="13" rx="2"/>
    <rect x="242" y="136" width="13" height="13" rx="2"/>
  </g>
  <text x="234" y="164" font-size="12" fill="var(--text-2)" text-anchor="middle">PE array</text>
  <rect x="296" y="92" width="86" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="339" y="112" font-size="12" fill="var(--text-2)" text-anchor="middle">Inference out</text>
  <text x="339" y="128" font-size="12" fill="var(--text-2)" text-anchor="middle">detect / plan</text>
  <line x1="88" y1="108" x2="112" y2="108" stroke="var(--gray-4)"/>
  <line x1="174" y1="108" x2="196" y2="80" stroke="var(--gray-4)"/>
  <line x1="174" y1="108" x2="196" y2="130" stroke="var(--gray-4)"/>
  <line x1="272" y1="110" x2="296" y2="112" stroke="var(--gray-4)"/>
  <text x="234" y="196" font-size="12" fill="var(--text-2)" text-anchor="middle">low bandwidth → idle PEs → falling utilization</text>
</svg>
```

### 一句话
The accelerator presses neural-network computation into a multiply-accumulate array — and between the paper TOPS and real speed stands the memory bandwidth.

### 使用场景
**什么时候用**
- Scaled on-vehicle inference for camera and radar perception models
- Quantized planning or occupancy-network deployment
- Real-time semantic processing of multi-camera streams
- BEV and occupancy-network perception backbones with fixed per-frame compute

**什么时候不用**
- Rule-based control and state machines
- Model training — the car infers, the cloud trains
- Rare low-frequency tasks — prune the model before buying silicon
- Early development where models change frequently and operators are immature

### 主线位置
当前: 4
标题: Chips from requirement to vehicle
说明: The accelerator's integration pain is bandwidth and cooling, not the TOPS figure

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **GPU**：a GPU buys flexibility with general parallelism, an NPU buys utilization with a dedicated dataflow; at equal TOPS wording the NPU usually delivers more effective compute — the difference is architectural focus.
- vs **CPU**：the CPU handles logic and scheduling; it runs neural nets poorly — the two cooperate, CPU feeds and orchestrates, NPU crunches matrices.
- vs **TOPS wording**：TOPS is a marketing ceiling of multiply-add counts, not a performance promise; INT8 and FP16 TOPS are different units — cross-wording comparison is meaningless.
- vs **DSP**：a DSP uses instruction-level parallelism for filtering and transforms — flexible but with low compute density; an NPU trades array area for matrix throughput. The difference is the shape of the arithmetic.
- vs **FPGA**：an FPGA builds arbitrary data paths from programmable logic, suiting interface bridging and prototypes; an NPU's dataflow is fixed for neural networks — more efficient, but not reprogrammable. The difference is the programmability-versus-efficiency trade.

### 选择题
Two ADAS chips show similar paper compute, yet real-world frame rates differ by more than double. The most likely cause?
- A. Different TOPS wordings, e.g. INT8 versus FP16
- B. One lacks a safety island
- C. Frame rate depends only on the camera
- D. The higher-TOPS chip must have the higher frame rate
答案: A
解析: Similar paper compute with a large measured gap points first to mixed wordings (INT8 vs FP16 cannot be compared directly), then to utilization and memory-bandwidth differences. B is a safety feature unrelated to frame rate, C ignores the compute bottleneck, D mistakes a marketing figure for performance.

### 接下来学什么
- [[automotive-soc]] —— where the accelerator usually lives, and how the whole chip cooperates
- [[camera-module]] —— where the NPU's input data comes from
- [[automotive-memory]] —— the other end of the bandwidth bottleneck: the LPDDR's role

### 来源
- Public course material on neural accelerator architectures (name reference)
- On-vehicle inference deployment white paper (as of 2026, name reference)
