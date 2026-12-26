# HTML 演示集成审计 · 实施前

基线 c87c837。现有 Showcase 是工作流，三种专业体系已有 tests/provider-validation/renders 实渲。沿用这些证明和 providers/registry.json，在 Showcase 下建统一浏览入口。独立品牌从私有绑定发现，只链接所有者的 Showcase，pending 不提供规则。此次明确要求的 FindFire 训练实验单独参照所有者确认的基础色（独立仓库 0ecc327），不发布品牌规则。

| 实际检查的源版本 | 取舍 |
| --- | --- |
| [frontend-slides](https://github.com/zarazhangrui/frontend-slides/tree/9906a34d640d2111f724544cbc50f7f130569ae1) · MIT | html-template.md 与 viewport-base.css 的固定舞台和 Bold 的 deck-stage.js 重叠。选后者，保留等比缩放、历史定位、按键、自动隐藏、状态保留、打印与 slidechange。透明触控热区挡住媒体，改用滑动。隔离控件样式。scripts 的部署、PDF、PPTX 提取不进入播放链路。 |
| 同源 STYLE_PRESETS.md、animation-patterns.md、bold-template-pack | 分拆预设，沿用 selection-index → preview → design。动画情绪映射可参考。取消通用字体禁令、强制抽象图形、候选比例、固定动画与逐像素要求。 |
| [beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates/tree/e5e204fb1f3b06290846e7dcd7aceddabeceec8c) · MIT | Bold 原始模板另有导航、远程字体和部分图表依赖。用上游实渲截图展示多页，避免嵌入多套脚本。两份 MIT 声明随相关文件保留，外部字体、图片与 CDN 资源不打包。 |
| [guizang-ppt-skill](https://github.com/op7418/guizang-ppt-skill/tree/93d21bf4a73a851907a6eb00acbf30618236667a) · AGPL-3.0 | template.html 和 template-swiss.html 内联两份演讲逻辑，check-presenter-runtime-sync 比对区块。presenter-mode 的预览、计时、排练和批注有用，但其同步、强制备注契约与模板耦合。保持 MIT 底座，独立实现可选控制窗口。themes 与 themes-swiss 仅索引名称和来源，另作视觉解读。components、layouts、gz-theme、validate-swiss-deck 和 validate-presenter-mode 的样式、锁版与字段规则留在上游。未复制 AGPL 实现、模板或素材。 |

## 3.2.0 决策更新 · 2026-12-26

经所有者指定，3.2.0 以归藏原版替换 3.1.0 独立实现的控制台。上表最后一行记录的是此前版本的取舍。直接提取 [template.html 中的控制台样式](https://github.com/op7418/guizang-ppt-skill/blob/93d21bf4a73a851907a6eb00acbf30618236667a/assets/template.html#L734-L775) 与[演讲者脚本](https://github.com/op7418/guizang-ppt-skill/blob/93d21bf4a73a851907a6eb00acbf30618236667a/assets/template.html#L1523-L2010)。保留演讲者主屏、观众窗口、预览、备注、排练、布局、自动播放、标注、同步和演前检查。归藏主题、幻灯片样式、强制字段和布局校验仍未导入。

RockdaC239 在该日将原版对接 deck-stage，修改了交互入口、退出键、可选备注、逐步揭示、画笔、画布定位、存储回退、预览媒体静音、源码和许可入口。控制台样式仅用于演讲界面。演讲者窗口与观众屏同步页码和揭示进度，独立运行的媒体、动态画布和交互组件不做实时镜像。

### 文件与许可范围

- [演讲者源码](../presentation/runtime/presenter.js) 基于 © 2026 op7418，采用 [GNU AGPL 3.0](../presentation/runtime/AGPL-3.0.txt)。包含该模块的三个示例演示程序整体按 AGPL-3.0-only 提供。此范围不授予商标权。单独的 [deck-stage.js](../presentation/runtime/deck-stage.js) 保留 Zara Zhang 和 RockdaC239 的 MIT 声明。独立的 Skill 文档与其他原有文件沿用原许可。
- 此版本的 HTML、CSS、JS 即可修改源文件，无需编译，按原目录使用。单文件工具 [pack_deck.py](../scripts/pack_deck.py) 直接内联可读源码，保留 MIT 声明，检测到演讲者脚本时内嵌完整 AGPL。各版本均不提供担保。
- 发布含控制台的组合程序时保留许可、署名、日期与修改说明，按 AGPL 提供相应源码。网络交互版本须向所有远程用户显著提供免费获取该版本相应源码的途径。工具栏「源码」和控制台「源码与许可」提供当前静态文件。若接入打包、转译、服务端或其他依赖工程，发布者还须提供该版本所需的完整相应源码及构建脚本，并更新入口。不要把内部资料、密钥或不允许再分发的素材放入对外源码。具体以许可正文为准。
