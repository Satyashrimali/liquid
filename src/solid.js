import { createElement, forwardRef } from 'react';
import { GlassProvider } from './components/shared/GlassProvider';
import { GlassAccordion } from './components/data-display/GlassAccordion';
import { GlassArrowButton } from './components/actions/GlassArrowButton';
import { GlassAvatar } from './components/data-display/GlassAvatar';
import { GlassAvatarGroup } from './components/data-display/GlassAvatarGroup';
import { GlassBadge } from './components/data-display/GlassBadge';
import { GlassBarList } from './components/charts/GlassBarList';
import { GlassButton } from './components/actions/GlassButton';
import { GlassCard } from './components/surfaces/GlassCard';
import { GlassCarousel } from './components/media/GlassCarousel';
import { GlassCheckbox } from './components/inputs/GlassCheckbox';
import { GlassDescriptionList } from './components/data-display/GlassDescriptionList';
import { GlassIconOrb } from './components/actions/GlassIconOrb';
import { GlassList } from './components/data-display/GlassList';
import { GlassMediaCard } from './components/media/GlassMediaCard';
import { GlassLightbox } from './components/media/GlassLightbox';
import { GlassMenu } from './components/overlays/GlassMenu';
import { GlassModal } from './components/overlays/GlassModal';
import { GlassPopover } from './components/overlays/GlassPopover';
import { GlassToaster } from './components/overlays/GlassToaster';
import { GlassTooltip } from './components/overlays/GlassTooltip';
import { GlassSearchField } from './components/inputs/GlassSearchField';
import { GlassSelect } from './components/inputs/GlassSelect';
import { GlassNumberField } from './components/inputs/GlassNumberField';
import { GlassNavbar } from './components/navigation/GlassNavbar';
import { GlassOrbGroup } from './components/actions/GlassOrbGroup';
import { GlassPageDots } from './components/navigation/GlassPageDots';
import { GlassProductBar } from './components/navigation/GlassProductBar';
import { GlassProgress } from './components/charts/GlassProgress';
import { GlassProgressRing } from './components/charts/GlassProgressRing';
import { GlassRadioGroup } from './components/inputs/GlassRadioGroup';
import { GlassSegmented } from './components/inputs/GlassSegmented';
import { GlassSidebar } from './components/navigation/GlassSidebar';
import { GlassSlider } from './components/inputs/GlassSlider';
import { GlassStatCard } from './components/charts/GlassStatCard';
import { GlassSurface } from './components/surfaces/GlassSurface';
import { GlassSwitch } from './components/inputs/GlassSwitch';
import { GlassTabBar } from './components/navigation/GlassTabBar';
import { GlassTable } from './components/data-display/GlassTable';
import { GlassTextField } from './components/inputs/GlassTextField';
import { GlassTimeline } from './components/data-display/GlassTimeline';
import { GlassAppShell } from './components/chat/GlassAppShell';
import { GlassConversationList } from './components/chat/GlassConversationList';
import { GlassAccountButton } from './components/chat/GlassAccountButton';
import { GlassModelPicker } from './components/chat/GlassModelPicker';
import { GlassChatComposer } from './components/chat/GlassChatComposer';
import { GlassMessage } from './components/chat/GlassMessage';
import { GlassMessageActions } from './components/chat/GlassMessageActions';
import { GlassMarkdown } from './components/chat/GlassMarkdown';
import { GlassCodeBlock } from './components/chat/GlassCodeBlock';
import { GlassThinkingBlock } from './components/chat/GlassThinkingBlock';
import { GlassStreamingText } from './components/chat/GlassStreamingText';
import { GlassTypingIndicator } from './components/chat/GlassTypingIndicator';
import { GlassSettingsLayout } from './components/settings/GlassSettingsLayout';
import { GlassSettingsSection } from './components/settings/GlassSettingsSection';
import { GlassSettingsRow } from './components/settings/GlassSettingsRow';
import { GlassChoiceCards } from './components/settings/GlassChoiceCards';
import { GlassCallout } from './components/settings/GlassCallout';
import { GlassKbd } from './components/settings/GlassKbd';
import { GlassMegaMenu } from './components/navigation/GlassMegaMenu';
import { GlassBreadcrumb } from './components/navigation/GlassBreadcrumb';
import { GlassFooter } from './components/navigation/GlassFooter';
import { GlassPricingCard } from './components/surfaces/GlassPricingCard';
import { GlassDivider } from './components/surfaces/GlassDivider';
import { GlassCommandPalette } from './components/workspace/GlassCommandPalette';
import { GlassArtifactPanel } from './components/workspace/GlassArtifactPanel';
import { GlassShareDialog } from './components/workspace/GlassShareDialog';
import { GlassProjectCard } from './components/workspace/GlassProjectCard';
import { GlassFileCard } from './components/workspace/GlassFileCard';
import { GlassDropzone } from './components/workspace/GlassDropzone';
import { GlassCopyField } from './components/inputs/GlassCopyField';
import { GlassEmptyState } from './components/data-display/GlassEmptyState';
import { GlassSlideshow } from './components/media/GlassSlideshow';
import { GlassScrollProgress } from './components/motion/GlassScrollProgress';
import { GlassDock } from './components/interactive/GlassDock';
import { GlassTiltCard } from './components/interactive/GlassTiltCard';
import { GlassPaymentButton } from './components/feedback/GlassPaymentButton';
import { GlassTransactionStatus } from './components/feedback/GlassTransactionStatus';

/**
 * The non-glass twin of a glass component: same props, behaviour and markup,
 * rendered as an ordinary opaque surface (material="solid"). Everything inside
 * it is solid too, unless a child sets material="glass" itself.
 */
function solid(Component, name) {
  const Solid = forwardRef((props, ref) =>
    createElement(GlassProvider, { material: 'solid' }, createElement(Component, { ...props, ref })),
  );
  Solid.displayName = name;
  return Solid;
}

/* Every Glass* component without the glass. Colours: --lg-solid, --lg-solid-border, --lg-text. */

// Surfaces
export const Surface = solid(GlassSurface, 'Surface');
export const Card = solid(GlassCard, 'Card');

// Actions
export const Button = solid(GlassButton, 'Button');
export const IconOrb = solid(GlassIconOrb, 'IconOrb');
export const OrbGroup = solid(GlassOrbGroup, 'OrbGroup');
export const ArrowButton = solid(GlassArrowButton, 'ArrowButton');

// Inputs
export const TextField = solid(GlassTextField, 'TextField');
export const NumberField = solid(GlassNumberField, 'NumberField');
export const SearchField = solid(GlassSearchField, 'SearchField');
export const Select = solid(GlassSelect, 'Select');
export const Checkbox = GlassCheckbox; // never had glass
export const RadioGroup = solid(GlassRadioGroup, 'RadioGroup');
export const Switch = solid(GlassSwitch, 'Switch');
export const Slider = solid(GlassSlider, 'Slider');
export const Segmented = solid(GlassSegmented, 'Segmented');

// Overlays
export const Modal = solid(GlassModal, 'Modal');
export const Popover = solid(GlassPopover, 'Popover');
export const Menu = solid(GlassMenu, 'Menu');
export const Tooltip = solid(GlassTooltip, 'Tooltip');
export const Toaster = solid(GlassToaster, 'Toaster');

// Navigation
export const Navbar = solid(GlassNavbar, 'Navbar');
export const Sidebar = solid(GlassSidebar, 'Sidebar');
export const TabBar = solid(GlassTabBar, 'TabBar');
export const ProductBar = solid(GlassProductBar, 'ProductBar');
export const PageDots = solid(GlassPageDots, 'PageDots');

// Data display
export const Table = solid(GlassTable, 'Table');
export const List = solid(GlassList, 'List');
export const DescriptionList = solid(GlassDescriptionList, 'DescriptionList');
export const Timeline = solid(GlassTimeline, 'Timeline');
export const Accordion = solid(GlassAccordion, 'Accordion');
export const Avatar = solid(GlassAvatar, 'Avatar');
export const AvatarGroup = solid(GlassAvatarGroup, 'AvatarGroup');
export const Badge = solid(GlassBadge, 'Badge');

// Charts & progress
export const StatCard = solid(GlassStatCard, 'StatCard');
export const BarList = solid(GlassBarList, 'BarList');
export const Progress = solid(GlassProgress, 'Progress');
export const ProgressRing = solid(GlassProgressRing, 'ProgressRing');

// Media
export const MediaCard = solid(GlassMediaCard, 'MediaCard');
export const Carousel = solid(GlassCarousel, 'Carousel');
export const Lightbox = solid(GlassLightbox, 'Lightbox');
export const Slideshow = solid(GlassSlideshow, 'Slideshow');

// Motion
export const ScrollProgress = solid(GlassScrollProgress, 'ScrollProgress');

// Interactive
export const Dock = solid(GlassDock, 'Dock');
export const TiltCard = solid(GlassTiltCard, 'TiltCard');

// Feedback
export const PaymentButton = solid(GlassPaymentButton, 'PaymentButton');
export const TransactionStatus = solid(GlassTransactionStatus, 'TransactionStatus');

// AI chat
export const AppShell = solid(GlassAppShell, 'AppShell');
export const ConversationList = solid(GlassConversationList, 'ConversationList');
export const AccountButton = solid(GlassAccountButton, 'AccountButton');
export const ModelPicker = solid(GlassModelPicker, 'ModelPicker');
export const ChatComposer = solid(GlassChatComposer, 'ChatComposer');
export const Message = solid(GlassMessage, 'Message');
export const MessageActions = solid(GlassMessageActions, 'MessageActions');
export const Markdown = solid(GlassMarkdown, 'Markdown');
export const CodeBlock = solid(GlassCodeBlock, 'CodeBlock');
export const ThinkingBlock = solid(GlassThinkingBlock, 'ThinkingBlock');
export const StreamingText = solid(GlassStreamingText, 'StreamingText');
export const TypingIndicator = solid(GlassTypingIndicator, 'TypingIndicator');

// Settings
export const SettingsLayout = solid(GlassSettingsLayout, 'SettingsLayout');
export const SettingsSection = solid(GlassSettingsSection, 'SettingsSection');
export const SettingsRow = GlassSettingsRow; // never had glass
export const ChoiceCards = solid(GlassChoiceCards, 'ChoiceCards');
export const Callout = solid(GlassCallout, 'Callout');
export const Kbd = GlassKbd; // never had glass

// Landing pages
export const MegaMenu = solid(GlassMegaMenu, 'MegaMenu');
export const Breadcrumb = GlassBreadcrumb; // never had glass
export const Footer = solid(GlassFooter, 'Footer');
export const PricingCard = solid(GlassPricingCard, 'PricingCard');
export const Divider = GlassDivider; // never had glass

// Workspace
export const CommandPalette = solid(GlassCommandPalette, 'CommandPalette');
export const ArtifactPanel = solid(GlassArtifactPanel, 'ArtifactPanel');
export const ShareDialog = solid(GlassShareDialog, 'ShareDialog');
export const ProjectCard = solid(GlassProjectCard, 'ProjectCard');
export const FileCard = solid(GlassFileCard, 'FileCard');
export const Dropzone = solid(GlassDropzone, 'Dropzone');
export const CopyField = GlassCopyField; // never had glass
export const EmptyState = solid(GlassEmptyState, 'EmptyState');
