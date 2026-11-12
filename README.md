<div align="center">

# liquid

**Liquid glass components for React.**
Real lensing, light that follows the cursor, and springy, touchable motion — every property tunable.

[Installation](#installation) · [Quick start](#quick-start) · [Components](#components) · [Glass settings](#glass-settings) · [Theming](#theming) · [Roadmap](#roadmap)

![version](https://img.shields.io/badge/version-0.0.1-5ee7ff) ![react](https://img.shields.io/badge/react-18%20%7C%2019-61dafb) ![license](https://img.shields.io/badge/license-MIT-a78bfa) ![status](https://img.shields.io/badge/status-pre--release-ff7ab6)

</div>

---

## Why liquid

Most "glassmorphism" libraries stop at `backdrop-filter: blur()`. liquid follows Apple's **Liquid Glass** design language and goes further:

- **Real refraction.** Each component builds a displacement map shaped to its own size and corner radius. The rim bends the background like a curved slab of glass while the centre stays clear.
- **Chromatic aberration.** Optional rainbow fringing at the edges, the way real glass splits light.
- **Light that follows you.** A specular highlight and a rim light track the pointer. Turn them off, or tune the intensity.
- **Touchable controls.** Press and slide across a tab bar or segmented control and the selection turns into a glass lens that follows your finger. Switch and slider knobs become glass while you drag them.
- **Every matrix exposed.** Thickness, refraction, chromatic, liquidity, blur, saturation, brightness, shadow, dimming, tint — as props on any component, or app-wide with `<GlassProvider>`.
- **Built on Apple's guidelines.** Regular vs clear variants, 35% dimming for clear glass over bright content, prominent tint for primary actions only, and automatic support for Reduce Transparency, Increase Contrast and Reduce Motion.
- **Zero setup styling.** Ships a pre-compiled stylesheet. Works with or without Tailwind in your app, and contains no global reset.
- **No backend.** Pure client-side React. Nothing to host, nothing tracked.

## Installation

```bash
npm install liquid
```

Peer dependencies: `react` and `react-dom` 18 or newer.

Import the stylesheet once, at the root of your app:

```js
// main.jsx, App.jsx, or app/layout.jsx (Next.js)
import 'liquid/styles.css';
```

## Quick start

```jsx
import { useState } from 'react';
import { GlassCard, GlassButton, GlassTabBar } from 'liquid';
import 'liquid/styles.css';
import { Home, Search, Heart, User } from 'lucide-react'; // any icons work

export default function App() {
  const [tab, setTab] = useState('home');

  return (
    <>
      <GlassCard thickness={28} chromatic={0.4}>
        <h3>Liquid glass</h3>
        <p>Move your cursor over me.</p>
        <GlassButton prominent>Continue</GlassButton>
      </GlassCard>

      <GlassTabBar
        value={tab}
        onChange={setTab}
        items={[
          { value: 'home', label: 'Home', icon: <Home /> },
          { value: 'search', label: 'Search', icon: <Search /> },
          { value: 'saved', label: 'Saved', icon: <Heart /> },
          { value: 'profile', label: 'Profile', icon: <User /> },
        ]}
      />
    </>
  );
}
```

> **Tip:** glass needs something behind it. It looks best over photos, video, gradients or busy content — not over a flat colour.

## Components

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassSurface` | The base material. Put anything inside. | all [glass settings](#glass-settings), `children` |
| `GlassCard` | Glass card with slots (media on any side, leading, eyebrow, title, subtitle, badge, actions, footer), or free-form children. Renders as any element. | `media`, `mediaPosition`, `mediaInset`, `title`, `footer`, `padding`, `as`, `href`, `interactive`, `selected`, `classNames` |
| `GlassStatCard` | Dashboard metric: label, value, change vs last period, icon, sparkline. | `label`, `value`, `delta`, `deltaLabel`, `invertTrend`, `data`, `chart`, `size`, `loading` |
| `GlassTable` | Data table: sorting, search, pagination, single/multi selection, expandable rows, loading and empty states, sticky header, column footers. Every state controlled or uncontrolled; `manual*` for server-side data. | `columns`, `data`, `sortable`, `searchable`, `pageSize`, `selectionMode`, `renderExpanded`, `density`, `dividers`, `toolbar`, `labels`, `classNames` |
| `GlassCheckbox` | Checkbox with label, description and indeterminate state. | `checked`, `defaultChecked`, `onChange`, `indeterminate`, `label`, `size` |
| `Sparkline` | Tiny line / area / bar chart for cards and table cells. | `data`, `type`, `color`, `height`, `smooth` |
| `GlassButton` | Capsule button that swells under the pointer and springs back. | `size` (`sm`–`xl`), `prominent` |
| `GlassTabBar` | Floating tab bar. Tap, or press and slide across it. | `items`, `value`, `onChange`, `showLabels`, `fullWidth` |
| `GlassSegmented` | Segmented control with any number of options — text, icons, or both. | `options`, `value`, `onChange`, `showLabels`, `fullWidth` |
| `GlassSwitch` | Toggle. Click it or slide the knob; the knob turns to glass while touched. | `checked`, `defaultChecked`, `onChange` |
| `GlassSlider` | Slider whose thumb becomes a magnifying lens while dragged. | `value`, `defaultValue`, `min`, `max`, `step`, `onChange` |
| `GlassIconOrb` | Round glass button with an icon and optional label (photo tools, play/pause, quick actions). | `icon`, `label`, `labelPosition`, `size`, `prominent`, `active` |
| `GlassOrbGroup` | Row/column of icon orbs from an items array, with optional single/multiple toggle selection. | `items`, `size`, `orientation`, `selectable`, `value`, `onChange` |
| `GlassArrowButton` | Round glass previous/next button. | `direction`, `size`, `disabled` |
| `GlassPageDots` | Page indicator; current dot stretches into a pill and can fill as an autoplay timer. | `count`, `value`, `onChange`, `maxDots`, `progressDuration`, `surface` |
| `GlassCarousel` | Carousel with peeking slides, drag/swipe, keyboard, autoplay + pause, glass dots and arrows. Hero (centre) or shelf (start). | `items`/`renderItem` or children, `align`, `slideWidth`, `autoplay`, `interval`, `loop`, `dots`, `arrows`, `apiRef` |
| `GlassProductBar` | Floating, optionally sticky glass bar: title, links, secondary + primary action. | `title`, `subtitle`, `links`, `primaryAction`, `secondaryAction`, `sticky`, `linkAs` |
| `GlassMediaCard` | Rounded photo/video card with caption below, over a gradient, or on glass; floats glass controls over the media. | `media`, `title`, `description`, `captionPosition`, `overlay`, `aspectRatio` |
| `GlassBadge` | Status / count / tag label. Six tones or any colour; soft, solid, outline or glass; dot, pulse, icon, remove button. | `tone`, `appearance`, `size`, `dot`, `pulse`, `onRemove` |
| `GlassAvatar` | Photo, initials or icon; name-based colour; falls back to initials if the photo fails; status dot, ring, corner badge. | `src`, `name`, `size`, `shape`, `appearance`, `status`, `ring`, `badge` |
| `GlassAvatarGroup` | Overlapping avatars with “+N”, spread on hover, clickable. | `items`, `max`, `size`, `overlap`, `spreadOnHover`, `onItemClick`, `onMoreClick` |
| `GlassProgress` | Progress bar: label + value, tones, stacked segments, indeterminate, glass track. | `value`, `max`, `label`, `showValue`, `tone`, `size`, `segments`, `indeterminate` |
| `GlassProgressRing` | Circular progress with any centre content, optional glass disc. | `value`, `size`, `strokeWidth`, `tone`, `label`, `surface` |
| `GlassList` | iOS-style rows: leading, title, subtitle, trailing, chevron; inset dividers; buttons or links. | `items`, `onItemClick`, `dividers`, `density`, `title`, `footer`, `linkAs` |
| `GlassDescriptionList` | Label → value pairs in rows, stacked or a grid. | `items`, `layout`, `columns`, `dividers`, `valueAlign` |
| `GlassTimeline` | Activity / tracking timeline with dot or icon markers and pending steps. | `items`, `timePosition`, `markerSize`, `lineStyle`, `tone` |
| `GlassAccordion` | Collapsible sections; single or multiple; joined or separated glass. | `items`, `type`, `value`, `onChange`, `indicator`, `appearance` |
| `GlassBarList` | Ranked horizontal bars with labels inside (top pages, countries). | `items`, `sort`, `tone`, `limit`, `showShare`, `format` |
| `GlassProvider` | Sets default glass settings for everything inside it. | any glass setting |

### Tab bar and segmented content

Items accept any React node as an icon, and any number of entries:

```jsx
<GlassSegmented
  value={view}
  onChange={setView}
  fullWidth
  options={[
    { value: 'all', label: 'All', icon: <LayoutGrid /> },
    { value: 'photos', label: 'Photos', icon: <Image /> },
    { value: 'videos', label: 'Videos' },                    // text only
    { value: 'map', icon: <Map />, 'aria-label': 'Map' },    // icon only
  ]}
/>
```

Both controls support click, keyboard (arrow keys, Home, End) and press-and-slide.

### Hooks (advanced)

| Hook | Use it for |
| --- | --- |
| `useLiquidGlass(props, ref)` | Turn your own element into glass. Returns `ref`, `style`, `dataProps`, `handlers` and the `filter` element to render inside. |
| `usePointerLight(options)` | Just the pointer-following light, without refraction. |
| `useTableState(options)` | All of GlassTable's logic (sort, search, paging, selection, expansion) without markup — build a fully custom table. |
| `useControllable(value, defaultValue, onChange)` | Controlled/uncontrolled state helper used by every component. |
| `useAutoplay({ enabled, paused, interval, onTick, resetKey })` | Pausable timer (keeps elapsed time across pauses) — drives carousel autoplay. |

## Glass settings

Every component accepts these props. `<GlassProvider>` accepts them too, as defaults for its subtree.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'regular' \| 'clear'` | `'regular'` | Regular frosts for legibility. Clear is highly translucent — use only over rich media. |
| `light` | `boolean` | `true` | Pointer-following specular highlight and rim light. |
| `lightIntensity` | `number` | `0.9` | Highlight and rim strength, 0–1.5. |
| `thickness` | `number` | `26` | Width in px of the curved rim that bends light. |
| `refraction` | `number` | `60` | How strongly the rim bends the background, 0–100. `0` turns lensing off. |
| `chromatic` | `number` | `0.3` | Rainbow fringing at the rim, 0–1. |
| `liquidity` | `number` | `0` | Slowly flowing, wobbly distortion, 0–1. |
| `blur` | `number` | `6` / `0.5` | Frost blur in px (regular / clear). |
| `saturation` | `number` | `1.6` | Saturation of the backdrop. |
| `brightness` | `number` | `1.05` | Brightness of the backdrop. |
| `shadow` | `number` | `0.6` | Elevation shadow, 0–1. |
| `dim` | `boolean` | `false` | 35% dark layer — Apple's recommendation for clear glass over bright content. |
| `tint` | `string` | – | Stained-glass colour. Reserve for primary actions. |
| `radius` | `number \| string` | `28` | Corner radius. Tailwind `rounded-*` classes also work. |

```jsx
import { GlassProvider } from 'liquid';

<GlassProvider thickness={24} refraction={70} light={false}>
  <App />
</GlassProvider>
```

## Theming

Colours are CSS variables — override them on `:root` or on any parent element.

```css
:root {
  --lg-accent: #ff375f;               /* prominent buttons, slider fill */
  --lg-switch-on: #30d158;            /* switch track when on */
  --lg-tab-active: var(--lg-accent);  /* tint the selected tab (default: text colour) */
  --lg-radius: 24px;
  --lg-text: #f5f5f7;
}
```

Dark mode follows the OS. Force it with `data-theme="dark"` on `<html>` (or `class="dark"` on any parent); force light with `data-theme="light"`.

`className` overrides merge cleanly thanks to [tailwind-merge](https://github.com/dcastil/tailwind-merge) — `<GlassCard className="p-10">` replaces the default padding instead of fighting it.

## Browser support

| Browser | Experience |
| --- | --- |
| Chrome, Edge, Arc, Brave, Opera (Chromium) | Full: lensing, chromatic aberration, light, motion |
| Safari, Firefox | Frosted-glass fallback with the same light and motion |

Lensing uses `backdrop-filter: url(#svg-filter)`, which currently renders only in Chromium. Fallback is automatic — no configuration needed.

## Accessibility

- **Reduce Transparency** → glass becomes a solid panel.
- **Increase Contrast** → adds a visible outline.
- **Reduce Motion** → springs, stretch and slide animations are disabled.
- Tab bar and segmented controls use proper `tablist` / `radiogroup` roles with roving focus and full keyboard support. Switch and slider expose `switch` / `slider` roles and ARIA values.
- Icon-only items take an `aria-label`; when `showLabels={false}`, labels become the accessible names automatically.

## Framework notes

- **Next.js App Router:** the build is marked `"use client"`, so components can be imported directly into Server Component files.
- **Vite, CRA, Remix, Astro (React islands):** import and use — no plugin required.
- **Tailwind in your app:** optional. If you use it, your utility classes compose with liquid's.

## Design principles

liquid implements Apple's Human Interface Guidelines for Liquid Glass. In short:

1. Glass is for **controls and navigation**, floating above content — not for content itself.
2. Use it **sparingly**; don't stack glass on glass.
3. Use **regular** for most UI and **clear** only over rich media, dimmed when the content is bright.
4. Colour on glass is for the **primary action** only, applied to the background, not the label.
5. Controls **come alive when touched**: knobs turn to glass, buttons swell, selections slide.

The full list lives on the docs site's *Design guidelines* page.

---

## Developing liquid

```bash
git clone <repo-url> liquid
cd liquid
npm install
npm run dev     # docs site + live playground at http://localhost:5173
npm run build   # library build into dist/
```

The docs site shows every component over high-contrast photos, with a live **Customize** panel, generated **Code**, and a **Props** table. Use Chrome to see full refraction. A side-by-side lens test bench lives at `/playground/lab/`.

### Project structure

```
src/                     ← the npm package
  components/            one component per file (GlassButton.jsx, GlassTabBar.jsx, …)
  engine/                edgeMap.js (lens displacement map), GlassFilter.jsx (SVG filter)
  hooks/                 useLiquidGlass, usePointerLight, useSlidingSelection
  context.js             glass defaults, provider context, prop helpers
  styles.css             Tailwind v4 source → compiled to dist/styles.css
  index.js               public exports

playground/              ← docs site (not published)
  data/registry.js       one entry per component page
  demos/                 the live preview for each page
  pages/, layout/, ui/   site shell and building blocks
  assets/bg/             high-contrast background photos
```

### Adding a component

1. Create `src/components/GlassThing.jsx` (one component per file, JavaScript, Tailwind classes).
2. Accept the glass settings with `splitGlassProps` + `useLiquidGlass`.
3. Export it from `src/index.js`.
4. Add a demo in `playground/demos/ThingDemo.jsx` and an entry in `playground/data/registry.js`.
5. Check it in Chrome **and** Safari/Firefox (fallback), with Reduce Motion and Reduce Transparency on.

### Contributing

Issues and pull requests are welcome. Please keep to the house rules: plain JavaScript (no TypeScript), Tailwind v4 for styling, one component per `.jsx` file, and Apple's Liquid Glass guidelines for anything visual.

## Roadmap

**v0.1 — first public release**
- [x] Glass engine: per-element lensing, chromatic aberration, liquidity, pointer light
- [x] Surface, Card, Button, Tab Bar, Segmented, Switch, Slider
- [x] Docs site with live customization and code generation
- [ ] Publish to npm, LICENSE file, CHANGELOG
- [ ] TypeScript declaration files (`.d.ts`) for editor autocomplete

**v0.2 — data & commerce**
- [x] Table (sorting, search, paging, selection, expandable rows)
- [x] Stat card, sparkline, checkbox
- [ ] Shopping cart: product card, quantity stepper, cart drawer, checkout summary
- [ ] Input, Search field, Select / Menu, Popover, Modal / Sheet, Toast

**v0.3 — layouts**
- [ ] Navbar, Sidebar, Hero, Dashboard shell, Pricing, Footer
- [ ] Glass containers that blend and morph neighbouring shapes (Apple's `GlassEffectContainer`)

**v1.0 — target: 23 November 2026** (100+ components)
- [ ] Stable API, semantic versioning
- [ ] Automated tests and visual regression checks
- [ ] Hosted docs site

## License

MIT © liquid contributors

Background photos in the docs site come from [Unsplash](https://unsplash.com) via [Lorem Picsum](https://picsum.photos) and are used under the Unsplash License. They are not part of the published package.
