// Preview backgrounds. High-contrast photos (Unsplash, via picsum.photos — free to use)
// so the refraction, rim light and colour fringing are easy to see, plus two flat dark
// greys: the theme of the AI chat app template (see chatTheme.js), and three of the
// library's animated backgrounds.
import jellyfish from '../assets/bg/jellyfish.jpg';
import berries from '../assets/bg/berries.jpg';
import fjord from '../assets/bg/fjord.jpg';
import concert from '../assets/bg/concert.jpg';
import clouds from '../assets/bg/clouds.jpg';
import { LiquidBackground, LightRaysBackground, MeshBackground, SilkBackground } from '../../src';
import { CHAT_THEME } from './chatTheme';

export const BACKGROUNDS = [
  { id: 'jellyfish', label: 'Jellyfish', src: jellyfish },
  { id: 'berries', label: 'Strawberries', src: berries },
  { id: 'fjord', label: 'Fjord', src: fjord },
  { id: 'concert', label: 'Concert', src: concert },
  { id: 'clouds', label: 'Clouds', src: clouds },
  { id: 'grid', label: 'Test grid', src: null },
  // Animated backgrounds from the library (Backgrounds category): glass over moving colour.
  { id: 'liquid', label: 'Liquid (animated)', Component: LiquidBackground, swatch: 'radial-gradient(circle at 30% 30%, #ff9ffc, transparent 55%), radial-gradient(circle at 70% 70%, #5227ff, transparent 60%), #04030a' },
  { id: 'silk', label: 'Silk (animated)', Component: SilkBackground, swatch: 'linear-gradient(135deg, #1b1240 0%, #7c5cff 45%, #1b1240 70%, #9d85ff 100%)' },
  { id: 'mesh', label: 'Mesh gradient (animated)', Component: MeshBackground, swatch: 'radial-gradient(circle at 25% 30%, #0a84ff, transparent 60%), radial-gradient(circle at 80% 70%, #ff375f, transparent 60%), radial-gradient(circle at 70% 20%, #bf5af2, transparent 55%), #05050a' },
  { id: 'rays', label: 'Light rays (animated)', Component: LightRaysBackground, swatch: 'conic-gradient(from 160deg at 50% 0%, transparent, #cfe6ff 20deg, transparent 40deg), #020308' },
  { id: 'darkgrey', label: 'Dark grey (chat app theme)', color: CHAT_THEME.page },
  { id: 'black', label: 'Black (chat app theme)', color: CHAT_THEME.black },
];

/** Background used until someone picks another one. */
export const DEFAULT_BG = 'jellyfish';
