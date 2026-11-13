/** Apple HIG Liquid Glass rules, summarised for the Guidelines page. */
export const GUIDELINES = [
  ['Glass is for controls, not content', 'Liquid Glass forms a functional layer for controls and navigation that floats above content. Don’t make whole page sections or app backgrounds out of glass. Every glassform component is available in glass, content ones included (cards, tables, lists, chat messages), but we recommend glass for controls and navigation and the solid twin (Card, Table, List…) for content.'],
  ['Glass has a performance cost', 'Each glass element runs a live backdrop filter (blur, refraction, light) that the browser redraws whenever what’s behind it moves. Dozens of glass surfaces on one page, or glass on long scrolling content, can make a site feel slow, and we have seen this in our own pages. Keep glass to the bars, menus and controls people touch, and use the solid twins (or material="solid") for repeated content such as message lists, table rows and card grids.'],
  ['Use it sparingly', 'Limit glass to the most important functional elements. Overusing it in many custom controls makes the experience worse, and costs performance.'],
  ['Regular vs clear', 'Regular blurs and adjusts luminosity to keep text legible — use it for most components, especially text-heavy ones. Clear is highly translucent; only use it over visually rich backgrounds such as photos and video.'],
  ['Dim clear glass over bright content', 'If what sits under clear glass is bright, add a 35% dark dimming layer (the dim prop). Skip it when the content is already dark.'],
  ['Don’t stack glass on glass', 'Avoid overcrowding or layering glass elements on top of each other.'],
  ['Colour on glass, sparingly', 'Glass has no colour of its own — it takes colour from what’s behind it. Tint only the primary action (the prominent prop), and put colour on the background, not on the label.'],
  ['Controls come alive when touched', 'Knobs of sliders and toggles turn into glass during interaction; buttons swell and spring back under the finger.'],
  ['Concentric, rounded shapes', 'Capsules by default. When nesting, keep corner radii concentric with the container (inner radius = outer radius − padding).'],
  ['Respect accessibility settings', 'Reduce Transparency, Increase Contrast and Reduce Motion should remove or soften effects. liquid does this automatically.'],
];
