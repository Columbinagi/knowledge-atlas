# publish/ · 发布记录

> 本目录只存**发布记录**，供追溯。
> **2026-12-16 起**：`release/` 目录已按使用者决定删除；现行只走 Trae 线（站点 `knowledge-atlas`，公开，`https://knowledge-atlas-hub.traesite.cn/`），上传产物为 `dist-online/`，发布记录即本表；WorkBuddy 线暂停。
>
> **命名口径（2026-11-21）**：产品现名《知识图鉴》（多部合集）；下表历史行中的「新能源汽车知识图鉴」是单部时期的名称，保留不改写。

每次发布追加一行：

| 日期 | 版本 | 产物 SHA256（前 16） | 字节 | 结果 | 备注 |
|---|---|---|---|---|---|
| 2027-01-01 · v1.13.1 维护发布 | v1.13.1（维护与稳定性 · Trae 线） | 01512E98C9C128A8 | 45,786,953（31 文件；入口 index.html 787,950 B） | 成功 | tag `v1.13.1` 指向 `main` 提交 `5b039c9`；站点 `knowledge-atlas`（ID `37p36q6gadr3oarrr5i`，公开）、URL 不变、部署 ID `dep_6b379aa93168a30370fa66de`（20:23 完成，succeeded）；线上入口逐字节同本地（SHA256 `01512E98C9C128A86C7B95833A6D157ECFF4764A2EBAE36C1C8B59B0639DC7B9`）、根链接 200；本版为 T44 构建与门禁解耦后的首个发布，更新日志改为直接读内容源生成（245 条），卡片内容无变化；未改口径、未新建站点 |
| 2026-12-31 | v1.12.1（体验补齐前基线 · Trae 线） | EF56208272506C03 | 45,669,121（31 文件；入口 index.html 704,772 B） | 成功 | 站点与 URL 不变，部署 ID `dep_6b34e80adc1aba02577675dd`；线上入口 SHA256 前16 `EF56208272506C03`，与 tag `v1.12.1`（提交 `2d33bb3`）产物一致；本行按实际线上状态补记 |
| 2026-12-20 · v1.11.0 正式发布 | v1.11.0（双语收缩 · Trae 线） | 062359F0604F5788 | 45,656,545（31 文件；入口 index.html 693,290 B） | 成功 | 使用者 2026-12-20 授权发布 tag `v1.11.0`；站点 `knowledge-atlas`（ID `37p36q6gadr3oarrr5i`，公开）、URL `https://knowledge-atlas-hub.traesite.cn/` 不变、部署 ID `dep_6b27f5baf52adf3dbf92e4bd`（static-web，execution-config `{}`，终态 succeeded，截图已刷新）；源为 tag `v1.11.0` 指向的 `main` 提交 `8c6c0ead8a1a4f6cccea9eb6cc866fcc7e24d5e`（拉取后 HEAD 与 tag 指向同一提交）；汇总→拼合×2 一致（dist 28,337,611 B／`FC88F868720C3B82…`）→线上构建 31 文件／45,656,545 B（入口 index.html 693,290 B／SHA256 `062359F0604F5788A07B8F0B76F978282303EB8F09063726099EE20FA5897B24`）→线上校验 54/54；发布后核对全过：根链接 200、入口 SHA256 与字节同本地、31/31 文件线上 SHA256 同本地、英文页顶部显示「英文内容截至 2026-12-20，部分板块仅中文」、英文界面技术要求整块中文并标「该板块仅中文」（抽检 mat 301）、中英文搜索「未注公差」各 167 条、控制台 0 错误 0 异常 0 失败请求、外部请求 0；未改内容、未改版本号、未新建 tag |
| 2026-12-16 · T6 正式发布 | 线上目录版（Trae 线） | E5B7484D5EA1955C | 45,665,621（32 文件；入口 index.html 668,405 B） | 成功 | 使用者 2026-12-16 放行「先上线这一版吧」；正式发布版与下行 2026-12-16（晚）为同一产物（部署 `dep_6b2280f7f2d25d6b20224d07`）；四项线上核对全过：32/32 文件线上 SHA256 与字节同本地、根链接直达首页且进图鉴／换主题／开卡／中英切换／更新日志中英 232 条正常、控制台 0 错误、外部请求 0；分享链接 `https://knowledge-atlas-hub.traesite.cn/`（公开）；`release/知识图鉴.html` 已同步为 `dist/知识图鉴.html`（45,917,907 B／`0C15AA4265FDE2F0…`），按 §2-11 由更新工程师放行后复制，使用者无需手动；WorkBuddy 线暂停 |
| 2026-12-16（晚） | T26 演练续（更新日志书面语审校后重发；未发布定版） | E5B7484D5EA1955C | 45,665,621（32 文件；入口 index.html 668,405 B） | 成功 | 站点 `knowledge-atlas`（ID `37p36q6gadr3oarrr5i`，公开）、URL `https://knowledge-atlas-hub.traesite.cn/`、部署 ID `dep_6b2280f7f2d25d6b20224d07`（static-web，execution-config `{}`，终态 succeeded，7 s，截图已刷新）；更新日志 7 份源日志＋英文镜像 232 条完成书面语审校（结构／日期／记录／事实／数字不变），汇总→拼合×2 一致（dist 45,917,907 B／`0C15AA42…`）→线上构建 32 文件／45,665,621 B→严格校验 exit 0、线上校验 55/55、线上回归 15/15；四项核对：32/32 文件线上 SHA256 与字节同本地、根链接／进图鉴／换主题／开卡／中英切换／更新日志页正常且中英各 232 条新措辞生效、控制台 0 错误、外部请求 0；界面合理性实测 10 项全 PASS；T6 未放行、`release/` 未动 |
| 2026-12-16 | T26 演练（线上目录版首次 Trae 多文件部署；未发布定版） | F3A9D5CA01DE4815 | 45,649,962（32 文件；入口 index.html 668,405 B） | 成功 | 站点 `knowledge-atlas`（ID `37p36q6gadr3oarrr5i`，公开）、URL `https://knowledge-atlas-hub.traesite.cn/`、部署 ID `dep_6b226fa8970b8fdc8cd78c2b`（static-web，execution-config `{}`，终态 succeeded，7 s，截图已刷新）；**四项核对全过**：① 32/32 文件线上 SHA256 与字节逐项同本地（合计 45,649,962 B，与平台 assets_size_bytes 一致）；② 根链接 200 直达首页「知识图鉴 · 选一部开始」，进图鉴→中英往返→换部→换主题各点一次正常，无「载入失败／分块未加载／长度不符」；③ 控制台 0 错误 0 异常 0 失败请求；④ 外部请求 0（全部同源 `knowledge-atlas-hub.traesite.cn`）。平台实测：无压缩（无 content-encoding，encodedBodySize=decodedBodySize，`curl --compressed` 实得＝content-length）；根 `cache-control: private, max-age=0, must-revalidate`（CDN MISS），分块 `public, max-age=0, s-maxage=120, must-revalidate`（命中 CDN HIT/age≈104）；首屏实际字节：zh 最重 mat.t1 4,951,291 B（wire 4,952,191）、en 最重 mat.t1 5,398,047 B（wire 5,398,947，与本地一致、≤5.5 MiB 余 369,121）；400 kbps Edge CDP 节流模拟：首页 13.8 s／进 mat 48.8 s／切 t3 16.8 s 正常；Firefox／Safari／iOS／真机触屏未验（本机仅 Edge＋Safari 未开远程自动化、无 Xcode 模拟器与触屏设备）；完整证据 `docs/plans/2026-12-16-T26-Trae多文件部署演练-执行报告.md`；**T6 正式发布未放行，`release/` 未动** |
| 2026-12-11 | v1.9.0（五部合集首次上线 · Trae 线） | 5376ECADE357EB19 | 45,875,671 | 成功 | Trae 站点 ID `37p36q6gadr3oarrr5i`（公开）、URL `https://knowledge-atlas-hub.traesite.cn/`（2026-12-11 晚由使用者把前缀从随机串改为 `knowledge-atlas-hub`，旧前缀已 404）、部署 ID `dep_6b1bd30064b6d5b04d3bede5`；**四项核对全过（改前缀后复测仍全过）**：线上下载 SHA256 与 `dist` 逐字节一致、根链接 200 直达（页面标题「知识图鉴 · 选一部开始」）、控制台 0 错误 0 异常、外部请求 0；线上冷开约 73 s（45.9 MB 体积所致）；平台自动截图因加载超时失败，部署本身成功（站点卡片无预览图即此因） |
| 2026-11-13 | 示例包 v0.1.2 | bb2822e908074598 | 249,538 | 成功 | 文档口径改为 A（自留改动 B6–B23、**本项目即权威，无上游**）；`收录草稿.mjs` 去指纹，与主项目逐字节同源；`main` = `1ea567c`，tag/Release `v0.1.2`；资产 `knowledge-atlas-template-demo-v0.1.2.zip`；包内拼合产物 `知识图鉴模板.html`、SHA `b8d54a37…`，与 v0.1.0/v0.1.1 同字节 |
| 2026-11-12 | 示例包 v0.1.1 | 85a84db7857faf7b | 249,569 | 成功 | 换引擎不换内容；`main` = `c794b37`，tag/Release `v0.1.1`；资产 `knowledge-atlas-template-demo-v0.1.1.zip`；**包内拼合产物名为「知识图鉴模板.html」**（本轮新判据）；项目经理下载解压复核：8 脚本与主项目逐字节同源、严格校验 0 失败 0 未验 |
| 2026-11-12 | 示例包 v0.1.0 | a8299ce5c0c41412 | 249,029 | 成功 | 开源仓 https://github.com/Columbinagi/knowledge-atlas ，tag/Release `v0.1.0` 指向 `c2370fc`；资产 `knowledge-atlas-template-demo-v0.1.0.zip`（中文名放 label）；四项自检通过，项目经理独立复核一致 |
| 2026-11-12 | v1.4.0（同字节重发） | 7591C50977F9F33C | 5,323,602 | 成功 | **迁入新根后首次发布链路验证**：更新工程师（子 Agent）覆盖发布、appId 复用、链接不变；四项核对全过；平台零注入 |
| 2026-11-08 | v1.4.0 | 7591C50977F9F33C | 5,323,602 | 成功 | 迁移前最后一次发布 |

> **2026-11-12 起访问方式变更**：裸域名 `https://nev-knowledge-atlas.app.workbuddy.host/` 直接访问返回 **403「链接不完整」**；对外分享须用 `https://nev-knowledge-atlas.app.workbuddy.host/?sharecode=LA535KV76P`。sharecode 校验后会下发 cookie，页面内跳转与资源凭该 cookie 放行。sharecode 是否随下次发布轮换未知，发布后以工具返回值为准。

## 双渠道（2026-12-11 使用者定）

> **2026-12-16 变更**：WorkBuddy 线暂停、`release/` 已删除；现行只走 Trae 线（从 `dist-online/` 复制到系统临时源目录 `public/` 上传）。下表与下方实测保留为 2026-12-11 历史记录。

发布线两条，**每次发布前先问使用者发哪条**（或两条都发），各记一条上表记录。

| 项 | WorkBuddy 线（现有） | Trae 线（新增） |
|---|---|---|
| 入口 | `release/知识图鉴.html`（绑定在根目录 `.wbapp_*.genie`） | 临时源目录里的 `public/index.html`（必须叫这个名） |
| 平台产物 | appId `wbapp_vuNujzjSatltEbYiZACxE2` ＋ 固定域名 ＋ sharecode，**链接不变** | 新建站点 ＋ 独立 URL |
| 体积上限 | 64 MiB（已用 68.4%） | 50 MiB（本版 43.75 MiB） |
| 在哪操作 | 回 WorkBuddy 客户端、从根目录发起 | 在 Trae 里用 `trae-deploy` 发 |
| 碰不碰 `release/` | 是——放行后复制进 `release/` 再发 | **不碰**——从 `dist` 复制到系统临时目录上传 |

实测（2026-12-11）：Trae 账号站点数 0，与现有 WorkBuddy 站点无任何关系；WorkBuddy 的发布工具在 Trae 会话里查不到，两条线操作入口不在一处，「两条都发」需要跑两次。**可见性：使用者 2026-12-11 明确要公开**——Trae 线发布时须显式指定公开（默认是「仅自己可见」）；WorkBuddy 线本来就是公开分享链接。**Trae 站点名定为 `knowledge-atlas`**（使用者 2026-12-11 选）。**站点已建并完成首次部署（2026-12-11）**：ID `37p36q6gadr3oarrr5i`、公开可见、四项核对通过（记录见上表）。网址前缀现为 `knowledge-atlas-hub`（2026-12-11 使用者界面改定；旧随机前缀 `37p36q6gadr3oarrr5i` 已 404，改前缀不重新部署、站点 ID 不变）。**前缀可在 Trae 界面里自定义**，命令行工具没有这个参数；候选是否被占，可用 `curl` 探 `https://<前缀>.traesite.cn/`——200 已被占、404 可用。
