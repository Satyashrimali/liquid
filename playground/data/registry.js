import { BUTTON_ENTRY } from './entries/button';
import { CARD_ENTRY } from './entries/card';
import {
  ACCOUNT_BUTTON_ENTRY,
  APP_SHELL_ENTRY,
  CHAT_COMPOSER_ENTRY,
  CODE_BLOCK_ENTRY,
  CONVERSATION_LIST_ENTRY,
  MARKDOWN_ENTRY,
  MESSAGE_ACTIONS_ENTRY,
  MESSAGE_ENTRY,
  MODEL_PICKER_ENTRY,
  STREAMING_TEXT_ENTRY,
  THINKING_BLOCK_ENTRY,
  TYPING_INDICATOR_ENTRY,
} from './entries/chat';
import { CHECKBOX_ENTRY } from './entries/checkbox';
import { ARTIFACT_PANEL_ENTRY, COMMAND_PALETTE_ENTRY, COPY_FIELD_ENTRY, DROPZONE_ENTRY, EMPTY_STATE_ENTRY, FILE_CARD_ENTRY, PROJECT_CARD_ENTRY, SHARE_DIALOG_ENTRY } from './entries/workspace';
import { BREADCRUMB_ENTRY, DIVIDER_ENTRY, FOOTER_ENTRY, MEGA_MENU_ENTRY, PRICING_CARD_ENTRY } from './entries/landing';
import { CALLOUT_ENTRY, CHOICE_CARDS_ENTRY, KBD_ENTRY, SETTINGS_LAYOUT_ENTRY, SETTINGS_ROW_ENTRY, SETTINGS_SECTION_ENTRY } from './entries/settings';
import {
  ACCORDION_ENTRY,
  AVATAR_ENTRY,
  AVATAR_GROUP_ENTRY,
  BADGE_ENTRY,
  BAR_LIST_ENTRY,
  DESCRIPTION_LIST_ENTRY,
  LIST_ENTRY,
  PROGRESS_ENTRY,
  PROGRESS_RING_ENTRY,
  TIMELINE_ENTRY,
} from './entries/dataDisplay';
import { NUMBER_FIELD_ENTRY, RADIO_GROUP_ENTRY, SEARCH_FIELD_ENTRY, SELECT_ENTRY, TEXT_FIELD_ENTRY } from './entries/inputs';
import { MENU_ENTRY, MODAL_ENTRY, POPOVER_ENTRY, TOAST_ENTRY, TOOLTIP_ENTRY } from './entries/overlays';
import { SLIDER_ENTRY, SWITCH_ENTRY } from './entries/knobs';
import { CAROUSEL_ENTRY, LIGHTBOX_ENTRY, MEDIA_CARD_ENTRY, SLIDESHOW_ENTRY } from './entries/media';
import {
  AURORA_ENTRY,
  DOT_FIELD_ENTRY,
  IRIDESCENT_ENTRY,
  LIGHT_RAYS_ENTRY,
  LIQUID_ENTRY,
  MESH_ENTRY,
  ORB_ENTRY,
  PARTICLES_ENTRY,
  PATTERN_ENTRY,
  SILK_ENTRY,
  TUNNEL_ENTRY,
  WAVES_ENTRY,
  PLASMA_ENTRY,
  GALAXY_ENTRY,
  CAUSTICS_ENTRY,
  RETRO_GRID_ENTRY,
  LIGHTNING_ENTRY,
  GLYPH_RAIN_ENTRY,
} from './entries/backgrounds';
import { ACTION_FEEDBACK_ENTRY, CONFETTI_ENTRY, PAYMENT_BUTTON_ENTRY, STATUS_MARK_ENTRY, TRANSACTION_STATUS_ENTRY } from './entries/feedback';
import {
  HORIZONTAL_SCROLL_ENTRY,
  MARQUEE_ENTRY,
  PARALLAX_ENTRY,
  REVEAL_ENTRY,
  SCROLL_PROGRESS_ENTRY,
  SCROLL_SHOWCASE_ENTRY,
  SCROLL_STACK_ENTRY,
  SCROLL_ZOOM_ENTRY,
  SCROLL_MASK_ENTRY,
  SCROLL_TILT_ENTRY,
  SCROLL_TIMELINE_ENTRY,
  PARALLAX_COLUMNS_ENTRY,
  TEXT_REVEAL_ENTRY,
} from './entries/motion';
import { GRADIENT_TEXT_ENTRY, ROTATING_TEXT_ENTRY, SCRAMBLE_TEXT_ENTRY, SCROLL_VELOCITY_ENTRY, SPLIT_TEXT_ENTRY } from './entries/text';
import { DOCK_ENTRY, LENS_ENTRY, RING_GALLERY_ENTRY, TILT_CARD_ENTRY } from './entries/interactive';
import { NAVBAR_ENTRY, PAGE_DOTS_ENTRY, PRODUCT_BAR_ENTRY, SIDEBAR_ENTRY } from './entries/navigationBars';
import { ARROW_BUTTON_ENTRY, ICON_ORB_ENTRY, ORB_GROUP_ENTRY } from './entries/orbs';
import { SEGMENTED_ENTRY, TAB_BAR_ENTRY } from './entries/sliding';
import { ANIMATED_NUMBER_ENTRY, SPARKLINE_ENTRY } from './entries/sparkline';
import { STAT_CARD_ENTRY } from './entries/statCard';
import { SURFACE_ENTRY } from './entries/surface';
import { TABLE_ENTRY } from './entries/table';

/**
 * How the components are arranged, everywhere: the sidebar, the landing page
 * index and (by convention) the export order in src/index.js. To place a new
 * component, add its entry to one of these lists.
 *
 * An entry (they live in ./entries/) is one component page:
 *   slug, name, tagline
 *   stageHeight – optional Tailwind height classes for the preview
 *   Demo      – component rendered in the preview, receives the current values as `p`
 *   defaults  – starting values for the Customize panel
 *   controls  – Customize panel schema
 *   onChange  – optional: custom value updates (e.g. presets)
 *   code      – builds the Code tab snippet from the values
 *   props     – Props table rows: [name, type, default, description]
 */
const CATEGORY_LIST = [
  {
    title: 'Surfaces',
    blurb: 'The glass material, and the containers built from it.',
    entries: [SURFACE_ENTRY, CARD_ENTRY, PRICING_CARD_ENTRY, DIVIDER_ENTRY],
  },
  {
    title: 'Actions',
    blurb: 'Buttons and orbs people press.',
    entries: [BUTTON_ENTRY, ICON_ORB_ENTRY, ORB_GROUP_ENTRY, ARROW_BUTTON_ENTRY],
  },
  {
    title: 'Inputs',
    blurb: 'Fields and controls for forms and settings.',
    entries: [TEXT_FIELD_ENTRY, SEARCH_FIELD_ENTRY, NUMBER_FIELD_ENTRY, SELECT_ENTRY, CHECKBOX_ENTRY, RADIO_GROUP_ENTRY, SWITCH_ENTRY, SLIDER_ENTRY, SEGMENTED_ENTRY],
  },
  {
    title: 'Overlays',
    blurb: 'Panels that open over the page: dialogs, menus, tips and notifications.',
    entries: [MODAL_ENTRY, POPOVER_ENTRY, MENU_ENTRY, TOOLTIP_ENTRY, TOAST_ENTRY],
  },
  {
    title: 'Navigation',
    blurb: 'Bars that move people around a site or app.',
    entries: [NAVBAR_ENTRY, MEGA_MENU_ENTRY, SIDEBAR_ENTRY, BREADCRUMB_ENTRY, TAB_BAR_ENTRY, PRODUCT_BAR_ENTRY, PAGE_DOTS_ENTRY, FOOTER_ENTRY],
  },
  {
    title: 'AI chat',
    blurb: 'Building blocks for AI chat apps: the message box, messages, Markdown and code, thinking and streaming, and the app around them.',
    entries: [
      CHAT_COMPOSER_ENTRY,
      MESSAGE_ENTRY,
      MESSAGE_ACTIONS_ENTRY,
      MARKDOWN_ENTRY,
      CODE_BLOCK_ENTRY,
      THINKING_BLOCK_ENTRY,
      STREAMING_TEXT_ENTRY,
      TYPING_INDICATOR_ENTRY,
      APP_SHELL_ENTRY,
      CONVERSATION_LIST_ENTRY,
      ACCOUNT_BUTTON_ENTRY,
      MODEL_PICKER_ENTRY,
    ],
  },
  {
    title: 'Settings',
    blurb: 'Settings and profile pages: the layout, sections and rows, picture choices, notes and keyboard shortcuts.',
    entries: [SETTINGS_LAYOUT_ENTRY, SETTINGS_SECTION_ENTRY, SETTINGS_ROW_ENTRY, CHOICE_CARDS_ENTRY, CALLOUT_ENTRY, KBD_ENTRY],
  },
  {
    title: 'Workspace',
    blurb: 'Projects, files, sharing, search and the panel for generated documents and apps.',
    entries: [COMMAND_PALETTE_ENTRY, ARTIFACT_PANEL_ENTRY, SHARE_DIALOG_ENTRY, PROJECT_CARD_ENTRY, FILE_CARD_ENTRY, DROPZONE_ENTRY, COPY_FIELD_ENTRY, EMPTY_STATE_ENTRY],
  },
  {
    title: 'Data display',
    blurb: 'Tables, lists and the small pieces that label them.',
    entries: [TABLE_ENTRY, LIST_ENTRY, DESCRIPTION_LIST_ENTRY, TIMELINE_ENTRY, ACCORDION_ENTRY, AVATAR_ENTRY, AVATAR_GROUP_ENTRY, BADGE_ENTRY],
  },
  {
    title: 'Charts & progress',
    blurb: 'Numbers at a glance for dashboards.',
    entries: [STAT_CARD_ENTRY, ANIMATED_NUMBER_ENTRY, SPARKLINE_ENTRY, BAR_LIST_ENTRY, PROGRESS_ENTRY, PROGRESS_RING_ENTRY],
  },
  {
    title: 'Media',
    blurb: 'Photos and video, with glass controls on top.',
    entries: [MEDIA_CARD_ENTRY, CAROUSEL_ENTRY, SLIDESHOW_ENTRY, LIGHTBOX_ENTRY],
  },
  {
    title: 'Backgrounds',
    blurb: 'WebGL and animated backgrounds that react to the pointer and to presses: silk, liquid, light rays, aurora, a living orb and more. Something beautiful for the glass to bend.',
    entries: [LIQUID_ENTRY, SILK_ENTRY, ORB_ENTRY, GALAXY_ENTRY, CAUSTICS_ENTRY, LIGHTNING_ENTRY, PLASMA_ENTRY, RETRO_GRID_ENTRY, LIGHT_RAYS_ENTRY, AURORA_ENTRY, IRIDESCENT_ENTRY, DOT_FIELD_ENTRY, TUNNEL_ENTRY, GLYPH_RAIN_ENTRY, MESH_ENTRY, WAVES_ENTRY, PARTICLES_ENTRY, PATTERN_ENTRY],
  },
  {
    title: 'Motion & scroll',
    blurb: 'Product-page motion: entrances on scroll, scroll-linked text and parallax, pinned showcases, zooms and shelves, progress and marquees.',
    entries: [SCROLL_ZOOM_ENTRY, SCROLL_MASK_ENTRY, SCROLL_STACK_ENTRY, SCROLL_TILT_ENTRY, SCROLL_SHOWCASE_ENTRY, SCROLL_TIMELINE_ENTRY, PARALLAX_COLUMNS_ENTRY, TEXT_REVEAL_ENTRY, HORIZONTAL_SCROLL_ENTRY, REVEAL_ENTRY, PARALLAX_ENTRY, SCROLL_PROGRESS_ENTRY, MARQUEE_ENTRY],
  },
  {
    title: 'Feedback',
    blurb: 'What happens after you press: spinners that turn into ticks, crosses that shake, a pay button that tells you how it went, a payment result card, reactions for any action, and confetti.',
    entries: [PAYMENT_BUTTON_ENTRY, TRANSACTION_STATUS_ENTRY, STATUS_MARK_ENTRY, ACTION_FEEDBACK_ENTRY, CONFETTI_ENTRY],
  },
  {
    title: 'Text effects',
    blurb: 'Headlines that arrive letter by letter, decrypt themselves, swap words on a glass pill, shine, or race with the scroll.',
    entries: [SPLIT_TEXT_ENTRY, ROTATING_TEXT_ENTRY, SCRAMBLE_TEXT_ENTRY, GRADIENT_TEXT_ENTRY, SCROLL_VELOCITY_ENTRY],
  },
  {
    title: 'Interactive',
    blurb: 'Things that answer the pointer: a magnifying glass lens, a magnifying dock, a tilting holographic card and a 3D ring gallery.',
    entries: [LENS_ENTRY, DOCK_ENTRY, TILT_CARD_ENTRY, RING_GALLERY_ENTRY],
  },
];

/** URL-friendly name: 'Motion & scroll' → 'motion-scroll'. */
const slugify = (title) =>
  title
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** The categories, each with a `slug` for its page at /categories/:slug. */
export const CATEGORIES = CATEGORY_LIST.map((c) => ({ ...c, slug: slugify(c.title) }));

/** The category a component page belongs to. */
export const categoryOf = (entrySlug) => CATEGORIES.find((c) => c.entries.some((e) => e.slug === entrySlug));

/** Every component page, in category order. */
export const COMPONENTS = CATEGORIES.flatMap((c) => c.entries);

/**
 * Shown live on the landing page, until the template pages exist to take their place.
 *   bg     – photo behind the preview (an id from backgrounds.js); pick one the white labels read well on
 *   values – overrides on the entry's defaults so the preview fits a card
 */
export const FEATURED = [
  { entry: TAB_BAR_ENTRY, bg: 'jellyfish' },
  { entry: STAT_CARD_ENTRY, bg: 'berries', values: { width: 300 } },
  { entry: ORB_GROUP_ENTRY, bg: 'fjord', values: { gap: 40 } },
  { entry: SEGMENTED_ENTRY, bg: 'berries' },
  { entry: TEXT_FIELD_ENTRY, bg: 'jellyfish', values: { width: 300 } },
  { entry: RADIO_GROUP_ENTRY, bg: 'fjord', values: { width: 300 } },
];
