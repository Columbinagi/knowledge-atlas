## 624. 密封

- id: `motor-sealing`
- 主题: `t6`
- 英文名: Motor Sealing

### 你可能会说

> 电机「防水」到底靠哪几道防线？为什么轴承进水那么致命？

### 是什么

电机密封三条防线：轴伸处（油封/甩水环）、止口与端面（O 圈或密封胶）、接线盒（电缆格兰）——水最危险的入侵终点是轴承腔，润滑脂乳化从润滑问题升级为轴承报废。之所以按「三道」而不是「一道」布防，是因为水和潮气进机内有三个彼此独立的入口：沿旋转轴爬、从端盖与机座的接缝渗、顺电缆钻进接线盒；只封住其中两道，剩下那道仍能把轴承腔灌满。

### 别名

防护密封、轴封与静密封、防水结构、密封件布置

### 正文分点

#### 三道防线各管什么

轴伸是整台机器唯一「动」的界面，只能动密封。唇形油封（旋转轴唇形密封圈）靠唇口弹簧箍在轴上，径向过盈量典型 0.2–0.5 mm，靠这层过盈形成的接触带挡水；尺寸与公差按 GB/T 13871.1-2022《密封元件为弹性体材料的旋转轴唇形密封圈 第1部分：尺寸和公差》选，该标准等同采用 ISO 6194-1:2007。甩水环是随轴转的挡盘，靠离心力把沿轴爬来的水甩回外侧，非接触、无磨损，轴径大或转速高时优先。止口是端盖外圆插进机座内孔的圆柱配合面，属于静密封：O 形圈装在端盖外圆的沟槽里，靠压缩量封住接缝；O 圈尺寸按 GB/T 3452.1-2005《液压气动用 O 形橡胶密封圈 第1部分：尺寸系列及公差》，沟槽按 GB/T 3452.3-2005《液压气动用 O 形橡胶密封圈 沟槽尺寸》。接线盒是电缆入口：格兰压紧电缆护套、盒盖垫圈封盒体——进水高发位其实是这里，不是轴伸。

#### 水往哪走：沿轴爬与呼吸效应

轴转起来表面挂一层液膜，水靠毛细和表面张力沿轴向上爬；停机后机内温度下降形成负压，会把缝隙里的潮气吸回来（呼吸效应）。所以密封要挡两种水：外部喷淋进来的，和停机「吸」进来的。水一旦越过唇口，就顺着端盖内腔流到最低点——轴承腔。润滑脂遇水乳化，油膜承载能力归零，轴承在几百小时到几周内出现点蚀、剥落，噪声和温度一起上去。立式安装更危险：V3（轴伸朝上）时油封唇口朝天，水积在唇口外侧排不走，这正是立式电机上端要加防雨罩、挡水盘的原因（朝向见 [[horizontal-vs-vertical-mounting|卧式与立式安装]]）。第二条路径是从止口接缝进：O 圈漏装、扭曲，或沟槽有毛刺把 O 圈切伤，水就沿接缝直接渗到轴承腔和绕组端部。

#### 尺寸链：油封座与轴、O 圈与沟槽

油封寿命由四个界面量决定：轴径公差 h11、座孔 H8（典型配合，随厂家样本不同）、轴表面 Ra 0.2–0.8 μm、轴与座孔同轴度 ≤φ0.2 mm；轴伸跳动 ≤0.05 mm 是常见验收线，超了唇口会偏磨。轴表面硬度典型 ≥30 HRC，粉尘多的环境建议 45–60 HRC。轴上的螺旋磨削纹是隐形陷阱：纹路方向会把油或水往一侧「泵」，磨削方向必须与唇口回油方向一致，否则等于在轴上加了一台微型水泵。转速上限由唇口线速度决定：丁腈橡胶（NBR）油封典型 ≤12 m/s、氟橡胶（FKM）≤20 m/s，超限唇口温升陡增、寿命骤降。O 圈这边看三个数：压缩率 20%–30%、沟槽表面 Ra ≤1.6 μm、槽宽约为 O 圈截面直径的 1.1–1.2 倍；槽深和槽宽必须按标准或样本查，不许现场拿锉刀修。

#### 选型取舍

接触式油封对非接触迷宫或甩水环：前者能做到零可见泄漏，代价是摩擦生热、有许用线速度、唇口会磨损；后者几乎免维护、零磨损，但有间隙，只能挡水、挡不住压差和粉尘。取舍线大致是：轴径大、转速高、拆装难，用甩水环加迷宫；低速、要求严格防漏、维护方便，用唇形油封。静密封同理：O 圈可拆、可重复使用，但要求沟槽尺寸和压缩量到位；密封胶便宜、能填不规则缝隙，但不可拆，涂胶量靠人，拆开必须清胶重涂。还有一条硬矛盾：IP 越高、密封越严，散热越差——同一台电机从 IP55 升到 IP66，往往要降容或改成水冷（分级见 [[ip-ingress-protection|IP 防护等级]]，散热回路见 [[ic-cooling-codes|IC 冷却方式]]）。

#### 装配顺序与工艺坑

油封压装前给唇口涂润滑脂，轴端倒角并包一层薄膜或胶带，防止唇口被键槽、螺纹、毛刺翻边；压装用套筒压在外圈上，力不许经过唇口；唇口必须朝向被密封介质一侧，装反等于开了个单向阀。O 圈装配前查槽口去毛刺、涂脂，不许扭曲、不许过度拉伸；端盖螺栓按对角顺序分次拧到规定扭矩，别一次拧死。接线盒格兰先套电缆再拧紧，扭矩按样本（M20 典型 2.5–3.5 N·m，随厂家不同），电缆进盒前留一个向下的滴水弯，水顺弯滴走而不是顺电缆进盒。涂密封胶的面必须除油、干燥，胶线连续闭环，螺栓孔周围不许断胶。装配后按厂内规程做气密或水压抽检，别等现场冲洗才暴露。

#### 失效判据与现场排查

先看电：冲洗或雨淋后静置 24 h，用 500 V 兆欧表测 1 min，绝缘 <1 MΩ 判受潮、<0.5 MΩ 必须停机干燥（判据与 IP 卡一致）。再看脂：润滑脂由半透明变乳白、锥入度明显变软，含水率 >0.5% 即按进水处理（典型阈值，随脂种不同）；轴承温度比同工况历史值高 10 K 以上，或越过 95 ℃ 报警，是进水与缺脂的共同征兆。再看件：油封唇口磨亮、弹簧松弛、唇口有轴向划痕，说明轴面太糙或有硬颗粒；O 圈拆下后截面压扁不回弹（压缩永久变形 >25%，按 GB/T 7759.1-2015《硫化橡胶或热塑性橡胶 压缩永久变形的测定 第1部分：在常温及高温条件下》测）即判老化；格兰处电缆能被拉动超过 1 mm，说明没夹紧。排查顺序先静后动：先查接线盒格兰与止口 O 圈，再查轴封——轴封完好时，水多半是从别的门进来的（失效链见 [[bearing-failure-analysis|轴承失效分析]]）。

边界：本卡只讲密封布在哪、水往哪走、怎么选与怎么判；IP 等级的定义与试验方法归 [[ip-ingress-protection]]，轴承失效机理归 [[bearing-failure-analysis]]，橡胶材料与成型工艺归 t7，端盖与止口的配合公差归 [[spigot-fit-frame-end-bell|止口配合]]。

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="纵剖（示意）：轴伸端局部剖面，水沿轴爬向轴承腔，油封、止口 O 圈与接线盒格兰分别挡在三条路径上">
  <defs>
    <pattern id="pShaft" patternUnits="userSpaceOnUse" width="8" height="8">
      <rect width="8" height="8" fill="var(--surface)"/>
      <path d="M0 8 L8 0" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="pShield" patternUnits="userSpaceOnUse" width="7" height="7">
      <rect width="7" height="7" fill="var(--surface)"/>
      <path d="M0 0 L7 7" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="pFrame" patternUnits="userSpaceOnUse" width="11" height="11">
      <rect width="11" height="11" fill="var(--surface)"/>
      <path d="M0 0 L11 11" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="pBear" patternUnits="userSpaceOnUse" width="4" height="4">
      <rect width="4" height="4" fill="var(--surface)"/>
      <path d="M0 4 L4 0" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="36" y="106" width="304" height="28" fill="url(#pShaft)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="224" y="44" width="76" height="54" fill="url(#pShield)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="224" y="142" width="76" height="54" fill="url(#pShield)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="300" y="30" width="68" height="68" fill="url(#pFrame)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="300" y="142" width="68" height="68" fill="url(#pFrame)" stroke="var(--text-2)" stroke-width="1.6"/>
    <line x1="300" y1="44" x2="300" y2="98" stroke="var(--text-2)" stroke-width="2.4"/>
    <line x1="300" y1="142" x2="300" y2="196" stroke="var(--text-2)" stroke-width="2.4"/>

    <rect x="270" y="98" width="18" height="8" fill="none" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="2 2"/>
    <rect x="270" y="134" width="18" height="8" fill="none" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="2 2"/>
    <rect x="248" y="98" width="22" height="8" fill="url(#pBear)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="248" y="134" width="22" height="8" fill="url(#pBear)" stroke="var(--text-2)" stroke-width="1.2"/>

    <rect x="228" y="98" width="16" height="8" fill="var(--orange)"/>
    <rect x="228" y="134" width="16" height="8" fill="var(--orange)"/>
    <rect x="212" y="92" width="12" height="14" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="212" y="134" width="12" height="14" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1.2"/>

    <rect x="288" y="92" width="9" height="6" fill="var(--orange)"/>
    <rect x="288" y="142" width="9" height="6" fill="var(--orange)"/>

    <rect x="306" y="8" width="50" height="26" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="356" y="14" width="9" height="14" fill="var(--orange)"/>
    <line x1="365" y1="21" x2="386" y2="21" stroke="var(--gray-4)" stroke-width="3"/>

    <line x1="16" y1="120" x2="386" y2="120" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="12 3 2 3"/>

    <path d="M16 104 L206 104" fill="none" stroke="var(--orange)" stroke-width="1.3" stroke-dasharray="5 4"/>
    <path d="M210 104 l-9 -4 v8 z" fill="var(--orange)"/>

    <line x1="205" y1="20" x2="358" y2="21" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="266" y1="40" x2="292" y2="94" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="170" y1="50" x2="282" y2="102" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="62" y1="64" x2="120" y2="101" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="110" y1="164" x2="210" y2="147" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="106" y1="188" x2="230" y2="147" stroke="var(--gray-4)" stroke-width="1"/>

    <text x="140" y="16" fill="var(--text)">接线盒格兰</text>
    <text x="238" y="34" fill="var(--text)">止口O圈</text>
    <text x="120" y="46" fill="var(--text)">轴承腔</text>
    <text x="18" y="60" fill="var(--text)">水（虚线）</text>
    <text x="48" y="170" fill="var(--text)">甩水环</text>
    <text x="48" y="194" fill="var(--text)">油封</text>

    <text x="200" y="218" text-anchor="middle" fill="var(--text-2)">纵剖（示意）：水沿轴爬，油封与O圈挡在轴承腔外</text>
  </g>
</svg>
```

### 一句话

三道密封门逐层挡水，轴封里面就是轴承腔

### 使用场景
**什么时候用**
- 高湿、冲洗、户外环境的密封方案评审
- 排查轴承乳水失效时先查三道防线
- 制定维护周期里的密封件更换计划

**什么时候不用**
- IP 档位声明——去 IP 卡
- 立式布局差异——去卧立式卡
- 橡胶件材料工艺——去材料与工艺分册

### 主线位置
当前: 3
标题: 拆解部件
说明: 防护的执行层：三道防线布在哪、水从哪进

1. 认三防线 —— 轴伸、止口端面、接线盒
2. 记水路 —— 沿轴爬行、止于轴承腔
3. 会选件 —— 转速、温度、介质三要素
4. 抓判据 —— 潮气、出水、乳化、磨亮

### 容易混淆
- vs **IP 等级**：IP 是外壳能力的成绩单；密封是答卷的具体笔迹——目标与实现。
- vs **轴封与静密封**：轴封是动密封（有转速约束）；止口 O 圈是静密封——选型逻辑不同。
- vs **防护失效与轴承失效**：密封失效是因、轴承报废常是果——先查门再换轴承。

### 选择题
某冲洗环境电机多次出现轴承腔脂乳化，轴封完好，下一步最该检查的是？
- A. 接线盒格兰压紧与止口 O 圈状态
- B. 更换轴承型号
- C. 提高绕组绝缘等级
- D. 更换润滑脂品牌
答案: A
解析: 轴封完好时水的另一入口是接线盒与静密封接缝——格兰压不紧、O 圈老化都是常见入侵点；换轴承只治标。

### 接下来学什么
- [[ip-ingress-protection]] —— 防线要达到的档位目标
- [[bearing-failure-analysis]] —— 乳水轴承的失效痕迹

### 来源
- GB/T 4208-2017《外壳防护等级（IP代码）》：国家标准化管理委员会，2017（防水试验分级与密封部位的关系）
- IEC 60529:1989+AMD1:1999+AMD2:2013《外壳防护等级（IP代码）》：国际电工委员会，2013
- GB/T 13871.1-2022《密封元件为弹性体材料的旋转轴唇形密封圈 第1部分：尺寸和公差》：国家市场监督管理总局、国家标准化管理委员会，2022（等同采用 ISO 6194-1:2007）
- GB/T 3452.1-2005《液压气动用 O 形橡胶密封圈 第1部分：尺寸系列及公差》：国家质量监督检验检疫总局、国家标准化管理委员会，2005
- GB/T 3452.3-2005《液压气动用 O 形橡胶密封圈 沟槽尺寸》：国家质量监督检验检疫总局、国家标准化管理委员会，2005
- GB/T 7759.1-2015《硫化橡胶或热塑性橡胶 压缩永久变形的测定 第1部分：在常温及高温条件下》：国家质量监督检验检疫总局、国家标准化管理委员会，2015
