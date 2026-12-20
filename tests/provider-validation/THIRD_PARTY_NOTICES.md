# Third-party fonts and runtime dependencies

The validation sources depend on the exact npm versions in package-lock.json. No upstream runtime bundles or raw font binaries are committed. The published PDF samples may contain embedded glyph subsets from IBM Plex and Noto Sans SC, and the rendered image samples depict text set in those fonts and Geist.

- IBM Plex, Copyright © 2017 IBM Corp., Reserved Font Name Plex; [OFL terms](licenses/IBM-Plex-OFL.txt), [official repository](https://github.com/IBM/plex).
- Noto Sans SC, Google Inc., delivered through @fontsource-variable/noto-sans-sc 5.3.2; [OFL terms](licenses/Noto-Sans-SC-OFL.txt), [upstream fonts](https://github.com/notofonts/noto-cjk).
- Geist, Vercel and basement.studio, [OFL terms](licenses/Geist-OFL.txt), [official repository](https://github.com/vercel/geist-font).
- Carbon React, styles and foundation packages, [Apache-2.0](https://github.com/carbon-design-system/carbon/blob/main/LICENSE), official IBM design system. npm install includes the applicable package license materials. Project-specific fixture markup, synthetic data and custom CSS are original.
- React/React DOM and esbuild use MIT; Playwright uses Apache-2.0; Sass uses MIT (see their package notices). These are development/runtime dependencies.

When distributing built fixture code and font files, retain the associated upstream package license and notices. No IBM, Vercel or other third-party brand marks or photographs appear in the examples. Meridian Works is a synthetic example identity.
