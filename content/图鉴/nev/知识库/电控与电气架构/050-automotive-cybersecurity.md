## 050. 汽车网络安全

- id: `automotive-cybersecurity`
- 分类: `c24`
- 英文名: Automotive Cybersecurity

### 你可能会说

> 「车机被黑了，最多是导航乱跳、歌单被删，跟刹车转向有什么关系？为什么车企要专门养一支团队盯着『被黑』这件事？」

### 是什么

汽车网络安全是让「联网带来的每一个入口」都进不到不该到的地方的一整套机制体系——它防的不是零件坏掉，而是有人从车外或车内把指令、代码、身份改掉：功能安全回答「东西坏了会不会出事」，网络安全回答「东西被人操控了会不会出事」。

### 详解

- 管「被攻击」不管「失效」：功能安全假定系统会自己坏，用冗余、监控、安全状态把失效的后果压下去；网络安全假定有人故意让系统做出错误动作，用身份、鉴权、完整性把「不属于这台车的指令」挡在外面。两者的分析对象、等级体系与验证方式都不同（对照见 [[functional-safety]]）。
- 攻击面按通道数，不按漏洞数列：车云与远程控制、OTA 下发、充电通信（桩与车之间的数据交互）、诊断接口与售后工具、蓝牙／WiFi／USB 这类短距与物理接口；再加上车内网络本身。每多接一条对外通道，就多一道要守的门。
- 车内网络的特殊性：传统 CAN 报文本身不带发送方身份与完整性校验，能接上总线并构造出一帧格式合法的报文，就等于拿到了对应执行器的「话事权」——所以「车内也要防」是在联网之后才被提上台面的命题（总线与架构见 [[can-bus]]、[[automotive-ethernet]]、[[eea-evolution]]）。
- 防护靠一条链、不靠一个点：密钥底座（HSM／SHE 这类车规安全单元）→ 安全启动与安全刷写 → 车内报文鉴权（AUTOSAR SecOC 思路）→ 入侵检测与防御（IDPS）→ 更新的签名与回滚 → 访问控制与安全日志；上一环是下一环的前提，缺一环则整链打折。
- 监管先管「能力」再管「产品」：UN R155 要的是网络安全管理体系（CSMS）、UN R156 要的是软件更新管理体系（SUMS），通过体系认证之后才谈车型型式认证——因为网络安全没有「测一次就永久合格」的终态（时间表见正文与来源）。
- 边界：功能安全归 [[functional-safety]]；诊断服务与 OBD 归 [[diagnostics-uds]]（本条只在「诊断口是攻击面」这一句上与之相交）；架构与网络拓扑归 [[eea-evolution]]／[[can-bus]]／[[automotive-ethernet]]；本条只讲攻击面、防护机制与法规要求。

### 先知道

- 电子电气架构（见 [[eea-evolution]]）
- 控制器局域网（见 [[can-bus]]）
- 功能安全（见 [[functional-safety]]）

### 别名

汽车信息安全、车载网络安全、车辆信息安全、智能网联汽车信息安全、车联网安全

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="分层视图：最上层是四个攻击面入口（车云与 OTA、诊断口、无线、充电通信），其下是网关与域隔离层，最下层是 ECU 内的安全启动、SecOC 报文鉴权与 IDPS 等机制；箭头向下表示纵深防御逐层收窄。"><defs><marker id="mk-b7-050-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-b7-050-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-b7-050-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-b7-050-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-b7-050-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-b7-050-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="6" y="12" width="388" height="52" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.2"/><rect x="16" y="23" width="88" height="26" rx="6" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.6"/><text x="60" y="40.2" font-size="12" text-anchor="middle" fill="var(--text-2)">车云 / OTA</text><rect x="108" y="23" width="88" height="26" rx="6" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.6"/><text x="152" y="40.2" font-size="12" text-anchor="middle" fill="var(--text-2)">诊断口</text><rect x="200" y="23" width="88" height="26" rx="6" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.6"/><text x="244" y="40.2" font-size="12" text-anchor="middle" fill="var(--text-2)">无线</text><rect x="292" y="23" width="88" height="26" rx="6" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.6"/><text x="336" y="40.2" font-size="12" text-anchor="middle" fill="var(--text-2)">充电通信</text><line x1="60" y1="49" x2="60" y2="84" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-b7-050-o)"/><line x1="152" y1="49" x2="152" y2="84" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-b7-050-o)"/><line x1="244" y1="49" x2="244" y2="84" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-b7-050-o)"/><line x1="336" y1="49" x2="336" y2="84" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-b7-050-o)"/><rect x="36" y="86" width="328" height="36" rx="6" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.8"/><text x="200" y="108.55" text-anchor="middle" fill="var(--text-2)">网关与域隔离</text><line x1="200" y1="122" x2="200" y2="154" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b7-050-b)"/><rect x="36" y="156" width="328" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--green)" stroke-width="1.8"/><text x="200" y="178.55" text-anchor="middle" fill="var(--text-2)">ECU：安全启动 · SecOC · IDPS</text></g></svg>
```

### 一句话

联网把车变成了一个跑在公共网络上的软件系统，入口变多就等于执行器的潜在入口变多——所以防护必须从最外面的每条通道一直做到车内的每一帧报文，而这一层「防被黑」的功夫，与「防坏掉」的功能安全各管一段、不能互相顶替。

### 演示注解


图注：分层视图——攻击面经网关隔离，再落到 ECU 内安全机制。

示意图：图为按「攻击面 → 网关/域隔离 → ECU 内安全机制」排开的三层纵深防御，只画通道类型与层间关系，不代表真实车辆的全部接口数量、拓扑，也不代表每层机制的全集；四个入口分别对应车云与远程控制（含 OTA 下发）、诊断接口与售后工具、蓝牙/WiFi/USB 等短距与物理接口、充电通信。「一条被伪造的报文 ≈ 一个被接管的执行器」是描述车内网络缺鉴权时的原理性后果（CAN 报文不带发送方身份与完整性校验，由 SecOC 补认证码与新鲜度），不是说任一帧报文都能直接驱动任一执行器——实际可达范围取决于网关、域划分与执行器自身的条件判断。每层只标该层最典型的一项机制，第七节正文给出完整链条（HSM/SHE 密钥底座 → 安全启动与安全刷写 → SecOC → IDPS → 更新签名与回滚 → 访问控制与安全日志 → 数据最小化采集），上一环是下一环的前提。

### 主线位置

当前: 3

标题: 它在「电控与电气架构」这条主线的哪一步

说明: 点节点可切换；标「当前术语在这里」的就是本条的位置

1. 架构怎么变 —— 从分布式 ECU 到域控制器、再到中央计算与区域控制器
2. 车里怎么通信 —— CAN、车载以太网、LIN/FlexRay 与线束
3. 安全怎么保证 —— 功能安全与网络安全
4. 指令怎么走 —— 从踏板请求到扭矩仲裁
5. 电怎么分 —— 整车配电与电路保护
6. 车怎么报病 —— 故障码、诊断服务与 OBD

### 正文分点

#### 攻击面为什么随联网一起长大

一台不联网的车，攻击者要动手得先物理接近，能碰到的也只有有限的几个接口；一台联网的车，从设计上就必须对外开放若干条数据通道——这不是附加功能，而是「远程诊断、OTA 修 bug、手机控车、插枪即充」这些体验的前提。UN R155 的附录 5 正是按这个思路组织威胁清单的：它不逐个列举某个车型的漏洞，而是按后端服务器、通信信道、软件更新流程、外部连接与接口、人为操作、数据与代码、硬件与软件加固、物理操控这些大类，逐类给出威胁与对应的缓解措施（以 M 编号）（UN R155 附录 5；欧盟官方公报转载文本，2021-01-22 生效）。换句话说，法规关注的不是「哪个零件会坏」，而是「哪条通道可以被当成突破口」。

值得注意的是同一扇门的两面性：OTA 是车企修漏洞最快的手段，但它同时是一条「合法写入整车软件」的通路。所以更新通道本身必须被当成攻击面来设计——这正是 UN R156 与 UN R155 总被成对出现的原因。

#### 为什么一个入口能通到执行器

一条来自车外的指令要落到实处，通常要串过三段：入口（车云、充电桩、诊断工具、短距接口）→ 网关与域控制器（做路由与权限判断）→ 车内网络与执行器（收到报文就干活）。三段里任何一段的「信任假设」不成立，前一段的失守就会传导到后一段。

传统车载总线的设计前提是「车内是封闭可信的」，报文本身不带发送方身份与完整性校验，因此一旦有人能往总线上注入一帧格式合法的报文，接收方没有机制分辨它是不是原厂节点发出的。AUTOSAR 的 SecOC 就是在不改变总线物理层的前提下补上这一层：发送方在原始报文上附加认证信息（如消息认证码）与可选的「新鲜度值」，接收方用本地密钥重新计算并比对，同时校验新鲜度以识别重放（AUTOSAR《Specification of Secure Onboard Communication Protocol》，R25-11）。对称密钥方案的算力开销小，适合报文短、周期快的车载总线，代价是密钥一旦泄漏，防线就取决于密钥管理体系是否能把影响面限制住。

这里的后果可以这样理解：在缺鉴权的情况下，「伪造一帧报文」与「接管一个执行器」之间只隔着接收方的一句条件判断。所以防护不能只守入口——入口守身份，车内守完整性，两层是接力关系。

#### 防护是一条链：从启动到通信再到更新

按发生顺序看，这条链的每一环都解决一个具体问题：

- 安全启动与安全刷写：控制器上电时先校验固件的完整性与来源，不通过就不进入正常运行；刷写（含产线刷写与售后刷写）同样要求已签名。它防的是「把一段不该跑的代码装进车里」。
- 密钥底座：签名校验、报文鉴权都要用密钥，密钥必须放在 HSM（硬件安全模块）／SHE（安全硬件扩展）这类车规安全单元里，让密钥不出安全边界、加解密在硬件内完成（ITU-T X.1381，2023-03）。密钥是所有上层机制的地基，密钥管理体系一旦垮掉，上面几层都只剩形式。
- 车内报文鉴权：用 SecOC 一类机制给关键报文集加上认证与新鲜度校验，防篡改与重放。
- 入侵检测与防御（IDPS）：总线上出现异常报文、异常频率或异常来源时能发现并上报，让「已经进来的攻击」不至于悄无声息。UN R155 的缓解措施里明确要求对车内恶意通信建立检测机制。
- 更新的签名与回滚：更新包要验签，更新失败要能恢复到上一版本——UN R156 把「车辆在更新失败时能够恢复系统到先前版本」写成对车辆的要求，同时要求更新前向用户告知目的、影响、预计耗时与执行条件（UN R156 官方文本，2021-01-22 生效）。
- 访问控制与安全日志：诊断口、工程模式、调试接口按最小权限放行，并对关键操作留痕，让事后能回答「谁在什么时候动过什么」。
- 数据隐私的最小化采集：车与云之间的数据交换同样在攻击面之内，采得越少、存得越短，泄漏时的损失面越小（数据安全亦为 GB 44495-2024 的技术要求之一）。

这条链的每一环都要拿资源换安全强度，取舍值得用数字看清楚。以 500 kbit/s 高速 CAN 上的动力与底盘域关键报文为例（量产乘用车常见配置，报文周期约 10 ms）：经典 CAN 一帧只有 8 字节有效载荷，而完整的 128 位消息认证码单是认证字段就要占 16 字节，一帧装不下；所以车载报文普遍采用截断的认证码，例如截到 24 位（3 字节）——认证字段长度只剩满长的约 19%，相当于省下约 81% 的认证开销，代价是「随机伪造一帧被接收方接受」的概率上限从 2⁻¹²⁸ 抬高到 2⁻²⁴。截断到多少位、哪些报文必须带认证，标准给出的是要求与试验方法，这个选择仍由整车厂在 TARA 里按资产价值与总线余量定（GB 44495-2024 的通信安全要求并不替工程做这一选择；ISO/SAE 21434 更只规定工程流程、不规定具体技术方案）。

这条链失守时，现场最先看到的通常不是「车突然失控」，而是几个可观测的计数与告警先抬头：安全启动或刷写校验失败、SecOC 鉴权失败计数上升、IDPS 上报未在通信矩阵中定义的报文 ID 或周期明显偏离的报文。处置是先把该通道或该控制器隔离、拒绝未通过验签的更新包并回滚到上一版本；预防则落在密钥与证书的轮换、更新包的持续复测与威胁情报的持续跟踪上——现场判据就是这些计数与告警是否归零并保持稳定。

把这条链读完会发现它和功能安全的思路完全相反：功能安全要把随机失效的后果压到可接受水平，网络安全要假设对手会持续适应你的防御——所以它没有「测一次就永久合格」的终态，只有持续监测与持续更新。

#### 监管先管「能力」：CSMS 与 SUMS

国际侧的框架是两份联合国法规：UN R155《关于就信息安全与信息安全管理体系方面批准车辆的统一规定》要求制造商建立并运行网络安全管理体系（CSMS），UN R156《关于就软件升级与软件升级管理体系方面批准车辆的统一规定》要求软件更新管理体系（SUMS）；两份法规均于 2021 年 1 月 22 日生效（欧盟官方公报转载文本）。在欧盟，配套的通用安全法规把它们的适用时间定为：自 2022 年 7 月 6 日起适用于新车型的整车型式认证，自 2024 年 7 月 7 日起适用于在产车型（英国车辆认证局 VCA 官方说明）。它们的共同特点是「审计式」而非「碰撞测试式」：认证机构审的是组织的流程与持续能力（风险识别、安全设计、事件监测与响应、更新安全），而不只是对某一个产品给出合格与否。

中国的对应要求落到了强制性国家标准：GB 44495-2024《汽车整车信息安全技术要求》规定汽车信息安全管理体系要求，以及外部连接安全、通信安全、软件升级安全、数据安全等方面的技术要求和试验方法；GB 44496-2024《汽车软件升级通用技术要求》规定软件升级的管理体系要求，以及用户告知、版本号读取、安全保护、先决条件、电量保障、失败处理等功能要求。两项标准由国家市场监督管理总局、国家标准化管理委员会于 2024 年 8 月 23 日批准发布，2026 年 1 月 1 日起实施（中国政府网转载工信部消息）。工程侧的过程标准则是 ISO/SAE 21434：它规定的是网络安全风险管理的工程流程（概念、开发、生产、运行、维护、退役）与一套共同语言，并不规定具体的技术方案——也就是说，21434 管「怎么做流程」，R155／GB 44495 管「做到了什么程度才算合规」（ISO/SAE 21434:2021，2021-08-31 发布）。

### 使用场景

**什么时候用**

- 看到「手机 App 控车、NFC 钥匙、插枪即充、整车 OTA」这类联网功能时，用它逐条追问：这道门谁在守、守到什么程度

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>多了一个联网功能</span><span class="mk-tag blue">先找那道门</span></div><div class="mk-row between"><span>车内收到之后</span><span class="mk-tag orange">报文有没有鉴权</span></div></div>
```

- 判断一条安全设计属于哪一半功夫时用它分界：防「失效」的归功能安全，防「被攻击」的归网络安全

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>重复一套传感器防失效</span><span class="mk-tag blue">功能安全</span></div><div class="mk-row between"><span>给关键报文集加认证与新鲜度</span><span class="mk-tag blue">网络安全</span></div></div>
```

**什么时候不用**

- 不要拿网络安全去解释零件自己坏掉：传感器失效、绝缘击穿、热失控都不是「被攻击」，各有各的体系与标准

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">拿网络安全解释失效</span><span>体系不对</span></div><div class="mk-row between"><span class="mk-tag gray">失效</span><span class="mk-tag gray">见功能安全与电池安全</span></div></div>
```

- 不要把「通过了 R155 认证」读成「这车不可能被黑」：认证审的是组织有没有持续发现与响应的能力，不是给某一次产品打上永久安全的标签

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>过了 R155</span><span class="mk-tag red">≠ 不可能被黑</span></div><div class="mk-row between"><span class="mk-tag gray">它管的是</span><span class="mk-tag gray">持续监测与响应能力</span></div></div>
```

### 容易混淆

- vs **功能安全**：功能安全防「失效」——系统自己坏了要怎么不出事，用冗余、监控与安全状态把后果压住，等级体系是 ASIL；网络安全防「攻击」——有人故意让系统做出错误动作，用身份、鉴权与完整性把外部指令挡在外面，做法是威胁分析与风险评估（TARA）、持续监测与响应。关键的界线是：一个成功的攻击者可以绕过所有为失效设计的冗余，所以两者不能相互替代（互链 [[functional-safety]]）。
- vs **诊断服务与 OBD**：诊断服务讲的是「车辆怎么被读取与写入」（服务、会话、故障码），本条只在「诊断口是一个可被攻击的对外通道」这一句上与之相交——诊断口该按什么权限、什么条件放行，归网络安全的访问控制；诊断服务本身归 [[diagnostics-uds]]。
- vs **车载网络与电子电气架构**：CAN、车载以太网、域控制器、区域架构讲的是「车里怎么连、怎么通信」——是拓扑与协议的层面（见 [[can-bus]]、[[automotive-ethernet]]、[[eea-evolution]]）；本条讲的是这些通道会被谁、从哪儿、怎么利用，以及用什么机制守住。

### 选择题

某车支持整车 OTA。一次更新包在传输途中被截获、篡改后重新发给车辆，车辆装上了被改过的固件。下面哪个说法是对的？

- A. 这属于功能安全问题：安装过程没有崩溃，说明安全机制基本正常
- B. 这是网络安全问题：更新通道必须做到验签与防重放，车辆还要能在更新失败时回到上一版本——UN R156 把软件升级的安全保护与失败恢复写成了管理体系与车辆要求
- C. 只要把车机重启一次，被篡改的固件就会自动失效并恢复

答案: B

解析: 功能安全管「系统自己坏了」，而这里是有第三方故意改写了要安装的内容，属于「被攻击」，归网络安全。UN R156 要求制造商建立软件更新管理体系（SUMS），并对车辆提出更新前用户告知、安全保护与失败处理等要求，其中就包括更新失败时能恢复到上一版本；GB 44496-2024 把用户告知、版本号读取、安全保护、先决条件、电量保障、失败处理列为技术要求（2024-08-23 发布，2026-01-01 实施）。所以更新包必须验签、必须防重放，并且要能回滚——「装上了就被动接受」和「重启即恢复」都不是机制。

### 告诉 AI

请解释汽车网络安全时分三层说：第一层是攻击面，按通道数而不是按漏洞个案——车云与远程控制、OTA 下发、充电通信、诊断接口与售后工具、蓝牙／WiFi／USB 等短距与物理接口，以及车内网络本身；第二层是防护机制，按「密钥底座（HSM／SHE）→ 安全启动与安全刷写 → 车内报文鉴权（AUTOSAR SecOC：消息认证码 + 新鲜度值，防篡改与重放）→ 入侵检测与防御（IDPS）→ 更新验签与回滚 → 访问控制与安全日志 → 数据最小化采集」这条链来讲，说明每一环解决什么问题、为什么上一环是下一环的前提；第三层是法规，UN R155（CSMS）与 UN R156（SUMS）2021-01-22 生效，欧盟自 2022-07-06 起适用于新车型、2024-07-07 起适用于在产车型（英国 VCA 官方口径），中国对应 GB 44495-2024 与 GB 44496-2024（2024-08-23 发布、2026-01-01 实施），工程侧过程标准为 ISO/SAE 21434（2021-08-31 发布）。务必把与功能安全的界线讲清楚：一个管「坏了」、一个管「被黑」，分析方法、等级体系与验证方式都不同，不能相互替代。不罗列某一车型的具体漏洞案例，不评价车企安全水平高低，不写投资建议；具体强度、响应时延等无权威出处的数字直接写「未公开」。

### 接下来学什么

- [[torque-request]] —— 下一步：安全守住了之后，驾驶意图怎么变成执行动作
- [[functional-safety]] —— 对照：同一条主线里防「失效」的那一半

### 来源

- UN R155《关于就信息安全与信息安全管理体系方面批准车辆的统一规定》（欧盟官方公报 ELI 转载文本；生效日期 2021-01-22；适用范围为 M、N 类与装有至少一个 ECU 的 O 类车辆；附录 5 为威胁与对应缓解措施清单，缓解措施以 M 编号）：https://data.europa.eu/eli/reg/2021/387/oj
- UN R156《关于就软件升级与软件升级管理体系方面批准车辆的统一规定》（欧盟官方公报 ELI 转载文本；生效日期 2021-01-22；含 SUMS、RXSWIN、OTA 定义与软件更新要求）：https://data.europa.eu/eli/reg/2021/388
- UNECE 官方文件页《UN Regulation No. 155 - Cyber security and cyber security management system》（法规原文下载入口）：https://unece.org/transport/documents/2021/03/standards/un-regulation-no-155-cyber-security-and-cyber-security
- UNECE 官方文件页《UN Regulation No. 156 - Software update and software update management system》（法规原文下载入口）：https://unece.org/transport/documents/2021/03/standards/un-regulation-no-156-software-update-and-software-update
- 英国车辆认证局（VCA）《Cyber Security and Software Updating》（欧盟适用时间表：2022-07-06 起适用于新车型整车型式认证、2024-07-07 起适用于在产车型；R155/R156 均为审计式评估）：https://www.vehicle-certification-agency.gov.uk/connected-and-automated-vehicles/cyber-security-and-software-updating/
- 《三项智能网联汽车强制性国家标准正式发布》（中国政府网转载工业和信息化部消息，2024-08-23 批准发布、2026-01-01 实施；GB 44495-2024 含信息安全管理体系要求与外部连接安全、通信安全、软件升级安全、数据安全等技术要求，GB 44496-2024 含用户告知、版本号读取、安全保护、先决条件、电量保障、失败处理等要求）：https://www.gov.cn/lianbo/bumen/202409/content_6972669.htm
- ISO《ISO/SAE 21434:2021 Road vehicles — Cybersecurity engineering》标准页（第 1 版 2021-08 发布；覆盖概念、开发、生产、运行、维护、退役全生命周期；不规定具体技术方案）：https://www.iso.org/standard/70918.html
- 《汽车信息安全领域首个 ISO 国际标准正式发布》（吉林省市场监督管理局网站，2021-09-07；ISO/SAE 21434 于 2021-08-31 正式发布，并说明该标准侧重流程、未规定具体技术与解决方案）：http://bzy.scjg.jl.gov.cn/wto/xwzx/gjzx/202109/t20210907_606578.html
- AUTOSAR《Specification of Secure Onboard Communication Protocol》（R25-11；SecOC 通过在 I-PDU 上附加认证信息（消息认证码）与可选新鲜度值，校验 PDU 通信的真实性与新鲜度，防未授权篡改与重放；支持 MAC 截断以适应短报文）：https://www.autosar.org/fileadmin/standards/R25-11/FO/AUTOSAR_FO_PRS_SecOCProtocol.pdf
- ITU-T X.1381《Security guidelines for Ethernet-based in-vehicle networks》（2023-03；SecOC 基于对称密钥的消息认证码与新鲜度值防重放，可由 HSM 加速；车载以太网侧另有 TLS 1.2 及以上与 IPsec；密钥存储与硬件安全模块的作用）：https://www.itu.int/rec/dologin_pub.asp?lang=s&id=T-REC-X.1381-202303-I!!PDF-E&type=items
- CHARIN《Implementation Guide to Plug & Charge》v1.2（充电通信侧的 ISO 15118 安全机制：TLS 加密通道、基于证书的身份认证与签名，并指出建议至少使用 TLS 1.3）：https://www.charin.global/media/pages/technology/plug-charge/cd956082cc-1659354078/charin_implementation_guide_to_plug_and_charge_v1_2.pdf
