# Carbon patterns, data and experiences

## C-PATTERNS
[Official pattern index](https://www.carbondesignsystem.com/building-blocks/core/patterns/overview). Read applicable pages for positive/negative cases.

| Route set | Guidance |
| --- | --- |
| Common actions, dialogs, disclosures | Clarify primary action, confirmation and recovery. Keep disclosure and navigation semantics consistent. |
| Disabled and read-only states | Distinguish a disabled action from readable but immutable data. Explain blocking conditions when needed, preserve available text. |
| Empty states, loading, notifications | Represent initial, filtered, no-permission and failure cases separately. Convey relevant next action/feedback, reserve structure while loading, choose persistent notices for important information. |
| Filtering, search, overflow content | Keep query/filters discoverable, clearable and results understandable. Use meaningful truncation/fallback; ensure access to full data. |
| Fluid styles, forms, global header, login, text toolbar | Use layout guidance for real screen widths, group inputs by task, preserve shell navigation, logical keyboard order and error recovery; apply relevant security/accessibility constraints independently. |
| Status indicators | Combine visual symbol and clear text for state. Distinguish status, severity and action. |

## C-DATA
[Data visualization](https://www.carbondesignsystem.com/building-blocks/data-visualization/overview), [palettes](https://www.carbondesignsystem.com/building-blocks/data-visualization/color-palettes), [charts repository](https://github.com/carbon-design-system/carbon-charts). Select simple, flow, spatial or Gantt charts according to data relationships. Use chart anatomy, legible axes/units, meaningful legends and direct labeling, correct domain and scale. Use ordered categorical palette for discrete unrelated series; sequential for ordered quantities (stronger lightness contrast for high value depending on theme); divergent palette around meaningful midpoint; distinct alert colors only for status. Use source palette order and contrast, not the brand primary for every series. Dashboard density should support comparisons and immediate decisions; maintain coherent filters and accessible data alternatives. Review the official chart and dashboard examples for each chosen form. Chart implementation is a separate package and should be pinned when used.

## C-EXPERIENCES
[Universal Experiences](https://www.carbondesignsystem.com/building-experiences/overview) describes discover, learn, try, buy, onboard, use, get help, expand and end use. Read matching stage guidance for user goals, content and cross-product alignment. [Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai) covers AI experiences and disclosure; check current AI label/AI chat guidance, avoid unsupported claims about output certainty. [Carbon MCP](https://www.carbondesignsystem.com/getting-started/carbon-mcp/overview) is an optional official live knowledge/resource channel, when available and authorized. Use target package version and local source references as verification. [Carbon next](https://www.carbondesignsystem.com/carbon-next) is future direction, not stable v11 requirements.
