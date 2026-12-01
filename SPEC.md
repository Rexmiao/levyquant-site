# Lévy Quant 总站规格

更新：2026-11-28。状态：**已发布并在线上核对，<https://levyquant.ai/>**（2026-11-28，源码仓库 `Rexmiao/levyquant-site`，证书已签发，强制 HTTPS 已开，`www` 跳转到根域名）。总站目前只做一个主页面。

## 定位

Lévy Quant 是公益性质（开放、非商业）的量化研究平台，公开分享研究、交易策略、教学内容、量化系统和笔记。目前成员只有 Rexy (Runtian) Miao 一人，版式按多人设计。

- 显示名写作 **Lévy Quant**（两个词，é 带重音；用户 2026-11-28 要求，个人站与日报同步）；网址、域名、仓库名和代码里用 ASCII `levyquant`。
- 对外措辞用"open / non-commercial"，不写"non-profit organization"，除非已注册为非营利机构。
- 每页页脚保留"仅供研究与教育，非投资建议"的声明。
- 不得按国家或地区屏蔽、拦截或跳转访客，中国大陆访问照常开放（用户 2026-11-29 要求）。

## 域名与托管

总站用根域名 `levyquant.ai`，`www` 跳转到根域名。各产品留在自己的子域名，总站只做介绍和跳转。

| 地址 | 内容 | 托管 | 状态（2026-11-28 查 Cloudflare） |
| --- | --- | --- | --- |
| `levyquant.ai` | 总站 | GitHub Pages（`Rexmiao/levyquant-site`，`main` 分支 `/docs`） | 2026-11-28 已加四条 A 记录；`www` CNAME 指向 `rexmiao.github.io` |
| `rexy.levyquant.ai` | 个人主页 | GitHub Pages | 已上线 |
| `daily.levyquant.ai` | 每日日报 | Hugging Face Space `levyquant-digest` | 已上线 |
| `alphalab.levyquant.ai` | Alpha Lab | Hugging Face Space `alpha-trading-lab` | 已上线 |
| `volatility.levyquant.ai` | Lévy Volatility Lab | Hugging Face Space `levy-volatility-lab` | 已上线 |
| `trading.levyquant.ai` | 交易系统下单台演示 | Hugging Face 静态 Space `levyquant-trading` | 2026-11-28 已上线 |
| `option-chain-watcher.levyquant.ai` | PCR Market Watch | Hugging Face Space `pcr-market-watch` | 已上线（用户选定此域名，不是 pcr. 或 optionwatch.）；2026-11-28 核对数据接口全部 200，总站卡片已链接 |
| `research.levyquant.ai` | Research Desk（研究台） | Hugging Face 静态 Space `levyquant-research-desk` | 2026-11-29 已上线；只供阅读的研究笔记站，分“定性研究”和“财报与行业研究”两栏，不能发起查询、不下单。总站卡片 2026-11-29 加入（用户同意），措辞不得写成投资建议或交易工具 |
| — | 交易系统（LevyQuant Trading System） | 用户本机运行，连接 moomoo 模拟账户 | 无网址；开源仓库 <https://github.com/Rexmiao/levyquant-trading>（MIT，2026-11-28 公开）；演示页 <https://trading.levyquant.ai/>（Hugging Face 静态 Space `Rexymiao/levyquant-trading`，在浏览器里用虚构价格运行下单规则，无券商、账户或行情数据；用户 2026-11-28 选定子域名，CNAME 由交易系统会话添加）。卡片有"GitHub 源码"和"下单台与终端演示"两个链接（演示页 2026-11-28 加了浏览器内命令行终端；本机的 ui 控制面板只在 127.0.0.1 运行，不得写成在线功能），并注明演示不是交易记录。卡片只写"仅模拟盘、未实现实盘"，以及公开 `docs/VALIDATION.md` 已记录的模拟账户进展（2026-11-30 更新：首个完整模拟交易时段、一笔定时限价单由模拟盘成交、尚无卖出和止损触发；当天新增持仓止损、定时下单、报价记录、每日复盘、成交质量分析）；未推送公开的功能（如实盘只读通路、期权报价记录）不写；不得写成实盘或盈利系统；CI 结果出来前不加测试徽章 |

发布步骤（2026-11-28 经用户确认后按此顺序执行）：

1. 源码放在公开仓库 `Rexmiao/levyquant-site`，网页文件在 `docs/`，Pages 发布源设为 `main` 分支的 `/docs`。`README.md` 和本规格在仓库根目录，不会出现在网站上。
2. 先在仓库 Pages 设置里填自定义域名 `levyquant.ai`，并在 `docs/` 提交内容为 `levyquant.ai` 的 `CNAME` 文件。先在 GitHub 认领域名再改 DNS，避免域名被别人的 Pages 站点占用。
3. 再用 `cf` CLI 在 Cloudflare 给根域名加 DNS-only 的四条 A 记录（185.199.108.153 至 185.199.111.153，执行前对照 GitHub 文档核对），`www` 加 CNAME 指向 `rexmiao.github.io`。证书签发后打开强制 HTTPS。
4. 线上逐页核对后才算发布完成。

## 栏目

| 栏目 | 内容 | 现有可归入的内容 |
| --- | --- | --- |
| Research 研究 | 成型的研究长文 | Lévy/OU 波动率与美股对比、数据与方法、Data Sources & Research Workflow |
| Strategies 策略 | 思路、结果、完整代码和参数 | GEX / Max Pain 框架、Alpha Lab 五分钟支撑阻力规则 |
| Learn 教学 | 按学习路径排序 | Alpha Lab 训练指南，2026-11-28 起在 Research Lab 内：<https://alphalab.levyquant.ai/?view=guide>；"教学"卡片链接到这里 |
| Systems 系统 | 工具、架构、源码 | 每日日报、Alpha Lab、交易系统、Lévy Volatility Lab、PCR Market Watch |
| Investment Research 投研 | 公司、行业、市场研究；只供阅读，不给评级、目标价或买卖指令 | 2026-11-29 用户要求单独成栏（位于“系统”之后、“发布原则”之前，导航同序）：Research Desk（研究台，原在系统栏，移到这里）、财报与行业研究（`research.levyquant.ai/#equity` 与 `github.com/Rexmiao/equity-research`）、Alpha Lab 研究目录（`alpha-trading-lab` 仓库 `docs/research/README.md`） |
| Notes 笔记 | 带日期的短文和复盘 | Trading Reflections |
| About 关于 | 使命、成员 | 成员卡片链接到各自个人页 |

内容只保留一份正本。现有文章暂时留在 `rexy.levyquant.ai`，总站链接过去；是否迁移到总站待定。

策略页统一模板：思路、规则、代码与参数、结果、结果性质（回测 / 模拟 / 实盘）、样本区间、已知局限。公开的代码仓库不得包含账户号、密钥或可反推账户的信息。

## 许可

用户于 2026-11-28 决定：代码用 MIT（`LICENSE`），文字内容用 CC BY-NC 4.0（`LICENSE-CONTENT.md`）。页脚标明这两项许可。

## 设计

- 沿用个人站的深蓝、薄荷绿、24 px 网格配色和 IBM Plex 字体，每次进入都默认深色（用户 2026-11-28 要求）；切换浅色只在当前标签页的这次访问内有效（`sessionStorage` 键 `lq-theme`），旧的永久键 `localStorage.quant-theme` 会被清除。
- 双语：每次新访问都默认英文，不看浏览器语言（用户 2026-11-29 要求，适用于所有 Lévy Quant 网页，全局规则见 `D:\Dropbox\Agent-Coordinator\AGENTS.md`）。导航栏用滑块切换，左端“EN”、右端“中”（`role="switch"`，`aria-checked` 为真表示中文，点击、空格或左右方向键切换，当前语言高亮）。切到中文只在当前标签页的这次访问内有效（`sessionStorage` 键 `lq-lang`），同一标签页刷新仍是中文，关掉标签页再进来回到英文；旧的永久键 `localStorage.lq-lang` 加载时清除。`?lang=zh` 直达链接打开中文、同样只存本次访问；访客再动滑块时，地址里的 `lang` 参数会被去掉。每段文字用 `<span lang="en">` 和 `<span lang="zh">` 成对书写。
- 首屏动画沿用个人站 `quant-hero.js` 的做法（`docs/assets/hero.js`，用户 2026-11-28 要求）：首屏底部是模拟的 Lévy–OU 路径和 Vietoris–Rips 复形，文字右侧是旋转的环面线框，两条生成元回路高亮。画布 `aria-hidden`，离开视口或标签页隐藏时暂停，帧率上限约 40 fps，系统设置"减少动态效果"时只画一帧静态图；屏宽 900 px 以下不显示环面；打印时隐藏。
- 交易系统的开源发布放在页面最后的"动态 / News"区块第一条，带"新发布"标签（用户 2026-11-28 要求新闻放在页面最后、和发布放在一起，首屏不放公告）。措辞只用"开源发布 / 仅限模拟盘"，不写"实盘上线"。区块顺序：首屏、名字的由来（Why Lévy Quant，2026-11-28 用户要求：Paul Lévy 生平、Lévy 过程定义与 Lévy–伊藤分解、金融中的 Lévy 模型、与本站研究的联系；内容经四路独立核查，改动前须保持数学表述准确，例如连续的 Lévy 过程是带漂移的布朗运动）、五类内容、系统、发布原则、关于、动态；导航顺序与之一致。
- 2026-12-01 用户要求把“名字的由来”与“这个名字是什么意思”合成一节（仍叫 Why Lévy Quant）：开头一段 → 引力轨道图（横向铺满整个框，`ax = 宽×0.49`、`ay = 高×0.46`，粒子按面积均匀分布到外圈）→ 三张等长短卡片排成一行（`.grid.name-grid` 固定三列，860 px 以下一列）：Lévy 这个名字（法语姓氏、Levi 传统解作“联合”、读音、属于保罗·莱维）、什么是 Lévy 过程、波动率与“Lévy 飞行” → 公式条 → “我们为什么用这个名字”。用户嫌背景太长，原六张卡里的利未故事、市场、单独的保罗·莱维已删；以后不要再加长。公式条里的公式用数学字体（`.formula .math`：Cambria Math / STIX Two Math 等），写作 Xₜ = bt + σWₜ + Jₜ，下标放低、不贴字母；说明文字仍是等宽小字（用户指出等宽斜体下标没对齐）。下文旧描述仅作历史记录。
- （历史）“名字的由来”区块末尾曾有“这个名字是什么意思 / What the Name Means”小节（用户 2026-11-29 要求，风格与个人站相近但内容不同）：上方是引力轨道动画 `docs/assets/orbits.js`（宿主 `[data-orbits]`；粒子在引力下绕中心运转并带少量噪声，偶尔按厚尾幅度沿径向跳到新轨道，跳跃用橙色虚线；离开视口或标签页隐藏时暂停，约 40 fps，减少动态效果时只画一帧，打印时隐藏），图注说明这是示意、不是市场模型；下方三张卡片：Lévy 这个姓（法语姓氏、希伯来名 Levi 的一种法语写法、读音）、利未的故事（《创世记》29:34，出自《圣经》不是神话，利未人没有支派地业但分得城邑；利维坦词源无定论、只有字面亲缘）、波动率一词源自拉丁语 volare“飞”，与曼德尔布罗特命名的“Lévy 飞行”巧合相遇。内容经三路独立核查并按结论修正；改动时保持这些限定措辞。
- 2026-11-30 按用户要求更新正文（经五路线上核对，只写已上线内容）：首屏加第三个按钮“进入研究台”；Alpha Lab 卡片定位改为“量化研究工作台，八个研究专题，仅研究与模拟，不连接券商”（标签“研究”），不再写“开发中的交易系统”；日报卡片加市场日历；PCR 卡片加事件日历；研究台卡片写公司速览、博通财报前瞻、美债与信用宏观笔记和三个免费研究技能。News 规则（用户 2026-11-30）：旧条目不改，只在最上面加新条目，可合并着写。“策略”卡片 2026-12-01 按用户要求加入凯利定仓那篇（`2026-11-29-kelly-position-sizing`），卡片改为两条链接：GEX 与 Max Pain 方法笔记、凯利公式定仓。
- 文字和卡片有短暂的上浮入场效果，可点击的卡片悬停时轻微抬起。
- 隐藏另一语言的 CSS 规则排除了 `button`（旧的文字按钮带过 `lang` 属性）；滑块里的“EN”“中”两个标签不要加 `lang` 属性，否则会被这条规则隐藏。
- 英文标题、按钮、卡片链接文字和列表标题用首字母大写的标题式写法（用户 2026-11-28 要求），虚词 a/an/the/and/of/in/to/by/as 小写；正文段落仍用句子式。导航标志写作"Lévy Quant"，两个词同为强调色（用户 2026-11-28 要求同一颜色）。
- 浅色主题下动画线条按 1.7 倍强度绘制，否则在浅底上看不清。
- 手机宽度下导航换行，页面不出现横向滚动。
- `index.html` 引用 CSS/JS 时带 `?v=日期+字母（当前 site.css 为 20261201b，orbits.js 为 20261201a，site.js/hero.js 为 20261129b）` 版本号；每次改动这三个文件都要更新版本号，否则回访者会在 GitHub Pages 的 10 分钟缓存内拿到新 HTML 配旧样式。

## 文件

- `docs/index.html`：首页，导航指向页内锚点，各区块再链接到实际所在的网页。
- `docs/assets/site.css`、`docs/assets/site.js`、`docs/assets/hero.js`、`docs/assets/favicon.svg`：样式、语言和主题切换、首屏动画、图标。`docs/.nojekyll` 关闭 Jekyll 处理。
- 本地预览：用任意静态文件服务器直接服务 `docs/`（例如 `python -m http.server 4020 --directory docs`），无构建步骤。

## 待定

- 何时把栏目做成独立页面：等某类内容没有地方放时再加（最可能是策略和教学），届时再选静态生成器。
- 现有文章是否从个人站迁到总站。
