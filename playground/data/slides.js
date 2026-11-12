/* Sample slides for the Carousel page. Original copy; photos from the docs backgrounds. */
import berries from '../assets/bg/berries.jpg';
import clouds from '../assets/bg/clouds.jpg';
import concert from '../assets/bg/concert.jpg';
import fjord from '../assets/bg/fjord.jpg';
import jellyfish from '../assets/bg/jellyfish.jpg';

export const SLIDES = [
  { id: 'north', src: fjord, kicker: 'Documentary', title: 'Northern Water', genre: 'Nature', line: 'A year on the edge of the fjord.', cta: 'Watch now' },
  { id: 'live', src: concert, kicker: 'Live', title: 'Glass Hours Live', genre: 'Music', line: 'One night, one city, no encore.', cta: 'Listen now' },
  { id: 'berry', src: berries, kicker: 'Season 2', title: 'Berry Season', genre: 'Comedy', line: 'Summer jobs never go to plan.', cta: 'Watch now' },
  { id: 'above', src: clouds, kicker: 'Film', title: 'Above the Clouds', genre: 'Adventure', line: 'Some flights don’t land.', cta: 'Watch now' },
  { id: 'tide', src: jellyfish, kicker: 'New series', title: 'Midnight Tide', genre: 'Drama', line: 'The deep keeps its secrets.', cta: 'Watch now' },
];
