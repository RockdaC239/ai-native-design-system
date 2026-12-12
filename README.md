# AI Native Design System

一个面向 Codex 的 AI 原生设计 Skill。用同一个 `$ai-native-design-system` 处理产品 UI、UX 与前端视觉、设计系统、出版物和营销物料。品牌视觉与演示设计有基础工作流。Skill 根据交付目标加载相关模块。

## 安装与更新

首次安装：

```bash
git clone https://github.com/RockdaC239/ai-native-design-system.git ~/.codex/skills/ai-native-design-system
```

通过 Git 安装过的版本可执行 `git -C ~/.codex/skills/ai-native-design-system pull --ff-only`。通过安装器或复制得到的版本，用原安装方式重新安装新版目录。项目需提供源码或素材时，在 Codex 中打开项目，或在请求里提供路径。

## 使用示例

| 任务 | 可以直接这样说 |
| --- | --- |
| 应用既有 UI 系统 | 使用 `$ai-native-design-system`，按项目的 DESIGN.md 和 tokens 调整设置页列表行间距。 |
| 从参考创建系统 | 使用 `$ai-native-design-system`，根据这些参考为平板课堂设计一套系统。我需要 DESIGN.md、tokens 和组件 Showcase。 |
| 企业产品案例册 | 使用 `$ai-native-design-system`，为评估企业知识库的 IT 负责人做案例册。使用我提供的截图和访谈，标记未验证的结果。按桌面 PDF 交付并逐页审稿。 |
| 教育产品宣传册 | 使用 `$ai-native-design-system`，根据课程大纲和真实作品做家长看的手机宣传册，解释孩子在课上做什么、课程适用人群和体验课预约方式。 |
| 品牌或演示设计 | 使用 `$ai-native-design-system`，基于已有品牌规范为这场 12 分钟提案做演示稿，并检查投屏字号。 |
| 吸收外部方法 | 使用 `$ai-native-design-system`，读这个外部 Skill，提炼适合商业物料的排版技巧。记录来源、许可证、使用边界和试验方案。请先作为候选。 |
| 保存设计反馈 | 使用 `$ai-native-design-system`，记录我对这份案例册图文节奏的反馈，仅用于当前项目。 |

对完整材料，附上现有品牌规范、原始文案、可发布截图或图片、可引用的证据、目标读者、发布渠道和预期行动。对局部修改，给出范围和已有依据即可。

## 发现和选择设计系统

| 类型 | 归属与发现方式 |
| --- | --- |
| 项目级 | 随产品或项目维护。Skill 在任务所属项目中查找 DESIGN.md、design.md、Tokens、Showcase 和其他设计规范，沿用项目约定。 |
| 共享 | 在独立仓库维护，可供多个业务使用。通过本地注册表声明适用品牌、业务和场景，场景可覆盖产品 UI 或商业物料。 |

在 Skill 目录里复制注册示例，再把占位内容换成自己的共享系统：

```bash
cp -n shared-design-systems.example.json shared-design-systems.local.json
```

每项填写唯一 ID、名称、用途、本地仓库路径、仓库内的规范入口，以及适用品牌、业务和场景。建设中的系统可以设置 `"status": "pending"` 和 `"entry": null`。正式规范获批后，填写入口并改为 `ready`。真实配置由 Git 忽略，公开仓库只提供示例与读取说明。项目级系统直接发现，无需注册。

显式指定优先，例如「使用共享系统 `example-studio` 做这个案例册」。自动匹配以交付物的归属、品牌和媒介为依据。即便在产品代码仓库里，制作跨业务案例册也会查找适用的共享规范。Skill 会在设计前说明每个选中系统约束的部分。明确的匹配直接使用，规则冲突或无法可靠判断时再确认。没有可用规范时，进入原有的视觉方向探索流程。[完整规则和字段说明](core/system-selection.md)

## 产品设计系统

- **Concept Mode** 适用于从想法或视觉参考探索方向，按需交付草稿或样张。
- **Project Mode** 适用于在已有项目中创建、完善或应用系统，沿用项目的框架与惯例。
- `DESIGN.md` 记录视觉意图、使用规则和生成边界。Tokens 管理具体数值。Showcase 提供组件形态、状态和数值的视觉验证。工程组件库按需建立。
- 局部修改优先复用既有规则。值得推广的变化由用户确认后同步到对应的 token、文档和样张。遗留界面可逐步迁移。

## 商业物料

营销设计先明确读者和决策阶段，建立主张与证据清单。编辑设计把内容组织成逐页阅读路径，校对中英文排版、图文关系与页面节奏。完整交付默认检查最终导出的每一页、全部页面缩略图和约定的阅读场景。印刷按供应商规范检验。企业宣传册、产品案例册和课程介绍册先用最长段落、复杂表格和实际证据试排内页，按阅读问题选择主栏与旁注、前后对照、截图标注和数据形式。[内页排版与信息呈现](disciplines/editorial.md#choose-information-forms-by-reading-question) · [三页同稿对照](tests/scenarios.md#230-信息密集型内页对照)

## 审美审稿

完整设计先用真实内容确认主次和构图，再检查成品上的视觉焦点、版式节奏、品牌线索与阅读代价。技术检查通过后仍需审看渲染结果。商业出版物从整页和全册节奏出发，容器、色块与装饰要能解释其作用。[构图技法](core/design-process.md#choose-composition-techniques) · [独立审稿](core/visual-qa.md#critique-the-design-independently) · [实渲对照](tests/scenarios.md#220-视觉表现对照)

## 仓库导航

| 路径 | 用途 |
| --- | --- |
| [SKILL.md](SKILL.md) | 任务入口和按需路由 |
| [系统选择](core/system-selection.md)、[注册示例](shared-design-systems.example.json) | 项目发现、共享绑定和作用范围 |
| [资产治理](core/asset-governance.md) | 三层资产归属、使用／建设／演进模式、跨仓库写入与知识晋升 |
| [通用设计流程](core/design-process.md) | 简报、艺术指导、设计研究和设计审查 |
| [UI 应用](disciplines/ui-apply.md)、[系统创建](disciplines/ui-system.md)、[DESIGN.md 示例](references/DESIGN-md-example.md) | 保留的产品设计系统工作流与示例 |
| [编辑设计](disciplines/editorial.md)、[营销设计](disciplines/marketing.md)、[商业简报模板](templates/commercial-brief.md) | 商业物料制作与验收 |
| [反模式库](knowledge/anti-patterns.md)、[设计研究索引](references/design-research.md) | 按需打开的诊断与参考 |
| [知识演进](evolution/workflow.md)、[知识登记册](knowledge/register.md)、[知识记录模板](templates/knowledge-change.md) | 反馈归属、蒸馏、验证、授权与版本记录 |
| [验证场景](tests/scenarios.md)、[版本记录](CHANGELOG.md) | 回归方法与升级内容 |

运行 `python3 tests/check_structure.py` 检查入口结构、路由、文件链接、注册示例及 Git 忽略规则。行为验证按场景记录实际加载、输出和限制。

[MIT License](LICENSE)
