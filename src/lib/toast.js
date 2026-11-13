/* The toast queue. `toast()` can be called from anywhere (event handlers, API
   code); <GlassToaster /> subscribes and renders it. */

let toasts = [];
let version = 0;
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());

export const subscribeToasts = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const getToasts = () => toasts;
const EMPTY = [];
export const getServerToasts = () => EMPTY;

/**
 * Show a toast. Returns its id. Calling again with the same `id` updates that
 * toast in place and restarts its timer (loading → done).
 *
 * toast('Saved')
 * toast('Upload failed', { tone: 'negative', description: 'Try again.', action: { label: 'Retry', onClick } })
 * toast({ id: 'up', title: 'Uploading…', duration: Infinity }); … toast({ id: 'up', title: 'Uploaded', tone: 'positive' })
 *
 * @param {import('react').ReactNode | object} titleOrToast
 * @param {{ id?, description?, tone?, icon?, action?: { label, onClick }, duration?, dismissible?, className?, style? }} [options]
 */
export function toast(titleOrToast, options) {
  const input = titleOrToast && typeof titleOrToast === 'object' && !('$$typeof' in titleOrToast) ? titleOrToast : { ...options, title: titleOrToast };
  const id = input.id ?? `toast-${version + 1}`;
  const next = { ...input, id, version: ++version };
  toasts = toasts.some((t) => t.id === id) ? toasts.map((t) => (t.id === id ? next : t)) : [...toasts, next];
  emit();
  return id;
}

/** Close one toast, or every toast when called without an id. */
toast.dismiss = (id) => {
  toasts = id === undefined ? [] : toasts.filter((t) => t.id !== id);
  emit();
};

toast.success = (title, options) => toast({ ...options, title, tone: 'positive' });
toast.error = (title, options) => toast({ ...options, title, tone: 'negative' });
toast.warning = (title, options) => toast({ ...options, title, tone: 'warning' });
toast.info = (title, options) => toast({ ...options, title, tone: 'info' });
