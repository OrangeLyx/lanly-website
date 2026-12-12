# Lanly Website Wishlist — Implementation Plan

## 目标

把当前的 Lanly React/Vite 网站原型，逐步升级为一个面向工业设备采购者的内容型、获客型网站：

- 用户能快速理解 Lanly 做什么、服务哪些行业和工艺；
- 用户能看到设备的用途、优势、工程能力和交付流程；
- 用户能从任意页面发起 Request for Quote / Talk to an Engineer；
- 网站能收集结构化、可用于销售跟进的 RFQ 信息。

本文件只整理需求和实施顺序，不代表所有功能都必须在 3 天内完整接入后端。3 天计划优先完成可见内容、页面结构和前端交互，再明确后端/CRM 集成边界。

## Source of truth 说明

需求来源按优先级理解如下：

1. **最新、最具体的业务要求**：`WW's Website Wish List 12-4-2026.docx`
2. **网站功能与转化要求**：`Features for a Capital Equipment Website.docx`
3. **竞品和信息架构方向**：`Lanly_Competitor_Website_Benchmark.docx`
4. **营销、SEO、CRM 和 ROI 背景**：`Thomas_Proposal_Exec_Summary_2Sept2026.docx`
5. **当前项目实现事实**：`src/` 下的 React 代码、`README.md` 和 `technical-documents.md`

`wishlist/` 中的 PDF 文件是同一组邮件/wishlist 材料的其他副本或转发版本。当前环境无法稳定提取其中的文字，因此本计划不把无法核验的 PDF 文字作为唯一依据；如后续出现冲突，以最新的 12-4-2026 Word wishlist 和具体业务确认结果为准。

## 需求清单与 source of truth

### 1. 清理和校正内容

**需求**

- 移除与 asbestos 相关的表述。
- 移除 Johnmanville、Masonite 等相关公司名称。
- 检查所有标题和 heading，确保准确表达 oven 实际执行的 process。
- 修正拼写、过时表述和不准确的产品/应用名称。

**Source of truth**

- `WW's Website Wish List 12-4-2026.docx`：原文要求 “Play upon Lanly not using asbestos.”、“Remove companies associated with asbestos (Johnmanville, Masonite).” 和 “Review headings to ensure they correctly state the process being performed by the oven.”
- 当前代码：`src/pages/Home.jsx`、`src/pages/FoodIndustryApplications.jsx`、`src/pages/FoodOvenDesigns.jsx`、`src/components/AboutContent.jsx`、`src/data/products.js`、`src/data/foodApplications.js`、`src/data/foodOvenDesigns.js`。

**难度**：低。主要是内容审查、替换和校对。

### 2. 更新产品、炉型和行业列表

**需求**

- 更新 oven 类型、dryer 类型和相关产品分类。
- 为每个产品说明适用行业、产品和工艺。
- 不只展示产品名称，要补充“这个设备用于什么”的 process description。
- 让用户能按产品、行业或 process 找到合适内容。

**Source of truth**

- `WW's Website Wish List 12-4-2026.docx`：原文要求 “Up-date product listings (oven types and for what industries).”、“Provide product process description (what is the oven being used for).”
- `Lanly_Competitor_Website_Benchmark.docx`：第 2 节要求 application and industry depth；Precision Quincy 部分要求 application-specific landing pages；IHT 部分建议 process-organized navigation；Wenger 部分建议 market-segmented navigation。
- 当前代码：`src/data/products.js` 的 `productCategories` 和 `industries`；`src/data/foodOvenDesigns.js`；`src/data/foodApplications.js`；`src/pages/FoodIndustryApplications.jsx`；`src/pages/FoodOvenDesigns.jsx`。

**难度**：低到中。数据结构简单，但需要业务判断来确认正确的产品和工艺内容。

### 3. 清晰表达 Lanly 的价值主张

**需求**

- 用短而明确的 value statement 说明 Lanly 为谁提供什么，以及为什么值得选择。
- 强调 custom engineered、效率、耐用性、寿命和节省 floor space。
- 解释 Lanly 不只是销售设备，而是提供完整的 heat-processing solution。

**Source of truth**

- `Features for a Capital Equipment Website.docx`：开头要求 “A clear value proposition”；第 2 节要求 under-10-word 的 “who, what, why” statement；最后要求首页包含 value statement + hero video。
- `WW's Website Wish List 12-4-2026.docx`：原文要求 “Provide better descriptions of what we provide to the customer (custom engineered & design for efficiency, ... durable equipment for longevity, minimized floor space usage...)”。
- 当前代码：`src/pages/Home.jsx` 的 hero 和介绍文案；`src/components/Hero.jsx`（目前没有被 `Home.jsx` 使用）；`src/components/ProductCard.jsx`；`src/components/SolutionFinder.jsx`。

**难度**：低。主要是定位文案和首页信息层级调整。

### 4. 展示完整的设计、制造和交付流程

**需求**

网站需要明确说明 Lanly 能覆盖的完整流程：

- 工艺和设备推荐；
- 设计、CAD、3D modeling；
- custom fabrication；
- price gathering / quotation；
- 制造和测试；
- shipping；
- installation；
- start-up 和 commissioning；
- service、retrofit、upgrade 和后续支持；
- controls 设计，以及设备和安全标准。

**Source of truth**

- `WW's Website Wish List 12-4-2026.docx`：原文连续列出 “up to date designing techniques (cad & 3D modeling) ... equipment recommendation ... price gathering, custom fabrications ... set-up shipping, install, start-up and commissioning ... up to date controls (equipment and standards).” 并要求 “Emphasize oven design, manufacturing, service, and purchasing process.”
- 当前代码：`src/components/AboutContent.jsx` 的 Manufacturing、Testing Facilities、Engineering、Technical Services；`src/pages/Service.jsx` 的 Field Service、Installation Supervision and Start Up、Equipment Retrofits and Upgrades、Safety Audits；`src/pages/FoodOvenDesigns.jsx` 的 controls 内容。

**难度**：中。需要重新组织已有内容，并补充缺少的 purchasing、CAD/3D、shipping 和 commissioning 信息。

### 5. 增加真实设备视觉内容和信任证明

**需求**

- 使用真实设备图片，而不是泛化 stock image。
- 增加设备运行视频或 hero video。
- 增加 customer testimonials、case studies、客户结果、certifications 和 standards。
- 突出 Development Laboratory / test facility 等差异化能力。
- 让客户看到真实项目和实际工程能力。

**Source of truth**

- `Features for a Capital Equipment Website.docx`：第 1 节要求 high-quality images & videos；第 4 节要求 testimonials、case studies、certifications 和 team photos；首页要求 hero video。
- `Lanly_Competitor_Website_Benchmark.docx`：第 2 节要求 project proof、technical resources、test lab/R&D、certifications；Lanly baseline 部分指出 Development Laboratory 被隐藏；Wisconsin Oven、Reading Bakery Systems、Wenger 部分分别作为 testimonials、content engine 和 test center 的参考。
- 当前代码：各页面使用远程图片 URL，但没有视频、案例、客户评价或认证模块；`src/components/AboutContent.jsx` 只有实验室文字链接。

**难度**：中到高。前端展示不难，但需要确认和准备真实图片、视频、案例、证书及客户授权内容。

### 6. 重做产品/应用详情页和技术资源结构

**需求**

- 为产品和应用提供独立、可搜索的详情页。
- 页面包含规格、能力、适用工艺、行业案例、客户收益和相关资源。
- 将关键 PDF 内容摘要为网页正文；PDF 可以作为补充下载，而不是唯一信息来源。
- 建立技术资源、白皮书、文章、规格资料和项目内容的入口。

**Source of truth**

- `Features for a Capital Equipment Website.docx`：第 3 节要求 detailed, SEO-optimized product & service information；最后指出 PDF 内容应尽量放到网页正文，因为 PDF 不利于搜索。
- `Lanly_Competitor_Website_Benchmark.docx`：第 2 节要求 technical resources；Reading Bakery Systems 部分建议技术文章、seminars 和 objection-handling content；Grieve 部分建议产品页附 datasheets。
- 当前代码：`src/pages/FoodOvenDesigns.jsx` 只有炉型列表和 additional PDF 链接；`src/data/products.js` 的产品分类没有独立详情；没有 case study/resource 路由。

**难度**：中到高。需要确定内容模型、路由层级和每类产品的实际技术资料。

### 7. 建立全站可见的 Request for Quote / Talk to an Engineer CTA

**需求**

- 每个页面都能看到 Request a Quote、Talk to an Engineer 或等价 CTA。
- 首页首屏要有明确的主要 CTA。
- CTA 应该通向结构化 RFQ，而不只是普通 Contact Us 页面。
- 需要让用户从产品页、应用页、Service 页和资源页都能开始询价。

**Source of truth**

- `Features for a Capital Equipment Website.docx`：开头要求 RFQ “a click away visible from any page being viewed”。
- `Lanly_Competitor_Website_Benchmark.docx`：第 2 节要求 clear primary CTA visible without scrolling on every page；Lanly baseline 部分指出原站缺少 above-the-fold CTA 和 quote-request form。
- `Thomas_Proposal_Exec_Summary_2Sept2026.docx`：Goals 部分要求 generate leads that convert to $100K+ projects，并强调 website launch 需要 visibility 和 lead-generation engine。
- 当前代码：`src/components/Navbar.jsx` 只有 Contact Us；`src/components/QuoteForm.jsx` 只在首页相关结构中存在但不是完整全站入口；`src/pages/Contact.jsx` 才有较完整表单。

**难度**：低到中。CTA 和静态入口容易；统一全站布局及与动态 RFQ 的连接需要更多工作。

### 8. 把 Contact 表单升级为互动式 RFQ Survey

**需求**

- 采用分步或条件式表单，而不是一口气展示所有字段。
- 根据用户选择的 process、product、industry 等动态显示后续问题。
- 收集足够的工程信息，例如温度、湿度、line speed、cycle time、utilities、产能和特殊要求。
- 表单结果需要整理成 refined RFQ，发送到 `sales@lanly.com`。
- 表单最终应能进入 CRM，便于 qualification 和销售跟进。

**Source of truth**

- `Features for a Capital Equipment Website.docx`：开头要求 RFQ “up to date to ask the right questions and should be interactive depending on the answers like a survey”；并要求 “Place Deal into CRM directly from RFQ to be qualified”；最后要求 refined RFQ 进入 `sales@lanly.com`。
- `Lanly_Competitor_Website_Benchmark.docx`：第 2 节要求 structured lead capture；LEWCO 部分将 oven configurator 作为值得借鉴的功能。
- `Thomas_Proposal_Exec_Summary_2Sept2026.docx`：Goals 部分要求 qualified buyers、MQL、HubSpot CRM、pipeline 和 ROI tracking。
- 当前代码：`src/pages/Contact.jsx` 已有静态字段，但 `onSubmit` 只是 `preventDefault()`；`src/components/QuoteForm.jsx` 也明确说明是 local demo，不提交真实数据。

**难度**：高。前端分步逻辑中等，真实邮件发送、CRM、字段映射、反垃圾和数据隐私需要外部服务或后端支持。

### 9. 移动端、性能、SEO 和可访问性

**需求**

- 在移动端保持清晰、可读、可操作。
- 提升加载速度，减少过大的远程资源依赖。
- 使用清晰的导航、语义化标题和可搜索的正文内容。
- 继续完善键盘操作、focus state、contrast 和 screen-reader 支持。
- 为产品和应用页面补充 SEO/AEO 需要的内容和页面结构。

**Source of truth**

- `Features for a Capital Equipment Website.docx`：开头要求 responsive、fast-loading、mobile legible；第 5 节要求 responsive、fast-loading、easy-to-navigate design。
- `Thomas_Proposal_Exec_Summary_2Sept2026.docx`：网站 rebuild 要求 responsive WordPress、SSL、faster load speed、SEO/AEO、keyword research 和 authority work。
- `Lanly_Competitor_Website_Benchmark.docx`：第 2 节要求 modern、fast、mobile-responsive；并说明正式 benchmark 会评估 Core Web Vitals、mobile performance 和 SEO visibility。
- 当前代码：`src/index.css` 已有响应式规则，但图片大量来自远程 HTTP/HTTPS 地址；`technical-documents.md` 的 Future Improvements 也列出 accessibility、form functionality、performance 和 SEO 作为未完成项。

**难度**：中。基础响应式修复容易，但性能、SEO/AEO 和正式可访问性验证需要单独测试。

## 3 天实施顺序：从容易到困难

### Day 1：内容清理和信息表达（每天约 2–3 小时）

目标：让现有页面先“说对话、说清楚”。

1. 清理 asbestos、Johnmanville、Masonite 及过时/不准确内容。
2. 校对所有页面 heading 和 process 名称。
3. 更新产品、炉型、行业和食品应用数据。
4. 为现有产品卡片和应用内容补充 process description。
5. 重写首页 hero/value proposition，明确 Lanly 的客户、能力和价值。
6. 把已有的 Engineering、Manufacturing、Testing、Service 内容整理成更清晰的能力模块。

**Day 1 完成标准**：用户打开首页或产品/应用页面，能够在几秒内理解 Lanly 提供什么、用于什么工艺、服务哪些行业，以及为什么选择 Lanly。

### Day 2：页面结构、CTA 和产品内容（每天约 2–3 小时）

目标：让用户更容易找到产品、应用和下一步行动。

1. 统一 Navbar、首页、产品/应用页和 Service 页的 Request a Quote / Talk to an Engineer CTA。
2. 增加产品和应用详情的内容结构：用途、工艺、适用行业、优势、技术资料、相关服务。
3. 将重要的 PDF 信息摘要到页面正文，保留 PDF 下载链接作为补充。
4. 增加 Design → Manufacture → Test → Ship → Install → Commission → Service 的流程模块。
5. 为 Development Laboratory、controls、CAD/3D、custom fabrication 和 turnkey delivery 增加突出展示。
6. 进行一次移动端检查，修复明显的布局、文字溢出、导航和表单可用性问题。

**Day 2 完成标准**：用户可以从任意主要页面进入 RFQ，且产品页/应用页已经具备基本的销售和 SEO 内容结构。

### Day 3：RFQ 交互、信任内容和验证（每天约 2–3 小时）

目标：把静态 Contact 表单推进为可用于销售的前端体验，并完成验证。

1. 将 Contact 表单拆成分步或条件式 RFQ Survey。
2. 根据 process 或产品类型动态显示相关问题。
3. 增加 summary/review 步骤，让用户提交前确认 RFQ 内容。
4. 明确后端边界：邮件发送、CRM、HubSpot、反垃圾、隐私和数据存储需要什么外部配置。
5. 如果没有后端权限，先实现可验证的前端 payload、success state 和清晰的 integration TODO，不假装已经完成真实 CRM/邮件发送。
6. 加入已有真实图片、视频、案例、testimonial、认证资料；没有经过确认的素材不要虚构。
7. 做最终的 desktop/mobile、键盘、表单校验、链接、构建和基础 SEO 检查。

**Day 3 完成标准**：用户能完成一条清晰的 RFQ 路径；团队能看到提交的数据结构；所有尚未接入的邮件/CRM 能力都有明确的技术和业务 blocker。

## 3 天内的优先级取舍

### 必须优先完成

- 内容清理和产品/工艺准确性；
- 首页 value proposition；
- 全站 CTA；
- 产品/应用内容结构；
- 基础互动式 RFQ 前端；
- 移动端可用性；
- 不虚构 asbestos、客户、案例、认证或技术指标。

### 有真实素材时完成

- 设备运行视频；
- customer testimonials；
- case studies；
- certifications / standards；
- Development Laboratory 图片和具体能力；
- CAD/3D、制造、安装和 commissioning 图片。

### 需要外部系统或额外时间

- 真实发送邮件到 `sales@lanly.com`；
- CRM / HubSpot 自动建 Deal 或 MQL；
- lead qualification 和 ROI attribution；
- 完整 oven configurator；
- 完整 SEO/AEO、Core Web Vitals 和跨浏览器审计。

## 当前代码中的关键差距

- `src/pages/Contact.jsx` 的表单不会真实提交。
- `src/components/QuoteForm.jsx` 是 demo，且当前页面入口关系需要统一。
- `src/components/Hero.jsx`、`src/components/ProductCard.jsx`、`src/components/SolutionFinder.jsx` 已存在，但当前 `Home.jsx` 没有完整使用它们，说明已有设计方向尚未整合成统一首页。
- 产品数据主要是名称和短描述，没有 product detail model。
- `/about` 路由存在，但 Navbar 没有 About 入口。
- 现有页面使用多个远程 HTTP/HTTPS 图片和旧 PDF 链接，真实性、加载速度和长期可维护性需要检查。
- 当前没有 case study、testimonial、certification、视频、CRM 或真实表单后端。

## 验收问题

完成每个阶段后，用下面的问题检查，而不是只看页面是否“好看”：

1. 新用户能否在首屏理解 Lanly 服务什么客户和工艺？
2. 用户能否知道一个具体 oven/dryer 用来解决什么问题？
3. 用户能否从当前页面直接开始 RFQ？
4. RFQ 是否询问了销售和工程团队真正需要的信息？
5. 重要技术信息是否存在于网页正文，而不是只存在于 PDF？
6. 所有客户、案例、认证和技术数字是否都有经过确认的来源？
7. 移动端是否能完成导航、阅读和 RFQ 提交？
8. 哪些功能是真实可用的，哪些仍然需要邮件服务、CRM 或其他后端配置？
