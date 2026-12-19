# 图鉴骨架（复制即用的空壳）

> **用途**：新建一部图鉴时，把这个目录整份复制到 `content/图鉴/<图鉴id>/`，改 6 处占位符就能跑通。
> **不要**在 `content/图鉴/` 下直接改本目录——它是模板，不是一部已注册的图鉴。

## 六处占位符（缺一处就跑不通）

| # | 位置 | 改成什么 |
|---|---|---|
| 1 | `站点配置.js` → `brandName` / `pageTitle` | 本部图鉴的中文全称 |
| 2 | `站点配置.js` → `brandShort` / `brandTagline` / `brandNameEn` / `pageTitleEn` | 简称、副标题、英文名 |
| 3 | `站点配置.js` → `outFile` | 产物文件名，如 `示例图鉴.html`（不写则取 `brandName + .html`） |
| 4 | `站点配置.js` → `TOPICS` / `CATEGORIES` / `DEFAULT_TOPIC` | 本部的主题表与分类表（`code` 两位数字，01 起） |
| 5 | `词条清单.md` → 表里的 `<代号>` | 本部图鉴代号（`图鉴清单.json` 里注册的 `code`） |
| 6 | `content/图鉴清单.json` | 登记本部：`id` / `code` / `contentRoot` / `color` / `mark` |

## 四步验收

```bash
# 1. 注册后先拼合，确认能出产物（产物名 = outFile）
node engineering/拼合.mjs
ls dist/

# 2. 严格校验：必须 0 失败 0 未验
#    浏览器按候选路径自动找（Windows / macOS 都列了）；找不到时再设 JC_CHROME=<浏览器可执行文件路径>
node engineering/校验.mjs --strict

# 3. 体检：中英各满档
node engineering/体检.mjs
node engineering/体检.mjs --lang=en

# 4. 回归：全部通过
node engineering/回归.mjs
```

## 建完之后

1. 在 `docs/新增图鉴作业指导书.md` 的验收勾选表上逐项打勾；
2. 把示例卡换成本部第一张真卡（清单、卡片、编号三处同步改）；
3. 回主对话报备：哪部、改了什么、四闸结果。
