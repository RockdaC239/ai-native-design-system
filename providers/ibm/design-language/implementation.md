# IBM Design Language implementation

Use [IBM Plex releases](https://github.com/IBM/plex/releases) or licensed @ibm/plex (tested 6.4.1). Load relevant language packages (Plex Chinese SC/TC are available from the Plex project; verify package/version and glyph coverage). Retain font notices. Avoid treating a UI library as the provider's cross-media implementation.

[tokens.json](tokens.json) provides a selected type scale, grid/base unit parameters and RGB palette subset. Full [color specifications](https://www.ibm.com/design/language/color#specifications) cover print values and hue families. If using the open @carbon/colors implementation for IBM RGB palette values, treat it as an explicitly shared foundation, not permission to import Carbon component styles. Consult licensed toolkit downloads where needed; no IBM brand assets copied.

For publishing, choose a live area and mini or baseline unit matching output. Example local A4 adaptation: 16mm margins (8 handheld mini-units), 4 equal columns, 4mm gutters (2 units), derive each width as (210−32−12)/4 = 41.5mm. Double-check source guides for larger display formats. Choose size/leading pairs and inspect PDF pages including Han/Latin typography. Set suitable trim, output profile and image effective resolution in actual production.

[Validation publication](../../../tests/provider-validation/idl.html) applies the A4 adaptation with original technical graphic, brand wordmark and measured fields.
