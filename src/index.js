import './styles.css';

// Components, in the same categories as the docs (playground/data/registry.js).

// Surfaces
export { GlassSurface } from './components/surfaces/GlassSurface';
export { GlassCard } from './components/surfaces/GlassCard';
export { GlassPricingCard } from './components/surfaces/GlassPricingCard';
export { GlassDivider } from './components/surfaces/GlassDivider';

// Actions
export { GlassButton, BUTTON_LABELS } from './components/actions/GlassButton';
export { GlassIconOrb, ORB_SIZES } from './components/actions/GlassIconOrb';
export { GlassOrbGroup } from './components/actions/GlassOrbGroup';
export { GlassArrowButton } from './components/actions/GlassArrowButton';

// Inputs
export { GlassTextField, TEXT_FIELD_LABELS } from './components/inputs/GlassTextField';
export { GlassNumberField, NUMBER_FIELD_LABELS } from './components/inputs/GlassNumberField';
export { GlassSearchField, SEARCH_FIELD_LABELS } from './components/inputs/GlassSearchField';
export { GlassSelect, SELECT_LABELS } from './components/inputs/GlassSelect';
export { GlassCheckbox } from './components/inputs/GlassCheckbox';
export { GlassRadioGroup } from './components/inputs/GlassRadioGroup';
export { GlassSwitch } from './components/inputs/GlassSwitch';
export { GlassSlider } from './components/inputs/GlassSlider';
export { GlassSegmented } from './components/inputs/GlassSegmented';

// Overlays
export { GlassModal, MODAL_LABELS } from './components/overlays/GlassModal';
export { GlassPopover } from './components/overlays/GlassPopover';
export { GlassMenu } from './components/overlays/GlassMenu';
export { GlassTooltip } from './components/overlays/GlassTooltip';
export { GlassToaster, TOASTER_LABELS } from './components/overlays/GlassToaster';
export { toast } from './lib/toast.js';

// Navigation
export { GlassNavbar, NAVBAR_LABELS } from './components/navigation/GlassNavbar';
export { GlassSidebar, SIDEBAR_LABELS } from './components/navigation/GlassSidebar';
export { GlassMegaMenu } from './components/navigation/GlassMegaMenu';
export { GlassBreadcrumb, BREADCRUMB_LABELS } from './components/navigation/GlassBreadcrumb';
export { GlassFooter, FOOTER_LABELS } from './components/navigation/GlassFooter';
export { GlassTabBar } from './components/navigation/GlassTabBar';
export { GlassProductBar } from './components/navigation/GlassProductBar';
export { GlassPageDots } from './components/navigation/GlassPageDots';

// Data display
export { GlassTable, TABLE_LABELS } from './components/data-display/GlassTable';
export { GlassList } from './components/data-display/GlassList';
export { GlassDescriptionList } from './components/data-display/GlassDescriptionList';
export { GlassTimeline } from './components/data-display/GlassTimeline';
export { GlassAccordion } from './components/data-display/GlassAccordion';
export { GlassAvatar, AVATAR_SIZES } from './components/data-display/GlassAvatar';
export { GlassAvatarGroup } from './components/data-display/GlassAvatarGroup';
export { GlassBadge } from './components/data-display/GlassBadge';

// Charts & progress
export { GlassStatCard } from './components/charts/GlassStatCard';
export { Sparkline } from './components/charts/Sparkline';
export { AnimatedNumber } from './components/charts/AnimatedNumber';
export { GlassBarList } from './components/charts/GlassBarList';
export { GlassProgress } from './components/charts/GlassProgress';
export { GlassProgressRing } from './components/charts/GlassProgressRing';

// Media
export { GlassMediaCard } from './components/media/GlassMediaCard';
export { GlassCarousel, CAROUSEL_LABELS } from './components/media/GlassCarousel';
export { GlassLightbox, LIGHTBOX_LABELS } from './components/media/GlassLightbox';
export { GlassSlideshow, SLIDESHOW_LABELS, SLIDESHOW_EFFECTS } from './components/media/GlassSlideshow';

// Backgrounds
export { SilkBackground } from './components/backgrounds/SilkBackground';
export { LiquidBackground, LIQUID_PALETTE } from './components/backgrounds/LiquidBackground';
export { IridescentBackground } from './components/backgrounds/IridescentBackground';
export { LightRaysBackground } from './components/backgrounds/LightRaysBackground';
export { AuroraBackground, AURORA_PALETTE } from './components/backgrounds/AuroraBackground';
export { OrbBackground, ORB_PALETTE } from './components/backgrounds/OrbBackground';
export { TunnelBackground, TUNNEL_PALETTE } from './components/backgrounds/TunnelBackground';
export { DotFieldBackground, DOT_FIELD_PALETTE } from './components/backgrounds/DotFieldBackground';
export { PlasmaBackground, PLASMA_PALETTE } from './components/backgrounds/PlasmaBackground';
export { GalaxyBackground, GALAXY_PALETTE } from './components/backgrounds/GalaxyBackground';
export { CausticsBackground } from './components/backgrounds/CausticsBackground';
export { RetroGridBackground } from './components/backgrounds/RetroGridBackground';
export { LightningBackground } from './components/backgrounds/LightningBackground';
export { GlyphRainBackground, GLYPH_SETS } from './components/backgrounds/GlyphRainBackground';
export { MeshBackground, MESH_PALETTE } from './components/backgrounds/MeshBackground';
export { PatternBackground, PATTERNS } from './components/backgrounds/PatternBackground';
export { ParticlesBackground } from './components/backgrounds/ParticlesBackground';
export { WavesBackground, WAVES_PALETTE } from './components/backgrounds/WavesBackground';
export { GrainOverlay } from './components/backgrounds/GrainOverlay';

// Motion & scroll
export { Reveal, REVEAL_EFFECTS } from './components/motion/Reveal';
export { TextReveal } from './components/motion/TextReveal';
export { Parallax } from './components/motion/Parallax';
export { ScrollShowcase, SHOWCASE_TRANSITIONS } from './components/motion/ScrollShowcase';
export { ScrollZoom } from './components/motion/ScrollZoom';
export { HorizontalScroll } from './components/motion/HorizontalScroll';
export { GlassScrollProgress, SCROLL_PROGRESS_LABELS } from './components/motion/GlassScrollProgress';
export { Marquee } from './components/motion/Marquee';
export { ScrollStack } from './components/motion/ScrollStack';
export { ScrollMask } from './components/motion/ScrollMask';
export { ScrollTilt } from './components/motion/ScrollTilt';
export { ScrollTimeline } from './components/motion/ScrollTimeline';
export { ParallaxColumns } from './components/motion/ParallaxColumns';

// Feedback: success, failure and payment animations
export { StatusMark, STATUS_TONES, STATUS_MARK_LABELS } from './components/feedback/StatusMark';
export { GlassPaymentButton, PAYMENT_BUTTON_LABELS } from './components/feedback/GlassPaymentButton';
export { GlassTransactionStatus, TRANSACTION_LABELS } from './components/feedback/GlassTransactionStatus';
export { ActionFeedback, FEEDBACK_EFFECTS } from './components/feedback/ActionFeedback';
export { Confetti } from './components/feedback/Confetti';
export { confetti, CONFETTI_PALETTE } from './lib/confetti.js';

// Text effects
export { SplitText, SPLIT_TEXT_EFFECTS } from './components/text/SplitText';
export { ScrambleText } from './components/text/ScrambleText';
export { RotatingText } from './components/text/RotatingText';
export { GradientText, GRADIENT_TEXT_PALETTE } from './components/text/GradientText';
export { ScrollVelocity } from './components/text/ScrollVelocity';

// Interactive
export { GlassDock } from './components/interactive/GlassDock';
export { GlassTiltCard } from './components/interactive/GlassTiltCard';
export { GlassLens } from './components/interactive/GlassLens';
export { RingGallery } from './components/interactive/RingGallery';

// AI chat
export { GlassAppShell, APP_SHELL_LABELS } from './components/chat/GlassAppShell';
export { GlassConversationList, CONVERSATION_LIST_LABELS } from './components/chat/GlassConversationList';
export { GlassAccountButton } from './components/chat/GlassAccountButton';
export { GlassModelPicker, MODEL_PICKER_LABELS, DEFAULT_EFFORTS } from './components/chat/GlassModelPicker';
export { GlassChatComposer, COMPOSER_LABELS } from './components/chat/GlassChatComposer';
export { GlassMessage } from './components/chat/GlassMessage';
export { GlassMessageActions, MESSAGE_ACTIONS_LABELS } from './components/chat/GlassMessageActions';
export { GlassMarkdown } from './components/chat/GlassMarkdown';
export { GlassCodeBlock, CODE_BLOCK_LABELS } from './components/chat/GlassCodeBlock';
export { GlassThinkingBlock, THINKING_LABELS } from './components/chat/GlassThinkingBlock';
export { GlassStreamingText } from './components/chat/GlassStreamingText';
export { GlassTypingIndicator, TYPING_LABELS } from './components/chat/GlassTypingIndicator';
export { parseMarkdown, parseInline, markdownToText, safeUrl } from './lib/markdown.js';
export { tokenize, languageOf } from './lib/highlight.js';

// Settings
export { GlassSettingsLayout, SETTINGS_LABELS } from './components/settings/GlassSettingsLayout';
export { GlassSettingsSection } from './components/settings/GlassSettingsSection';
export { GlassSettingsRow } from './components/settings/GlassSettingsRow';
export { GlassChoiceCards } from './components/settings/GlassChoiceCards';
export { GlassCallout, CALLOUT_LABELS } from './components/settings/GlassCallout';
export { GlassKbd } from './components/settings/GlassKbd';
export { formatShortcut } from './lib/keys.js';

// Workspace: projects, files, sharing, search, artifacts
export { GlassCommandPalette, COMMAND_PALETTE_LABELS } from './components/workspace/GlassCommandPalette';
export { GlassArtifactPanel, ARTIFACT_LABELS } from './components/workspace/GlassArtifactPanel';
export { GlassShareDialog, SHARE_LABELS, DEFAULT_ACCESS } from './components/workspace/GlassShareDialog';
export { GlassProjectCard, PROJECT_CARD_LABELS } from './components/workspace/GlassProjectCard';
export { GlassFileCard, FILE_CARD_LABELS } from './components/workspace/GlassFileCard';
export { GlassDropzone, DROPZONE_LABELS } from './components/workspace/GlassDropzone';
export { GlassCopyField, COPY_FIELD_LABELS } from './components/inputs/GlassCopyField';
export { GlassEmptyState } from './components/data-display/GlassEmptyState';
export { formatBytes, fileKind, fileExtension, acceptsFile } from './lib/files.js';

// Non-glass twins of every component above: Button, Card, Table, Navbar…
export * from './solid.js';

// Engine: defaults, provider, hooks and helpers
export { GLASS_DEFAULTS, colorVars } from './context.js';
export { GlassProvider } from './components/shared/GlassProvider';
export { TONES, toneColor } from './lib/tones.js';
export { initialsOf, avatarGradient } from './lib/avatar.js';
export { useLiquidGlass } from './hooks/useLiquidGlass';
export { usePointerLight } from './hooks/usePointerLight';
export { usePopover, placeFloating } from './hooks/usePopover.js';
export { useMagnetic } from './hooks/useMagnetic.js';
export { useTableState } from './hooks/useTableState.js';
export { useControllable } from './hooks/useControllable.js';
export { useAutoplay } from './hooks/useAutoplay.js';
export { useMediaQuery } from './hooks/useMediaQuery.js';
export { useResizable } from './hooks/useResizable.js';
export { useCopy } from './hooks/useCopy.js';
export { useAutoGrow } from './hooks/useAutoGrow.js';
export { useSmoothText } from './hooks/useSmoothText.js';
export { useElementWidth } from './hooks/useElementWidth.js';
export { useInView } from './hooks/useInView.js';
export { useScrollProgress } from './hooks/useScrollProgress.js';
export { useReducedMotion } from './hooks/useReducedMotion.js';
export { useCanvasLoop } from './hooks/useCanvasLoop.js';
export { useShader, toRgb, paletteUniforms } from './hooks/useShader.js';
export { measureScroll, scrollToElement, remap } from './lib/scroll.js';
export { compareValues, getCellValue } from './lib/table.js';
