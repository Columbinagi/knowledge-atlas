## 005. 整车与平台

- id: `vehicle-platform`
- 主题: `t1`
- 英文名: Vehicle & Platform

### 你可能会说

> 一辆电动车到底由哪些部分组成？「平台」又是什么意思？

### 是什么

认知层的入口主题：把一辆车拆成看得见的几大系统，再看车厂怎么用「平台」让多个车型共用零件——先有这张图，后面的零件才有地方挂。

### 详解

- 这是一条主题导言，不是技术词条：只说明这一块讲什么、现在什么状态。
- 目前状态（2026-09-26）：三批共 12 条已全部上线，本主题收官。

### 先知道

- 无

### 别名

整车、平台

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="流程视图：整车按系统拆块，平台共用硬点与三电布置，再派生多款车型。"><defs><marker id="mk-vehicle-platform-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-vehicle-platform-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-vehicle-platform-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-vehicle-platform-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-vehicle-platform-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-vehicle-platform-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><text x="133" y="50" font-size="12" text-anchor="middle" fill="var(--text-3)">拆成系统</text><rect x="20" y="64" width="96" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="91.55" text-anchor="middle" fill="var(--text-2)">整车</text><rect x="152" y="64" width="96" height="46" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="91.55" text-anchor="middle" fill="var(--on-brand)">平台</text><rect x="284" y="64" width="96" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="332" y="91.55" text-anchor="middle" fill="var(--text-2)">多车型</text><line x1="116" y1="87" x2="150" y2="87" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-vehicle-platform-b)"/><line x1="248" y1="87" x2="282" y2="87" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-vehicle-platform-b)"/><line x1="200" y1="112" x2="104" y2="148" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-vehicle-platform-b)"/><line x1="200" y1="112" x2="200" y2="148" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-vehicle-platform-b)"/><line x1="200" y1="112" x2="296" y2="148" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-vehicle-platform-b)"/><rect x="72" y="150" width="64" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="104" y="169.55" text-anchor="middle" fill="var(--text-2)">车型 A</text><rect x="168" y="150" width="64" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="200" y="169.55" text-anchor="middle" fill="var(--text-2)">车型 B</text><rect x="264" y="150" width="64" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="296" y="169.55" text-anchor="middle" fill="var(--text-2)">车型 C</text></g></svg>
```

### 一句话

平台共用四组硬点、白车身大件与三电布置，再派生多款车型；只共用一段地板算同架构、不算同平台。


### 演示注解


图注：流程视图——平台共用硬点与三电布置，派生多款车型。

示意图：盒子只标层级关系，不代表实际系统与车型数量；平台共用件的具体清单以平台件清单为准。

### 正文分点

#### 这一块讲什么

已上线三批共 12 条（2026-09-26 收官）：整车构成 → 动力形式 → 整车平台 → 滑板底盘 → 车型分级 → 风阻系数 → 整车质量 → 整车开发流程 → 车身结构 → 一体化压铸 → 整车安全 → 碰撞测试与安全评级——从「一辆车拆成哪几块」讲到「什么阶段定什么」，再讲到「车身怎么搭、安全怎么测」。

#### 为什么先读这个主题

整车与平台是三层里的第一层第一站：先把「一辆车」立起来，后面的电池、电机、电控才有地方挂。判断读没读进去，只看一个问题——能不能回答「这个零件装在哪、归哪块管」。回答不了，说明地图还没建立，先别急着背参数。本主题的 12 条按「拆块 → 选动力形式 → 搭平台 → 调节属性 → 走开发流程 → 造车身 → 验安全」排下来，是一条从「看得见」到「造得出」再到「证得明」的链，不是并列知识点。

#### 关键数字与标准地基

平台最后都要落到尺寸和质量上，几条地基先记住：

- 外廓上限：GB 1589-2016《汽车、挂车及汽车列车外廓尺寸、轴荷及质量限值》规定车辆外廓尺寸的最大限值，其中车宽不超过 2550 mm、车高不超过 4000 mm（不计后视镜等该标准允许不计入的装置）。这两个数是一台车「能做多宽、多高」的法规天花板，也间接决定电池包最多能铺多宽。
- 分类口径：GB/T 3730.1-2022《汽车、挂车及汽车列车 术语和定义》给汽车分类与通用定义，GB/T 19596-2017《电动汽车术语》给电动汽车特有的整车、电池、电机与充电术语。两条合起来，才回答得了「算不算同一类车、算不算同一种平台」。
- 质量口径：整备质量、最大允许总质量这类词按 GB/T 3730.2《汽车和挂车的术语及其定义 车辆质量》读——同一个「车重」在申报、宣传和试验里可能指不同的质量状态，不换算就横向对比会出错。
- 电池安全地基：电池包怎么布置、底部要不要为碰撞留空间，最终受 GB 38031-2025《电动汽车用动力蓄电池安全要求》约束；平台设计里「电池包离地间隙」不是造型问题，而是安全与通过性的交集。

#### 尺寸链：从外廓限值到安装点

平台共用的本质，是共用一条尺寸链：外廓限值（车宽 2550 mm、车高 4000 mm）→ 车宽与车高 → 轮距与轴距 → 硬点（悬置安装点、副车架安装点、转向器安装点、减振器上支撑点）→ 安装孔与公差 → 装配与四轮定位。链上任何一环改动都会往下游传：轴距加长，硬点跟着移，传动轴夹角、悬架杆件长度、线束走向全部要重算。所以「同平台」不是「看起来像」，而是这条链上的关键硬点是否共用。

#### 同平台的四个判据

判断两款车是不是真的同平台，按这四个问题依次问，比看宣传词可靠：

- 轴距是否在同一带？同一平台通常覆盖一个轴距带，跨带越远，硬点改得越多。
- 硬点是否共用？悬置、副车架、转向器、减振器上支撑这四组安装点共用，才算共用骨架。
- 白车身是否共用？侧围、地板总成、前围这类大件共用，才算共用车身结构；只共用几个支架不算。
- 三电布置是否共用？电池包安装点、电驱悬置点共用，才谈得上共用平台的三电。

四项只对上一两项的，更准确的说法是「同架构」或「同族」，不是同平台。

#### 常见误判与失效判据

- 把「同平台」当「同底盘」。现象：两台车宣传同平台，开起来的底盘质感完全不同。判据：查四组硬点与白车身大件是否共用；只共用一段地板，判为同架构而非同平台。处置：看平台件清单，不看宣传稿。
- 轴距加长后传动轴夹角超限。现象：起步或急加速时车身抖动、万向节处异响，车速越高越明显。判据：万向节工作角超过约 3°（典型设计限值，随厂家与布置不同）时传动不等速明显，举升后传动轴有明显摆动或油封渗油。处置：改硬点，或把传动轴分两段，不在总装线上靠垫片凑。
- 跨车型借件把尺寸链累加。现象：方向盘偏、轮胎偏磨，四轮定位调完仍跑偏。判据：前束左右差超过 0.3°（典型值，随厂家不同），且调转向拉杆无法同时满足两侧时，先查副车架安装点位置，而不是先换轮胎。处置：平台开发阶段重算安装点公差链，改型时按图纸重算，不现场硬凑。

#### 本主题怎么读

先读本条建立地图，再按卡号顺序走；读到「平台与底盘」那张时，回来对一遍「尺寸链」与「四个判据」，两处能对上就说明地图和零件接上了。主题内的阅读顺序以卡号为准，每条末尾的「接下来学什么」只是建议去向。

### 接下来学什么

- [[vehicle-systems]] —— 本主题第一条：整车构成，从这里开始
- [[start-here]] —— 图鉴总览：三层九主题与当前覆盖情况

### 来源

- GB 1589-2016《汽车、挂车及汽车列车外廓尺寸、轴荷及质量限值》：外廓尺寸限值的引用基准
- GB/T 3730.2《汽车和挂车的术语及其定义 车辆质量》：整备质量与最大允许总质量等质量口径的引用基准
