# Carbon implementation · v11

Prefer official [carbon repository](https://github.com/carbon-design-system/carbon), [developer guide](https://www.carbondesignsystem.com/getting-started/developing/overview) and platform-specific instructions.

Installed and pinned in the [validation package](../../../tests/provider-validation/package.json):

| Package | Version | Responsibility |
| --- | --- | --- |
| @carbon/react | 1.123.0 | Accessible React component APIs |
| @carbon/themes | 11.88.0 | Theme roles and component token groups |
| @carbon/type | 11.73.0 | Productive/expressive typography and styles |
| @carbon/layout | 11.65.0 | Spacing, breakpoints, grid |
| @carbon/colors | 11.64.0 | IBM palette |
| @ibm/plex | 6.4.1 | Font assets, OFL |

Use `@carbon/react` controlling variants and states through the component API; for another framework use official [web components](https://www.carbondesignsystem.com/getting-started/developing/web-components-tutorial) or relevant community integration after verifying compatibility and rights. Install Sass compatible with the pinned version or import `@carbon/styles/css/styles.css`. Use `@carbon/themes` / Sass theme maps and component token groups rather than writing replicas. `@carbon/layout.breakpoints`, spacing exports and `@carbon/type` role exports provide canonical numeric values. [tokens.json](tokens.json) is a small observation from these official packages to make routing and basic QA inspectable. The packages remain canonical.

Theme adaptation: select white/g10/g90/g100 and use Theme/Layer; map the brand to scoped variables e.g. `--cds-button-primary`, `--cds-button-primary-hover`, `--cds-button-primary-active`; derive state values, keep focus and status roles and test all themes in scope. For non-default brand type, use a scoped font stack plus token adjustments with optical review. The fixture exercises only white-theme CSS overrides. Default Carbon components and unchanged tokens are consumed from official package stylesheet.

For charts use [Carbon Charts](https://github.com/carbon-design-system/carbon-charts) with the official palette and accessible data representation; pin the applicable package. For AI or advanced product patterns check project status and version before bringing in additional libraries. Use the official [Carbon Builder skill](https://github.com/carbon-design-system/carbon-mcp/tree/main/public/skills/carbon-builder) and its targeted Carbon MCP queries when available. The official hosted service requires IBMid; consult its terms and keep package/release checks. Local sources and package revisions remain verifiable. See [engineering inventory](software-sources.md).

[Enterprise validation source](../../../tests/provider-validation/carbon.jsx) consumes actual Carbon React components with synthetic data.
