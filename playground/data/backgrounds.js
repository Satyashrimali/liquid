// Preview backgrounds. High-contrast photos (Unsplash, via picsum.photos — free to use)
// so the refraction, rim light and colour fringing are easy to see, plus two flat dark
// greys: the theme of the AI chat app template (see chatTheme.js).
import jellyfish from '../assets/bg/jellyfish.jpg';
import berries from '../assets/bg/berries.jpg';
import fjord from '../assets/bg/fjord.jpg';
import concert from '../assets/bg/concert.jpg';
import clouds from '../assets/bg/clouds.jpg';
import { CHAT_THEME } from './chatTheme';

export const BACKGROUNDS = [
  { id: 'jellyfish', label: 'Jellyfish', src: jellyfish },
  { id: 'berries', label: 'Strawberries', src: berries },
  { id: 'fjord', label: 'Fjord', src: fjord },
  { id: 'concert', label: 'Concert', src: concert },
  { id: 'clouds', label: 'Clouds', src: clouds },
  { id: 'grid', label: 'Test grid', src: null },
  { id: 'darkgrey', label: 'Dark grey (chat app theme)', color: CHAT_THEME.page },
  { id: 'black', label: 'Black (chat app theme)', color: CHAT_THEME.black },
];

/** Background used until someone picks another one. */
export const DEFAULT_BG = 'jellyfish';
