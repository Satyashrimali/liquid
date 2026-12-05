/* Sample content for the Motion & scroll pages. Original copy; photos from the docs backgrounds. */
import berries from '../assets/bg/berries.jpg';
import clouds from '../assets/bg/clouds.jpg';
import concert from '../assets/bg/concert.jpg';
import fjord from '../assets/bg/fjord.jpg';
import jellyfish from '../assets/bg/jellyfish.jpg';

export const PHOTOS = { berries, clouds, concert, fjord, jellyfish };

/** A made-up camera, told as a product-page feature tour. */
export const SHOWCASE_STEPS = [
  { id: 'lens', eyebrow: 'Optics', title: 'A lens that sees in the dark.', text: 'A wider aperture lets in twice the light, so night scenes stay sharp and true to colour.', media: jellyfish },
  { id: 'colour', eyebrow: 'Colour', title: 'Colour that pops, never shouts.', text: 'Every shot is tuned scene by scene, keeping skin tones natural and reds rich.', media: berries },
  { id: 'range', eyebrow: 'Range', title: 'From the shoreline to the summit.', text: 'A new 5× zoom brings faraway ridges close without losing a single detail.', media: fjord },
  { id: 'video', eyebrow: 'Video', title: 'Cinema in your pocket.', text: 'Shoot 4K at 120 frames per second, then slow any moment right down.', media: concert },
];

/** Cards for the shelf and reveal demos. */
export const PRODUCTS = [
  { id: 'tide', name: 'Tide', price: 'From $999', line: 'Our brightest display yet.', src: jellyfish },
  { id: 'summit', name: 'Summit', price: 'From $1,199', line: 'Built for the long haul.', src: fjord },
  { id: 'bloom', name: 'Bloom', price: 'From $699', line: 'All the colours of summer.', src: berries },
  { id: 'stage', name: 'Stage', price: 'From $1,499', line: 'Made for the spotlight.', src: concert },
  { id: 'cirrus', name: 'Cirrus', price: 'From $499', line: 'Light as air.', src: clouds },
  { id: 'deep', name: 'Deep', price: 'From $899', line: 'Goes where others can’t.', src: jellyfish },
];

/** Made-up company names for the logo marquee. */
export const LOGOS = ['Northwind', 'Lumen', 'Halcyon', 'Orbit', 'Parallel', 'Kestrel', 'Meridian', 'Quartz'];

export const QUOTES = [
  { text: 'The glass feels alive. Our app finally looks like it belongs on the platform.', who: 'Design lead, Lumen' },
  { text: 'We shipped a full redesign in a week.', who: 'Founder, Orbit' },
  { text: 'Customers keep asking how we made the scroll story.', who: 'Marketing, Halcyon' },
  { text: 'Drop-in components, zero fuss.', who: 'Engineer, Kestrel' },
];

export const STORY =
  'We started with a simple idea: the screen should feel like glass. Light should bend at the edges, colours should glow through, and every surface should respond to your touch. Then we made it fast enough to use everywhere.';
