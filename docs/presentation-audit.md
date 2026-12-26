# HTML 演示集成审计 · 实施前

基线 c87c837。现有 Showcase 是工作流，三种专业体系已有 tests/provider-validation/renders 实渲。沿用这些证明和 providers/registry.json，在 Showcase 下建统一浏览入口。独立品牌从私有绑定发现，只链接所有者的 Showcase，pending 不提供规则。此次明确要求的 FindFire 训练实验单独参照所有者确认的基础色（独立仓库 0ecc327），不发布品牌规则。

| 实际检查的源版本 | 取舍 |
| --- | --- |
| [frontend-slides](https://github.com/zarazhangrui/frontend-slides/tree/9906a34d640d2111f724544cbc50f7f130569ae1) · MIT | html-template.md 与 viewport-base.css 的固定舞台和 Bold 的 deck-stage.js 重叠。选后者，保留等比缩放、历史定位、按键、自动隐藏、状态保留、打印与 slidechange。透明触控热区挡住媒体，改用滑动。隔离控件样式。scripts 的部署、PDF、PPTX 提取不进入播放链路。 |
| 同源 STYLE_PRESETS.md、animation-patterns.md、bold-template-pack | 分拆预设，沿用 selection-index → preview → design。动画情绪映射可参考。取消通用字体禁令、强制抽象图形、候选比例、固定动画与逐像素要求。 |
| [beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates/tree/e5e204fb1f3b06290846e7dcd7aceddabeceec8c) · MIT | Bold 原始模板另有导航、远程字体和部分图表依赖。用上游实渲截图展示多页，避免嵌入多套脚本。两份 MIT 声明随相关文件保留，外部字体、图片与 CDN 资源不打包。 |
| [guizang-ppt-skill](https://github.com/op7418/guizang-ppt-skill/tree/93d21bf4a73a851907a6eb00acbf30618236667a) · AGPL-3.0 | template.html 和 template-swiss.html 内联两份演讲逻辑，check-presenter-runtime-sync 比对区块。presenter-mode 的预览、计时、排练和批注有用，但其同步、强制备注契约与模板耦合。保持 MIT 底座，独立实现可选控制窗口。themes 与 themes-swiss 仅索引名称和来源，另作视觉解读。components、layouts、gz-theme、validate-swiss-deck 和 validate-presenter-mode 的样式、锁版与字段规则留在上游。未复制 AGPL 实现、模板或素材。 |
