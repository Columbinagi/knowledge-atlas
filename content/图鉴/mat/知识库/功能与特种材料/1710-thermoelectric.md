## 1710. 热电材料

- id: `thermoelectric`
- 主题: `t7`
- 英文名: Thermoelectric material

### 是什么
热电材料是能把温差直接换成电（塞贝克效应）、反之用电把热搬走（珀尔帖效应）的半导体材料——一台没有运动部件的「固态热机」，激光器温控制冷片与深空探测器电源都靠它。它不靠燃烧也不靠压缩，只靠载流子把热从一端搬到另一端，所以响应快、无振动、可逆：同一块器件换个电流方向，就能从制冷切到加热。代价是转换效率低，发电与制冷都挤在个位数百分比，注定只做「别的方案都进不去」的小众活。工程上按温度段分成碲化段分成碲化铋、碲化铅、硅锗三个家族。

### 别名
温差电材料、TE 材料、Bi2Te3 系、制冷片材料

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="热电材料示意：P、N 半导体腿夹在冷热两板之间，温差直接发电（塞贝克）、通电反向搬热（珀尔帖）；ZT 性能指数受塞贝克、电导、热导三角矛盾牵制，室温碲化铋、中温碲化铅、高温硅锗三家族"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">热电：温差 ↔ 电的双向固态热机</text><rect x="30" y="22" width="28" height="13" rx="3" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="44" y="32" text-anchor="middle" font-size="12" fill="var(--text-2)">I</text><path d="M70 51 L44 51 L44 35" stroke="var(--border)" fill="none" stroke-width="1.5"/><rect x="70" y="44" width="110" height="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="125" y="54" text-anchor="middle" font-size="12" fill="var(--text-2)">冷面·吸热</text><rect x="84" y="58" width="28" height="44" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="98" y="84" text-anchor="middle" font-size="12" fill="var(--on-brand)">P</text><rect x="138" y="58" width="28" height="44" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="152" y="84" text-anchor="middle" font-size="12" fill="var(--text-2)">N</text><rect x="70" y="102" width="110" height="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="125" y="112" text-anchor="middle" font-size="12" fill="var(--text-2)">热面·放热</text><line x1="125" y1="96" x2="125" y2="68" stroke="var(--orange)" stroke-width="2"/><polygon points="121,72 129,72 125,63" fill="var(--orange)"/><text x="110" y="70" text-anchor="end" font-size="12" fill="var(--orange)">搬热</text><rect x="210" y="40" width="176" height="34" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="298" y="55" text-anchor="middle" font-size="12" fill="var(--text-2)">发电·Seebeck：温差→电压</text><text x="298" y="69" text-anchor="middle" font-size="12" fill="var(--text-3)">废热发电·深空 RTG 电源</text><rect x="210" y="84" width="176" height="34" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="298" y="99" text-anchor="middle" font-size="12" fill="var(--text-2)">制冷·Peltier：通电搬热</text><text x="298" y="113" text-anchor="middle" font-size="12" fill="var(--text-3)">激光器恒温·车载冰箱</text><text x="200" y="146" text-anchor="middle" font-size="12" fill="var(--text-2)">ZT = S²σT/κ——塞贝克与电导要大、热导要低的三角矛盾</text><text x="200" y="163" text-anchor="middle" font-size="12" fill="var(--text-3)">三个温度段三个家族：室温 Bi2Te3·中温 PbTe·高温 SiGe</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">无运动件·控温到 0.01°C——效率低但精密场合没得挑</text></svg>
```

### 一句话
P、N 半导体腿夹在冷热两板之间：温差直接发电（塞贝克）、通电反向把热搬走（珀尔帖）——同一块器件换电流方向就换角色；ZT 指数被塞贝克、电导、热导的三角矛盾压着，效率虽只有个位数，却换来无运动件与 0.01°C 级控温。

### 演示注解
看图：左侧器件剖面上橙色箭头是热量的搬运方向、顶部 I 是电流入口；右侧两个盒子给出同一器件的两种姿势，底行交代 ZT 与三个温度段的家族分工。

### 正文分点
#### 一个公式决定所有取舍
ZT = S²σT/κ 是唯一要盯的指标：塞贝克系数 S 给发电电压、电导率 σ 让电流流得动、热导率 κ 越小冷热两端越难短路——三个参数在分子分母上互相打架，这就是热电的「三角矛盾」。真正的突破口在晶格热导：纳米化、声子散射、多相复合都把 κ 往下压，ZT 从 1 爬到 1.5–2 档已是三十年积累。效率天花板却很低：发电与制冷两侧的转换效率只有 5–8%，同样的温差交给压缩机与朗肯循环能高一个量级——所以热电从不拼效率，拼的是「别的都没有」。

#### 三个温度段三个家族
材料家族按温度段分工，不能互相顶替。室温段 Bi2Te3 碲化铋一家独大：CPU 制冷片、车载冰箱、激光器温控全靠它。中温段是 PbTe 碲化铅类，工业余热回收的主力，但含铅，环保与成本都受限制。高温段是 SiGe 硅锗合金：旅行者号与深空探测器上的放射性同位素温差电源用它跑了几十年，靠的就是无运动件、免维护。拿碲化铋去接数百摄氏度的热源，材料本身先退化，选材先选温区而不是先选牌号。

#### 落地姿势
热电件的价值在「无运动件、无制冷剂、毫秒级响应、可以精确到 0.01°C 控温」——效率低但别处没得挑的场合才是主场：激光器恒温、DNA 扩增仪升降温、光纤与光模块的点温控制、精密仪器局部恒温；发电侧则是深空 RTG 与工业余热的示范性回收。这类应用单件功率不大，但要求长期无人值守、零振动、零维护，正好落在热电的长板上。反过来，压缩机与电热丝在各自领域依旧碾压：做大功率制冷或大温差发电，效率与成本的账过不了关。

#### 怎么选与产业现实
选型先问四件事：热流多大（决定器件面积与级数）、温差多少（决定材料家族）、允许的功耗与散热（制冷片自己也要散热，热端压不住就白搭）、寿命与温度循环。产业侧，碲化铋路线成熟但碲资源有限、成本对用量敏感；效率提升更多靠结构优化与界面工艺，而非换新牌号；柔性可穿戴热电是近年热点，多数仍在示范阶段。「ZT 报得漂亮」的实验室样品很多，能做成可靠器件的材料很少——看器件数据表比看论文曲线靠谱。

### 使用场景
**什么时候用**

- 精密点温控制冷（激光器、光学器件）、无供电环境的废热发电、深空 RTG
- 激光器、DNA 扩增仪、光模块的恒温与升降温控制
- 深空探测与远地无人站的免维护电源（放射性同位素温差电源）
- 可穿戴与柔性热电、微小温差能量采集（示范与研发阶段）

**什么时候不用**

- 大功率制冷或大温差发电——效率与成本都过不了关
- 需要高能效比（COP）的家用制冷——压缩机碾压

### 容易混淆
- vs **压缩机制冷**：效率差一个量级，但无振动、无氟利昂、能精准到小数点后两位——小型与精密场合的分工。
- vs **电热丝**：电热丝是纯耗散发热；热电器件是可逆效应——同一块器件换电流方向就能从制冷变加热。
- vs **热电偶测温**：热电偶与热电器件是同一套塞贝克效应，但热电偶只取毫伏级信号做测温、不搬热量；热电器件要的是功率与热流——「测」与「用」两回事。

### 选择题
激光二极管温控普遍用热电制冷片（TEC）而不是小型压缩机，决定性理由是？
- A. 无振动、响应毫秒级、控温精度可达 0.01°C
- B. 效率更高
- C. 更便宜
- D. 功率更大

答案: A

解析: 激光波长对温度极敏感，振动与温度波动都致命；TEC 无运动部件、响应快、可闭环到毫开尔文级——效率低这个缺点在小功率下无所谓。

### 接下来学什么
- [[superconductor]] —— 电气损耗问题的另一极
- [[pcm]] —— 被动削峰的热管理搭档

### 来源
- ZT 约 1.5–2、制冷效率 5–8% 为热电领域通用口径（截至 2026 年 10 月）
- Bi2Te3 室温段主导、SiGe 深空应用为行业共识（RTG 实例：旅行者号）
