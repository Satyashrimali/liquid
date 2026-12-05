<div align="center">

# glassform

**Liquid glass components for React.**
Real lensing, light that follows the cursor, and springy, touchable motion — every property tunable.

[Installation](#installation) · [Quick start](#quick-start) · [Components](#components) · [Glass settings](#glass-settings) · [Theming](#theming) · [AI engine](#ai-engine) · [Roadmap](#roadmap) · [Contributors](CONTRIBUTORS.md)

![version](https://img.shields.io/badge/version-0.0.1-5ee7ff) ![react](https://img.shields.io/badge/react-18%20%7C%2019-61dafb) ![license](https://img.shields.io/badge/license-MIT-a78bfa) ![status](https://img.shields.io/badge/status-pre--release-ff7ab6)

</div>

---

## Why glassform

Most "glassmorphism" libraries stop at `backdrop-filter: blur()`. glassform follows Apple's **Liquid Glass** design language and goes further:

- **Real refraction.** Each component builds a displacement map shaped to its own size and corner radius. The rim bends the background like a curved slab of glass while the centre stays clear.
- **Chromatic aberration.** Optional rainbow fringing at the edges, the way real glass splits light.
- **Light that follows you.** A specular highlight and a rim light track the pointer. Turn them off, or tune the intensity.
- **Touchable controls.** Press and slide across a tab bar or segmented control and the selection turns into a glass lens that follows your finger. Switch and slider knobs become glass while you drag them.
- **Every matrix exposed.** Thickness, refraction, chromatic, liquidity, blur, saturation, brightness, shadow, dimming, tint — as props on any component, or app-wide with `<GlassProvider>`.
- **Built on Apple's guidelines.** Regular vs clear variants, 35% dimming for clear glass over bright content, prominent tint for primary actions only, and automatic support for Reduce Transparency, Increase Contrast and Reduce Motion.
- **Zero setup styling.** Ships a pre-compiled stylesheet. Works with or without Tailwind in your app, and contains no global reset.
- **No backend.** Pure client-side React. Nothing to host, nothing tracked.

## Who it's for

glassform is built for students putting together projects for internships, portfolios and coursework. Almost nobody writes UI by hand any more — you build with an AI assistant, and so do we. So the library is designed to be easy for an AI to read and use correctly, not only for a person.

## AI engine

> **Status: planned.** This is one of the main features of the docs site and is not built yet.

The AI engine will let an AI assistant read everything about a component — what it is, its props, a working example, the design rules around it — directly from the site, in a form made for models. No web scraping, no guessing from rendered HTML.

The goal is that it works with small models too, not only the largest ones: an assistant like Copilot or an older GPT model should be able to find the right component and use it correctly on the first try.

### Using glassform with an AI assistant today

Until the engine ships, point your assistant at these — each is small and self-contained:

| To find | Read |
| --- | --- |
| Every component and its key props | the [Components](#components) table in this file |
| Props shared by all components | [Glass settings](#glass-settings) in this file |
| The full list of exports | `src/index.js` |
| One component's source | `src/components/<category>/<Name>.jsx` (one component per file) |
| A component's full props table and code sample | its entry in `playground/data/entries/` |
| A working example | `playground/demos/<Name>Demo.jsx` |

## Installation

```bash
npm install glassform
```

Peer dependencies: `react` and `react-dom` 18 or newer.

Import the stylesheet once, at the root of your app:

```js
// main.jsx, App.jsx, or app/layout.jsx (Next.js)
import 'glassform/styles.css';
```

## Quick start

```jsx
import { useState } from 'react';
import { GlassCard, GlassButton, GlassTabBar } from 'glassform';
import 'glassform/styles.css';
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

42 components in eight categories, the same ones the docs site and `src/index.js` use.

**Surfaces**

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassSurface` | The base material. Put anything inside. | all [glass settings](#glass-settings), `children` |
| `GlassCard` | Glass card with slots (media on any side, leading, eyebrow, title, subtitle, badge, actions, footer), or free-form children. Renders as any element. | `media`, `mediaPosition`, `mediaInset`, `title`, `footer`, `padding`, `as`, `href`, `interactive`, `selected`, `classNames` |
| `GlassPricingCard` | One plan on a pricing page: icon, name, tagline, price and small print, button, “Everything in Free, plus:” checklist with “New” labels and not-included items; highlight the recommended plan. | `name`, `price`, `period`, `cta`, `ctaNote`, `featuresTitle`, `features`, `highlighted`, `badge` |
| `GlassDivider` | Thin line, optionally with a label (“OR” on a login card). Horizontal or vertical. | `label`, `labelPosition`, `orientation`, `lineStyle`, `spacing` |

**Actions**

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassButton` | Capsule button that swells under the pointer and springs back. `magnetic` makes it lean toward the pointer; `state` (or an onClick that returns a Promise) shows loading → success / error in place. | `size` (`sm`–`xl`), `prominent`, `magnetic`, `state`, `stateContent` |
| `GlassIconOrb` | Round glass button with an icon and optional label (photo tools, play/pause, quick actions). | `icon`, `label`, `labelPosition`, `size`, `prominent`, `active` |
| `GlassOrbGroup` | Row/column of icon orbs from an items array, with optional single/multiple toggle selection. | `items`, `size`, `orientation`, `selectable`, `value`, `onChange` |
| `GlassArrowButton` | Round glass previous/next button. | `direction`, `size`, `disabled` |

**Inputs**

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassTextField` | Text input with label, help text, error, icons or add-ons on either side, clear button, character count. `multiline` makes it a textarea that can grow. | `value`, `onChange`, `label`, `description`, `error`, `leading`, `trailing`, `clearable`, `showCount`, `multiline`, `size` |
| `GlassSearchField` | Search box: magnifier, clear button, Enter submits, Escape clears, a shortcut (`/`, `mod+k`) focuses it from anywhere. | `value`, `onChange`, `onSubmit`, `shortcut`, plus every GlassTextField prop |
| `GlassNumberField` | Number input with − / + buttons, arrow-key stepping, min / max, prefix or suffix. | `value`, `onChange`, `min`, `max`, `step`, `controls`, `leading`, `trailing` |
| `GlassSelect` | Pick one or several from a glass list under the field. Search, groups, icons, descriptions, keyboard, form-ready with `name`. | `options`, `value`, `onChange`, `multiple`, `searchable`, `clearable`, `placeholder`, `renderOption`, `renderValue` |
| `GlassCheckbox` | Checkbox with label, description and indeterminate state. | `checked`, `defaultChecked`, `onChange`, `indeterminate`, `label`, `size` |
| `GlassRadioGroup` | Pick one: plain radio buttons, or each option on its own card. Native radios underneath. | `options`, `value`, `onChange`, `appearance`, `orientation`, `controlPosition`, `size` |
| `GlassSwitch` | Toggle. Click it or slide the knob; the knob turns to glass while touched. | `checked`, `defaultChecked`, `onChange` |
| `GlassSlider` | Slider whose thumb becomes a magnifying lens while dragged. | `value`, `defaultValue`, `min`, `max`, `step`, `onChange` |
| `GlassSegmented` | Segmented control with any number of options — text, icons, or both. The selection slides as a glass lens, a flat pill or an underline. | `options`, `value`, `onChange`, `showLabels`, `fullWidth`, `indicator`, `surface` |

**Overlays**

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassModal` | Dialog over a dimmed, blurred page, on the native `<dialog>` (focus kept inside, page inert and not scrollable, Escape closes). `placement` bottom / left / right makes a sheet or drawer. | `open`, `onOpenChange`, `trigger`, `title`, `description`, `footer`, `placement`, `size`, `dismissible` |
| `GlassPopover` | Glass panel next to a trigger: filters, quick settings, small forms. | `trigger`, `open`, `onOpenChange`, `placement`, `offset`, `width`, `matchWidth` |
| `GlassMenu` | Dropdown menu of actions: icons, shortcuts, check marks, danger tone, submenus (an item with `items`), separators and labels, full keyboard support. | `trigger`, `items`, `onSelect`, `size`, `placement`, `submenuPlacement`, `renderItem` |
| `GlassTooltip` | Short label in a glass bubble with an arrow, on hover or keyboard focus. | `content`, `placement`, `delay`, `arrow`, `maxWidth` |
| `GlassToaster` + `toast()` | Notifications that stack in a corner and close on their own. `toast.success / error / warning / info`, actions, in-place updates. | `position`, `duration`, `max`, `width`, `renderToast` |

Popover, menu, select list, tooltip and toaster open in the browser's top layer, so no parent can clip them (overflow, transforms) and glass inside glass still sees the page. Each flips to the other side when there's no room.

**Navigation**

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassNavbar` | Site / app navigation bar: brand, links, actions. Links fold into a menu when the bar gets narrow. A link with `menu` becomes a mega menu (and an expanding section in the folded menu). Floating or a flush full-width bar; optionally sticky. | `brand`, `links`, `actions`, `align`, `appearance`, `collapsed`, `sticky`, `linkAs`, `colors` |
| `GlassMegaMenu` | Large dropdown for site navigation: columns of links with headings, descriptions, icons and ↗ external marks, plus a footer row. Hover, click or keyboard. | `label`, `columns`, `footer`, `openOnHover`, `placement`, `width`, `linkAs`, `onSelect` |
| `GlassBreadcrumb` | “Product / Artifacts” trail; last item is the current page; long trails fold into “…”. | `items`, `separator`, `maxItems`, `linkAs`, `size` |
| `GlassFooter` | Marketing-site footer: brand, link columns (groups stack), social links, language picker, fine print. Columns wrap on their own. | `brand`, `description`, `brandExtra`, `columns`, `social`, `actions`, `legal`, `surface` |
| `GlassSidebar` | Vertical navigation for apps and dashboards: header, grouped links with icons and badges, extra scrolling content (e.g. a chat list) as `children`, footer. Collapses to an icon-only rail. | `sections` / `items`, `value`, `onChange`, `collapsed`, `collapsible`, `header`, `children`, `footer`, `height`, `sticky`, `size`, `colors`, `renderItem` |
| `GlassTabBar` | Floating tab bar. Tap, or press and slide across it. The selection slides as a glass lens, a flat pill or an underline. | `items`, `value`, `onChange`, `showLabels`, `fullWidth`, `indicator`, `surface` |
| `GlassProductBar` | Floating, optionally sticky glass bar: title, links, secondary + primary action. | `title`, `subtitle`, `links`, `primaryAction`, `secondaryAction`, `sticky`, `linkAs` |
| `GlassPageDots` | Page indicator; current dot stretches into a pill and can fill as an autoplay timer. | `count`, `value`, `onChange`, `maxDots`, `progressDuration`, `surface` |

**AI chat**

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassChatComposer` | The message box: grows as you type, Enter sends (Shift+Enter new line, IME-safe), send becomes stop while streaming, files from a + menu, the picker, drop or paste; slots for chips, model picker, mic, disclaimer. | `value`, `onChange`, `onSubmit`, `streaming`, `onStop`, `onFiles`, `addMenu`, `leading`, `trailing`, `attachments`, `footer`, `maxRows` |
| `GlassMessage` | One chat message: user bubble on the right, assistant reply on the left as streaming Markdown; avatar, name, time, attachments, thinking block, actions on hover or always. | `role`, `content`, `streaming`, `smooth`, `thinking`, `actions`, `showActions`, `bubble`, `avatar` |
| `GlassMessageActions` | Copy (✓ Copied), retry, edit, thumbs up / down, share and your own buttons, each with a tooltip. | `copyText`, `onRetry`, `onEdit`, `feedback`, `onFeedback`, `onShare`, `items` |
| `GlassMarkdown` | Markdown for AI replies with a built-in parser: headings, emphasis, links, lists and task lists, tables, quotes, code. No raw HTML; unsafe links dropped; streaming-safe. | `children`, `streaming`, `size`, `codeBlock`, `components`, `linkTarget` |
| `GlassCodeBlock` | Code with language / file name and copy button, coloured by a small built-in highlighter or your own (Shiki, Prism). | `code`, `language`, `filename`, `highlight`, `lineNumbers`, `wrap`, `maxHeight`, `streaming`, `surface` |
| `GlassThinkingBlock` | The model’s reasoning folded into one line: shimmering “Thinking…” with the latest step, then “Thought for 7s”; expands to the full text. | `active`, `duration`, `summary`, `open`, `maxHeight` |
| `GlassStreamingText` | Text arriving from a streaming API: caret, Markdown as it comes, optional smoothing of uneven chunks. | `text`, `streaming`, `smooth`, `speed`, `markdown`, `caret` |
| `GlassTypingIndicator` | Bouncing dots, a pulsing mark or shimmering “Thinking…” while waiting. | `type`, `label`, `icon`, `bubble` |
| `GlassAppShell` | Page layout for chat apps and tools: sidebar, main area, and a right-hand panel resized by dragging (or ← / →). On phones the sidebar becomes a drawer and the panel a full-width sheet. | `sidebar`, `header`, `children`, `panel`, `panelOpen`, `panelWidth`, `resizable`, `panelSurface`, `sidebarOpen`, `breakpoint`, `height` |
| `GlassConversationList` | The chat list: Starred / Recents sections, the open chat highlighted, a “…” menu per row (submenus allowed), rename in place, times, empty hints. | `sections` / `items`, `value`, `onChange`, `actions`, `onAction`, `onRename`, `showTime`, `showActions`, `size`, `surface` |
| `GlassAccountButton` | The signed-in person at the bottom of a sidebar: avatar, name, plan or email; opens the account menu. Avatar only when collapsed. | `name`, `subtitle`, `src`, `menu`, `menuHeader`, `onSelect`, `placement`, `collapsed`, `size` |
| `GlassModelPicker` | “Model · Effort ⌄” button for a chat box: models with descriptions and badges, a More models fold, an effort control and an extended-thinking switch. | `models`, `value`, `onChange`, `efforts`, `effort`, `onEffortChange`, `thinking`, `onThinkingChange`, `placement`, `width` |

**Settings**

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassSettingsLayout` | Settings page: grouped section list with icons and search on the left, the open section on the right. Becomes list → detail with a back button when the layout itself is narrow (phone, small modal). | `sections`, `value`, `onChange`, `children`, `search`, `heading`, `navWidth`, `breakpoint` |
| `GlassSettingsSection` | A titled group of settings rows with dividers; flat or on a card. | `title`, `description`, `actions`, `dividers`, `surface` |
| `GlassSettingsRow` | Label + description, control on the right or stacked; wires the text to the control for screen readers. Without a control: a “›” link row. | `label`, `description`, `control`, `stacked`, `onClick`, `href`, `value`, `tone` |
| `GlassChoiceCards` | Pick one by picture (Light / Match system / Dark). Radio group with arrow keys. | `options`, `value`, `onChange`, `columns`, `aspectRatio`, `labelPosition` |
| `GlassCallout` | Info / success / warning / problem note with icon, title, action and dismiss. | `tone`, `title`, `action`, `onDismiss`, `appearance`, `live` |
| `GlassKbd` | Keyboard shortcut in the platform’s own names: `mod+shift+,` → ⌘⇧, on Mac, Ctrl+Shift+, elsewhere. | `keys`, `appearance`, `mac`, `size` |

**Workspace**

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassCommandPalette` | Search window (“Search chats”): ⌘K / Ctrl+K opens it, filters as you type, grouped results, ↑ ↓ Enter, Escape. Combobox + listbox for screen readers. | `sections` / `items`, `onSelect`, `shortcut`, `query`, `onQueryChange`, `filter`, `loading`, `empty` |
| `GlassArtifactPanel` | Frame for a generated document or app beside the chat: title, Preview / Code, version stepper, actions, “…” menu, close. | `title`, `preview`, `code`, `language`, `view`, `versions`, `version`, `menu`, `onClose`, `streaming` |
| `GlassShareDialog` | Share window: Private / Anyone with the link (or your options), Create link, the link with Copy. | `access`, `onAccessChange`, `accessOptions`, `url`, `onCreateLink`, `note`, `trigger` |
| `GlassProjectCard` | A project in a grid: name, description, members, updated, label, star, “…” menu; the whole card opens it. | `title`, `description`, `updated`, `badge`, `starred`, `members`, `href`, `actions`, `onAction` |
| `GlassFileCard` | A file: type icon or thumbnail, name and size, upload progress, error with retry, remove. Chip or tile. | `file`, `name`, `size`, `progress`, `error`, `onRetry`, `onRemove`, `appearance` |
| `GlassDropzone` | Drop or click to add files; checks type and size and lists what was left out. | `onFiles`, `onReject`, `accept`, `maxSize`, `multiple`, `appearance` |
| `GlassCopyField` | Read-only value with a Copy button (links, keys, commands); can be masked. | `value`, `label`, `mono`, `mask`, `onCopy` |
| `GlassEmptyState` | Icon, title, help text and an action for empty lists and “no results”. | `icon`, `title`, `description`, `actions`, `appearance` |

**Data display**

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassTable` | Data table: sorting, search, pagination, single/multi selection, expandable rows, loading and empty states, sticky header, column footers. Every state controlled or uncontrolled; `manual*` for server-side data. | `columns`, `data`, `sortable`, `searchable`, `pageSize`, `selectionMode`, `renderExpanded`, `density`, `dividers`, `toolbar`, `labels`, `classNames` |
| `GlassList` | iOS-style rows: leading, title, subtitle, trailing, chevron; inset dividers; buttons or links. | `items`, `onItemClick`, `dividers`, `density`, `title`, `footer`, `linkAs` |
| `GlassDescriptionList` | Label → value pairs in rows, stacked or a grid. | `items`, `layout`, `columns`, `dividers`, `valueAlign` |
| `GlassTimeline` | Activity / tracking timeline with dot or icon markers and pending steps. | `items`, `timePosition`, `markerSize`, `lineStyle`, `tone` |
| `GlassAccordion` | Collapsible sections; single or multiple; joined or separated glass. | `items`, `type`, `value`, `onChange`, `indicator`, `appearance` |
| `GlassAvatar` | Photo, initials or icon; name-based colour; falls back to initials if the photo fails; status dot, ring, corner badge. | `src`, `name`, `size`, `shape`, `appearance`, `status`, `ring`, `badge` |
| `GlassAvatarGroup` | Overlapping avatars with “+N”, spread on hover, clickable. | `items`, `max`, `size`, `overlap`, `spreadOnHover`, `onItemClick`, `onMoreClick` |
| `GlassBadge` | Status / count / tag label. Six tones or any colour; soft, solid, outline or glass; dot, pulse, icon, remove button. | `tone`, `appearance`, `size`, `dot`, `pulse`, `onRemove` |

**Charts & progress**

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassStatCard` | Dashboard metric: label, value, change vs last period, icon, sparkline. `animate` counts the value up. | `label`, `value`, `animate`, `delta`, `deltaLabel`, `invertTrend`, `data`, `chart`, `size`, `loading` |
| `AnimatedNumber` | A number that counts up when it scrolls into view and between values when it changes. Any Intl format, prefix, suffix. | `value`, `from`, `duration`, `easing`, `format`, `formatOptions`, `startOnView` |
| `Sparkline` | Tiny line / area / bar chart for cards and table cells. | `data`, `type`, `color`, `height`, `smooth` |
| `GlassBarList` | Ranked horizontal bars with labels inside (top pages, countries). | `items`, `sort`, `tone`, `limit`, `showShare`, `format` |
| `GlassProgress` | Progress bar: label + value, tones, stacked segments, indeterminate, glass track. | `value`, `max`, `label`, `showValue`, `tone`, `size`, `segments`, `indeterminate` |
| `GlassProgressRing` | Circular progress with any centre content, optional glass disc. | `value`, `size`, `strokeWidth`, `tone`, `label`, `surface` |

**Media**

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassMediaCard` | Rounded photo/video card with caption below, over a gradient, or on glass; floats glass controls over the media. | `media`, `title`, `description`, `captionPosition`, `overlay`, `aspectRatio` |
| `GlassCarousel` | Carousel with peeking slides, drag/swipe, keyboard, autoplay + pause, glass dots and arrows, thumbnails, parallax, and a full-screen lightbox on click. Hero (centre) or shelf (start). | `items`/`renderItem` or children, `align`, `slideWidth`, `autoplay`, `interval`, `loop`, `dots`, `arrows`, `apiRef`, `thumbnails`, `parallax`, `lightbox` |
| `GlassSlideshow` | Full slides that replace each other with a transition (fade, slide, zoom, Ken Burns, blur, wipe, stack, flip); captions rise in line by line. Autoplay with the current glass dot as the timer, glass arrows and play button, swipe, keys. | `items` (`{ src, kicker, title, text }`), `renderItem`, `renderCaption`, `effect`, `duration`, `autoplay`, `interval`, `controls`, `captionPosition`, `aspectRatio` |
| `GlassLightbox` | Full-screen viewer for photos or any content: glass arrows and close button, counter, captions, arrow keys, swipe. | `items`, `open`, `onOpenChange`, `index`, `renderItem`, `renderCaption`, `loop` |

**Backgrounds** — full-bleed boxes with content on top (or `className="absolute inset-0"` as a layer). The WebGL ones react to the pointer and to presses, draw at a reduced `resolution` where the effect is smooth, stop off screen, and draw one still frame with Reduce Motion. All take `base`, `speed`, `paused`, `grain`.

| Component | What it is | Key props |
| --- | --- | --- |
| `LiquidBackground` | WebGL. Swirling liquid colour; the pointer stirs it, a press drops a ring into it. | `palette`, `scale`, `swirl`, `intensity`, `flow` |
| `SilkBackground` | WebGL. Satin folds in one colour with glossy highlights; the light follows the pointer. | `color`, `scale`, `angle`, `sheen`, `depth`, `interactive` |
| `OrbBackground` | WebGL. A living ring of light with plasma inside that reaches for the pointer and flares on press. | `palette`, `size`, `ringWidth`, `intensity`, `reach`, `offset` |
| `LightRaysBackground` | WebGL. Volumetric light shafts with dust, leaning towards the pointer. | `color`, `origin`, `spread`, `density`, `intensity`, `length`, `follow`, `dust` |
| `AuroraBackground` | WebGL. Northern-lights curtains with rising rays over a starry sky. | `palette`, `intensity`, `height`, `wave`, `stars` |
| `IridescentBackground` | WebGL. Oil-on-water colour that shifts through the spectrum. | `color`, `amount`, `scale`, `stir` |
| `DotFieldBackground` | WebGL. A dot grid with a glass-like lens under the pointer; shockwave on press. | `palette`, `spacing`, `dotSize`, `lensSize`, `strength`, `ripple` |
| `TunnelBackground` | WebGL. Streaks of light rushing from a vanishing point that follows the pointer. | `palette`, `density`, `streak`, `intensity`, `follow` |
| `GalaxyBackground` | WebGL. A spiral galaxy turning in twinkling stars; three star depths drift with the pointer. | `palette`, `arms`, `twist`, `density`, `core`, `tilt`, `parallax` |
| `CausticsBackground` | WebGL. Sunlight on a pool floor; pointer ripples, a press drops a stone. | `color`, `deep`, `scale`, `intensity`, `ripple` |
| `LightningBackground` | WebGL. Branching strikes that light the clouds; press to call a bolt down. | `color`, `interval`, `intensity`, `branches`, `clouds` |
| `PlasmaBackground` | WebGL. Molten neon folds with bright ridges, pulled by the pointer. | `palette`, `scale`, `intensity`, `glow`, `warp` |
| `RetroGridBackground` | WebGL. Synthwave grid rushing under a striped sun. | `gridColor`, `sunTop`, `sunBottom`, `sky`, `horizon`, `cells`, `sunSize` |
| `GlyphRainBackground` | Canvas. Columns of glyphs pouring down; faster near the pointer. | `glyphs`, `palette`, `headColor`, `fontSize`, `density`, `trail` |
| `MeshBackground` | CSS. Soft colour blobs drifting and melting together; one can follow the pointer. | `palette`, `intensity`, `softness`, `scale`, `interactive`, `blendMode` |
| `WavesBackground` | Canvas. Lines flowing like silk, or rolling layers of colour. | `appearance`, `palette`, `lineCount`, `amplitude`, `wavelength`, `position` |
| `ParticlesBackground` | Canvas. Floating network, rising bubbles or a warp starfield; the pointer pushes or pulls. | `mode`, `count`, `palette`, `links`, `pointer` |
| `PatternBackground` | CSS. Dots, grid, lines, diagonal, plus or checks that fade out; glow, drift, pointer spotlight. | `pattern`, `size`, `color`, `fade`, `glow`, `drift`, `spotlight` |
| `GrainOverlay` | Film-grain layer to stop banding on your own gradients. | `opacity`, `blendMode` |

**Motion & scroll** — scroll-linked parts write styles directly (no re-renders). They follow the window; pass `scrollContainer` when the content scrolls inside a box.

| Component | What it is | Key props |
| --- | --- | --- |
| `Reveal` | Animates content in as it scrolls into view; `stagger` brings a grid in card by card. | `effect` (`fade`, `up`, `down`, `left`, `right`, `zoom`, `blur`, `flip`, `clip`), `distance`, `duration`, `delay`, `stagger`, `once`, `threshold` |
| `TextReveal` | A paragraph that lights up word by word as you scroll through it. | `effect`, `dimOpacity`, `softness`, `start`, `end` |
| `Parallax` | Content moving faster or slower than the scroll, with optional scale, turn and fade. | `distance`, `axis`, `scale`, `rotate`, `fade` |
| `ScrollShowcase` | Product feature tour: text steps scroll by, a pinned media panel changes to match, glass dots jump between steps. Stacks on narrow screens. | `steps`, `transition`, `mediaPosition`, `mediaHeight`, `stepHeight`, `dots`, `onStepChange` |
| `ScrollZoom` | Launch hero: the section pins and a framed photo or video grows from a rounded card to fill the view; intro fades out, your call to action fades in. | `media`, `intro`, `children`, `length`, `startScale`, `startRadius`, `zoom`, `dim` |
| `HorizontalScroll` | Pinned shelf: scrolling down slides a row of cards sideways. | `children`, `header`, `gap`, `padding`, `progress` |
| `GlassScrollProgress` | Reading progress: a glowing bar, a glass back-to-top ring, or a glass pill with label and percentage. | `appearance`, `placement`, `target`, `showAfter`, `backToTop`, `label` |
| `ScrollMask` | Pinned reveal: media seen through giant letters, a circle or a diamond that grows until it fills the view. | `media`, `shape`, `text`, `color`, `length`, `children` |
| `ScrollTilt` | A screenshot tipped back in 3D that stands up flat as it arrives; device, glass or no frame. | `children`, `header`, `frame`, `rotate`, `startScale` |
| `ScrollTimeline` | Timeline whose beam fills as you read; dots light up, entries slide in. | `items`, `layout`, `palette`, `readLine` |
| `ParallaxColumns` | Photo columns sliding past each other as you scroll. | `items`, `columns`, `distance`, `height`, `gap` |
| `ScrollStack` | Cards pin and pile into a deck as you scroll; covered cards shrink back and dim. | `stickyTop`, `stackGap`, `spacing`, `scaleStep`, `dim`, `rotate` |
| `Marquee` | Endless row or column of logos, quotes or cards; pauses on hover and focus. | `speed`, `direction`, `gap`, `pauseOnHover`, `fade` |

**Feedback** — what happens after you press.

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassPaymentButton` | Pay button that shrinks into a spinning glass circle, then grows back green with a drawn tick (and confetti) or red with a shaking cross. Return a Promise from `onPay`. | `onPay`, `status`, `successText`, `errorText`, `morph`, `celebrate`, `resetAfter` |
| `GlassTransactionStatus` | The card after paying: processing → big tick, amount, receipt lines and confetti, or a cross with retry. Any action, your own titles. | `status`, `amount`, `currency`, `details`, `actions`, `markAppearance`, `celebrate` |
| `StatusMark` | Animated status icon: spinner that closes into a ring and draws a tick, a shaking cross, pulsing warning, info. Sparks and ripples. | `status`, `appearance`, `size`, `burst`, `ripple`, `playKey` |
| `ActionFeedback` | Wrap anything to react when `play` changes: shake, pop, pulse, bounce, wiggle, jelly, glow, flash. | `play`, `effect`, `intensity`, `color` |
| `Confetti` / `confetti()` | Fluttering paper confetti from a button or the window; cannons and fireworks presets. | `fire`, `preset`, `options` / `count`, `spread`, `velocity`, `palette`, `shapes` |

**Text effects**

| Component | What it is | Key props |
| --- | --- | --- |
| `SplitText` | A headline arriving letter by letter or word by word: rise, mask, blur, flip, scale, drop, swing. On view, mount or hover. | `by`, `effect`, `stagger`, `duration`, `trigger` |
| `RotatingText` | One word that keeps changing, letters leaving and arriving, the space resizing; optionally on a glass pill. | `words`, `effect`, `interval`, `stagger`, `surface` |
| `ScrambleText` | Text that decrypts itself through random glyphs. | `duration`, `speed`, `from`, `trigger`, `characters` |
| `GradientText` | A gradient flowing through the letters, or a sheen sweeping across them. | `appearance`, `palette`, `duration`, `angle` |
| `ScrollVelocity` | Big type drifting sideways that races, leans and turns round with the scroll. | `speed`, `velocity`, `direction`, `skew`, `reverseOnScrollUp` |

**Interactive**

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassLens` | A drop of liquid glass that follows the pointer and bends whatever is underneath (the real refraction engine). | `size`, `ease`, `always`, `hideCursor`, glass settings |
| `GlassDock` | macOS-style dock on glass: icons magnify under the pointer, labels, open-app dots. | `items`, `size`, `magnification`, `distance`, `showLabels`, `onSelect` |
| `GlassTiltCard` | Glass card tilting in 3D towards the pointer, with glare and holographic foil. | `maxTilt`, `hoverScale`, `glare`, `holo`, `perspective` |
| `RingGallery` | 3D ring of photos or cards: drag with momentum, snaps to the front, turns by itself. | `items`, `renderItem`, `itemWidth`, `autoRotate`, `snap`, `onActiveChange` |

**App-wide settings**

| Component | What it is | Key props |
| --- | --- | --- |
| `GlassProvider` | Sets default glass settings for everything inside it. | any glass setting |
### Non-glass components

Not everything should be glass. Every component also ships as an ordinary opaque one under the plain name — drop the `Glass` prefix:

```jsx
import { Card, Button, Table, Navbar, Switch } from 'glassform';

<Card title="Invoice #204">
  <Button prominent>Pay now</Button>
</Card>
```

`Surface`, `Card`, `Button`, `IconOrb`, `OrbGroup`, `ArrowButton`, `TextField`, `SearchField`, `NumberField`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `Slider`, `Segmented`, `Modal`, `Popover`, `Menu`, `Tooltip`, `Toaster`, `Navbar`, `Sidebar`, `TabBar`, `ProductBar`, `PageDots`, `Table`, `List`, `DescriptionList`, `Timeline`, `Accordion`, `Avatar`, `AvatarGroup`, `Badge`, `StatCard`, `BarList`, `Progress`, `ProgressRing`, `MediaCard`, `Carousel`, `Slideshow`, `Lightbox`, `ScrollProgress`, `Dock`, `TiltCard`, `PaymentButton`, `TransactionStatus`, `AppShell`, `ConversationList`, `AccountButton`, `ModelPicker`, `ChatComposer`, `Message`, `MessageActions`, `Markdown`, `CodeBlock`, `ThinkingBlock`, `StreamingText`, `TypingIndicator`, `SettingsLayout`, `SettingsSection`, `SettingsRow`, `ChoiceCards`, `Callout`, `Kbd`, `MegaMenu`, `Breadcrumb`, `Footer`, `PricingCard`, `Divider`, `CommandPalette`, `ArtifactPanel`, `ShareDialog`, `ProjectCard`, `FileCard`, `Dropzone`, `CopyField`, `EmptyState`.

We recommend Apple’s rule: glass for controls and navigation, these solid components for content (message lists, panels, tables, card grids). Each glass element runs a live backdrop filter, and many of them on one page can make it slow.

They take the same props and behave the same; only the material differs (no lens, frost or light, and no per-element filter, so they are also the cheapest to render). On a non-glass component:

- `variant="clear"` is an outline: transparent with a border.
- `prominent` / `tint` fill the surface with the colour.
- `shadow` and `radius` work as usual; the lens settings do nothing.
- Colours come from `--lg-solid` (surface), `--lg-solid-border` and `--lg-text`.

Two other ways to get the same thing: `material="solid"` on a single glass component, or `<GlassProvider material="solid">` to switch a whole page or section. Inside a non-glass component, set `material="glass"` on a child to bring glass back for that one element.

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
| `useResizable({ size, defaultSize, onSizeChange, min, max, side })` | Drag / keyboard resize logic for a split pane — drives GlassAppShell’s panel handle. |
| `useMediaQuery(query)` | True while a CSS media query matches. |
| `useCopy(resetAfter)` | `{ copied, copy(text) }`: clipboard copy with a short “copied” state (and a fallback for older browsers). |
| `useAutoGrow(ref, value, { minRows, maxRows })` | Grow a textarea with its content — drives the composer. |
| `useSmoothText(text, { enabled, speed, streaming })` | Turn uneven streamed chunks into a steady typing pace. |
| `useElementWidth()` | `[ref, width]`: an element’s live width, for layouts that adapt to their own space (drives GlassSettingsLayout). |
| `useInView(ref, { threshold, rootMargin, once, scrollContainer })` | True once (or while) an element is in view — drives Reveal. |
| `useScrollProgress(ref, onScroll, { scrollContainer })` | Calls `onScroll({ top, height, vh, cover, contain })` once per frame as an element moves through the view, without re-rendering — drives the scroll components. `measureScroll`, `scrollToElement` and `remap` are the helpers behind it. |
| `useReducedMotion()` | True when the user asked for reduced motion. |
| `useShader({ fragment, uniforms, speed, still, resolution })` | Run your own GLSL fragment shader full-screen on a canvas, with pointer, press and time uniforms, pausing off screen — drives the WebGL backgrounds. `paletteUniforms(colors)` and `toRgb(color)` help with colours. |
| `useCanvasLoop({ setup, draw, still })` | A 2D canvas animation filling its parent: pixel-density sizing, stops off screen and in hidden tabs, pointer position — drives the canvas backgrounds. |
| `formatShortcut(keys, mac)` | `'mod+shift+k'` → `['⌘', '⇧', 'K']` or `['Ctrl', 'Shift', 'K']`. |
| `parseMarkdown(src)` / `markdownToText(src)` / `tokenize(code, lang)` | The Markdown parser (a plain tree), a plain-text version for copy buttons, and the code tokenizer. |
| `usePopover({ open, anchorId, placement, offset, matchWidth, onDismiss })` | Your own floating panel: shows a `popover="manual"` element in the top layer next to an anchor, keeps it placed, closes on Escape / outside press. `placeFloating(anchor, el, placement)` is just the placement maths. |
| `useMagnetic(ref, { strength, range })` | Make any element lean toward the pointer as it comes near (what `magnetic` on GlassButton uses). |

### Templates

Full apps built only from glassform components, in the docs site:

- **Aurora: AI chat app** (`/templates/aurora`, source in `playground/templates/aurora/`). Home page with mega menus, pricing and FAQ; sign in; new chat; streaming replies with thinking, Markdown, code and artifacts in a resizable side panel; ⌘K search; chats; projects with files and instructions; settings; a drawer and sheets on phones. Dark grey theme; glass for navigation and controls, solid for content. Replies are samples (`auroraReplies.js`): swap `replyFor` for your model API. State lives in `localStorage`.

## Glass settings

Every component accepts these props. `<GlassProvider>` accepts them too, as defaults for its subtree.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `material` | `'glass' \| 'solid'` | `'glass'` | Solid is an ordinary opaque surface. See [Non-glass components](#non-glass-components). |
| `variant` | `'regular' \| 'clear'` | `'regular'` | Regular frosts for legibility. Clear is highly translucent — use only over rich media. |
| `light` | `boolean` | `true` | Pointer-following specular highlight and rim light. |
| `lightIntensity` | `number` | `0.9` | Highlight and rim strength, 0–1.5. |
| `thickness` | `number` | `26` | Width in px of the curved rim that bends light. |
| `refraction` | `number` | `60` | How strongly the rim bends the background, 0–100. `0` turns lensing off. |
| `chromatic` | `number` | `0.3` | Rainbow fringing at the rim, 0–1. |
| `liquidity` | `number` | `0` | Slowly flowing, wobbly distortion, 0–1. The costliest setting: keep it to a few elements. |
| `blur` | `number` | `6` / `0.5` | Frost blur in px (regular / clear). |
| `saturation` | `number` | `1.6` | Saturation of the backdrop. |
| `brightness` | `number` | `1.05` | Brightness of the backdrop. |
| `shadow` | `number` | `0.6` | Elevation shadow, 0–1. |
| `dim` | `boolean` | `false` | 35% dark layer — Apple's recommendation for clear glass over bright content. |
| `tint` | `string` | – | Stained-glass colour. Reserve for primary actions. |
| `radius` | `number \| string` | `28` | Corner radius. Tailwind `rounded-*` classes also work. |
| `colors` | `object` | – | Colours for this component and its parts. See [Customising a component](#customising-a-component). |

```jsx
import { GlassProvider } from 'glassform';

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
  --lg-solid: #16161a;                /* surface of non-glass components */
}
```

Dark mode follows the OS. Force it with `data-theme="dark"` on `<html>` (or `class="dark"` on any parent); force light with `data-theme="light"`.

`className` overrides merge cleanly thanks to [tailwind-merge](https://github.com/dcastil/tailwind-merge) — `<GlassCard className="p-10">` replaces the default padding instead of fighting it.

## Customising a component

The rule for this library: if you can see it, you can change it. There are four levers, from broad to precise.

**1. `colors`, on every component.** Any CSS colour for each key; set only the ones you need.

```jsx
<GlassSidebar
  colors={{
    background: '#1e3a8a',   // the surface itself
    text: '#fff',
    active: '#30d158',       // highlight of the selected item
    activeText: '#000',
    hover: 'rgb(255 255 255 / 0.1)',
  }}
/>
```

| Key | Changes |
| --- | --- |
| `background` | The component's surface (same as `tint`). Use a translucent colour on glass to keep the lens visible. |
| `text`, `muted` | Main and secondary text. |
| `accent`, `onAccent` | Primary colour (checked radios, prominent buttons, focus outline, slider fill) and the text on it. |
| `hover`, `active`, `activeText` | Row / link hover, the selected row's highlight, and its text. |
| `divider`, `border` | Lines between parts, and the outline of non-glass surfaces. |
| `track`, `field` | Unfilled tracks (switch, progress, radio) and small inset fills. |

**2. Per-item styling.** Each entry of an items array takes its own `className` and `style`: sidebar, navbar, radio group, tab bar, segmented, orb group, list, description list, timeline, accordion and bar list. The sidebar and navbar also take `color`, `background`, `activeColor` and `activeBackground` per item, and the radio group takes `color` per option:

```jsx
<GlassSidebar
  items={[
    { value: 'home', label: 'Home', background: '#ff375f', color: '#fff' }, // only Home is highlighted
    { value: 'inbox', label: 'Inbox', activeBackground: '#ffd60a', activeColor: '#000' },
  ]}
/>
```

**3. `classNames`, for every part.** Each component documents its part names (for example `header`, `item`, `icon`, `label`, `badge`, `footer` on the sidebar). Pass your own class, or Tailwind utilities.

**4. Size and layout props, then render functions.** `size`, `radius`, `width`, `height`, `labels` for every visible string, and `renderItem`-style escape hatches where a part needs to be replaced outright.

### A sidebar as tall as the page

`GlassSidebar` fills its parent by default (`height="100%"`). For an app shell, give it the viewport height and make it stick:

```jsx
<div style={{ display: 'flex' }}>
  <GlassSidebar height="100dvh" sticky radius={0} items={items} />
  <main style={{ flex: 1 }}>…</main>
</div>
```

`height` takes any number or CSS length (`480`, `'100dvh'`, `'calc(100vh - 64px)'`).

## Browser support

| Browser | Experience |
| --- | --- |
| Chrome, Edge, Arc, Brave, Opera (Chromium) | Full: lensing, chromatic aberration, light, motion |
| Safari, Firefox | Frosted-glass fallback with the same light and motion |

Lensing uses `backdrop-filter: url(#svg-filter)`, which currently renders only in Chromium. Fallback is automatic — no configuration needed.

The overlays use the Popover API and `<dialog>`: Chrome / Edge 114+, Safari 17+, Firefox 125+.

## Accessibility

- **Reduce Transparency** → glass becomes a solid panel.
- **Increase Contrast** → adds a visible outline.
- **Reduce Motion** → springs, stretch and slide animations are disabled.
- Tab bar and segmented controls use proper `tablist` / `radiogroup` roles with roving focus and full keyboard support. Switch and slider expose `switch` / `slider` roles and ARIA values.
- Modal is a native modal `<dialog>`; select is a `listbox` with `aria-activedescendant`; menu items are `menuitem` / `menuitemcheckbox` with arrow-key focus; tooltips use `role="tooltip"` and `aria-describedby`; error toasts are `role="alert"`, the rest `status`. Escape closes the top-most overlay only.
- Icon-only items take an `aria-label`; when `showLabels={false}`, labels become the accessible names automatically.

## Framework notes

- **Next.js App Router:** the build is marked `"use client"`, so components can be imported directly into Server Component files.
- **Vite, CRA, Remix, Astro (React islands):** import and use — no plugin required.
- **Tailwind in your app:** optional. If you use it, your utility classes compose with glassform's.

## Design principles

glassform implements Apple's Human Interface Guidelines for Liquid Glass. In short:

1. Glass is for **controls and navigation**, floating above content — not for content itself.
2. Use it **sparingly**; don't stack glass on glass.
3. Use **regular** for most UI and **clear** only over rich media, dimmed when the content is bright.
4. Colour on glass is for the **primary action** only, applied to the background, not the label.
5. Controls **come alive when touched**: knobs turn to glass, buttons swell, selections slide.

The full list lives on the docs site's *Design guidelines* page.

---

## Developing glassform

```bash
git clone <repo-url> glassform
cd glassform
npm install
npm run dev     # docs site + live playground at http://localhost:5173
npm run build   # library build into dist/
```

The docs site shows every component over high-contrast photos, with a live **Customize** panel, generated **Code**, and a **Props** table. Use Chrome to see full refraction. A side-by-side lens test bench lives at `/playground/lab/`.

### Project structure

```
src/                     ← the npm package
  components/            one component per file, in a folder per category:
    surfaces/ actions/ inputs/ overlays/ navigation/ data-display/ charts/ media/
    shared/              GlassProvider, and internals used by more than one category
  engine/                lensTiles.js (lens displacement map, as small tiles), lensFilter.js (shared SVG filters)
  hooks/                 useLiquidGlass, usePointerLight, usePopover, useSlidingSelection
  context.js             glass defaults, provider context, prop helpers
  solid.js               the non-glass twins (Button, Card, …)
  styles.css             Tailwind v4 source → compiled to dist/styles.css
  index.js               public exports

playground/              ← docs site (not published)
  data/registry.js       the categories: which component goes where, and the landing page's featured list
  data/entries/          one entry per component page
  demos/                 the live preview for each page
  pages/, layout/, ui/   site shell and building blocks
  assets/bg/             high-contrast background photos
```

### Adding a component

1. Create `src/components/<category>/GlassThing.jsx` (one component per file, JavaScript, Tailwind classes). The folders match the categories in the docs.
2. Accept the glass settings with `splitGlassProps` + `useLiquidGlass`.
3. Export it from `src/index.js` under its category, and add its non-glass twin to `src/solid.js`.
4. Add a demo in `playground/demos/ThingDemo.jsx` and an entry in `playground/data/entries/`, then list the entry under its category in `playground/data/registry.js`. That one list places it in the sidebar and on the landing page.
5. Check it in Chrome **and** Safari/Firefox (fallback), with Reduce Motion and Reduce Transparency on, and with Material set to Solid.
6. Run `npm run check` (builds, then verifies every non-glass twin renders solid).

### Contributing

Issues and pull requests are welcome. The team is listed in [CONTRIBUTORS.md](CONTRIBUTORS.md). Please keep to the house rules: plain JavaScript (no TypeScript), Tailwind v4 for styling, one component per `.jsx` file, and Apple's Liquid Glass guidelines for anything visual.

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
- [x] Text field (and textarea), Number field, Radio group
- [x] Search field, Select / Menu, Popover, Modal / Sheet, Toast, Tooltip

**v0.3 — layouts**
- [x] Navbar, Sidebar
- [x] Non-glass twin of every component (`Button`, `Card`, `Table`, …)
- [ ] Hero, Dashboard shell, Pricing, Footer
- [x] Backgrounds: WebGL (liquid, silk, orb, light rays, aurora, iridescent, dot field, tunnel), mesh, waves, particles, patterns
- [x] Scroll motion: scroll zoom, scroll stack, scroll showcase, text reveal, horizontal scroll, reveal, parallax, scroll progress, marquee; animated slideshow
- [x] Text effects (split, rotating, scramble, gradient, scroll velocity) and interactive pieces (glass lens, dock, tilt card, ring gallery)
- [x] Feedback: payment button, transaction status, status marks, action feedback, confetti
- [x] More backgrounds (galaxy, caustics, lightning, plasma, retro grid, glyph rain) and scroll pieces (scroll mask, scroll tilt, scroll timeline, parallax columns)
- [ ] Glass containers that blend and morph neighbouring shapes (Apple's `GlassEffectContainer`)

**v1.0 — target: 23 November 2026** (100+ components)
- [ ] AI engine: component reference that AI assistants read directly, small models included
- [ ] Stable API, semantic versioning
- [ ] Automated tests and visual regression checks
- [ ] Hosted docs site

## License

MIT © glassform contributors

Background photos in the docs site come from [Unsplash](https://unsplash.com) via [Lorem Picsum](https://picsum.photos) and are used under the Unsplash License. They are not part of the published package.
