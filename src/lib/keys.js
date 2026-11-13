/* Keyboard shortcut names, shown the way each platform writes them. */

export const isMac = () => typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

const MAC = { mod: '⌘', cmd: '⌘', meta: '⌘', ctrl: '⌃', control: '⌃', alt: '⌥', option: '⌥', shift: '⇧', enter: '↩', return: '↩', backspace: '⌫', delete: '⌦', escape: 'esc', esc: 'esc', tab: '⇥', space: 'Space', up: '↑', down: '↓', left: '←', right: '→' };
const OTHER = { mod: 'Ctrl', cmd: 'Ctrl', meta: 'Win', ctrl: 'Ctrl', control: 'Ctrl', alt: 'Alt', option: 'Alt', shift: 'Shift', enter: 'Enter', return: 'Enter', backspace: 'Backspace', delete: 'Del', escape: 'Esc', esc: 'Esc', tab: 'Tab', space: 'Space', up: '↑', down: '↓', left: '←', right: '→' };

/**
 * 'mod+shift+k' → ['⌘', '⇧', 'K'] on Apple devices, ['Ctrl', 'Shift', 'K'] elsewhere.
 * `mod` is ⌘ on Mac and Ctrl elsewhere. A lone '+' key is written 'plus'.
 *
 * @param {string | string[]} keys
 * @param {boolean} [mac] force a platform (default: detect)
 * @returns {string[]}
 */
export function formatShortcut(keys, mac = isMac()) {
  const list = Array.isArray(keys) ? keys : String(keys).split('+');
  const names = mac ? MAC : OTHER;
  return list
    .map((k) => k.trim())
    .filter(Boolean)
    .map((k) => {
      const lower = k.toLowerCase();
      if (lower === 'plus') return '+';
      return names[lower] ?? (k.length === 1 ? k.toUpperCase() : k[0].toUpperCase() + k.slice(1));
    });
}
