import { ActionFeedbackDemo } from '../../demos/ActionFeedbackDemo';
import { ConfettiDemo } from '../../demos/ConfettiDemo';
import { PaymentButtonDemo } from '../../demos/PaymentButtonDemo';
import { StatusMarkDemo } from '../../demos/StatusMarkDemo';
import { TransactionStatusDemo } from '../../demos/TransactionStatusDemo';
import { imp, jsx } from '../../lib/codegen';
import { GLASS_PROPS, glassControls, glassValues, pickGlass } from '../glass';
import { PALETTE_CONTROL, paletteCode } from '../palettes';

/* Feedback: what happens after you press — success, failure, payments, celebration. */

export const STATUS_MARK_ENTRY = {
  slug: 'status-mark',
  name: 'Status Mark',
  tagline: 'An animated status icon: a spinner that closes into a ring and draws a tick when the work is done — with sparks and ripples — or a cross that shakes, a warning that pulses, an “i”. Outline, filled, on liquid glass, or just the mark.',
  Demo: StatusMarkDemo,
  defaults: glassValues({ status: 'success', appearance: 'filled', size: 96, strokeWidth: 3.2, burst: true, ripple: true, duration: 450, thickness: 14, refraction: 55, material: undefined }),
  controls: [
    { key: 'status', label: 'Status', type: 'select', options: ['success', 'error', 'warning', 'info', 'loading'] },
    { key: 'appearance', label: 'Appearance', type: 'select', options: ['outline', 'filled', 'glass', 'minimal'] },
    { key: 'size', label: 'Size', type: 'range', min: 24, max: 160, step: 2, unit: 'px' },
    { key: 'strokeWidth', label: 'Stroke', type: 'range', min: 1.5, max: 6, step: 0.1 },
    { key: 'burst', label: 'Sparks on success', type: 'toggle' },
    { key: 'ripple', label: 'Ripples', type: 'toggle' },
    { key: 'duration', label: 'Draw time', type: 'range', min: 150, max: 1500, step: 25, unit: 'ms' },
    ...glassControls('material'),
  ],
  code: (p) =>
    imp('StatusMark') +
    '// spinner while working, then a drawn tick or cross\n' +
    jsx(
      'StatusMark',
      {
        status: { raw: "saving ? 'loading' : failed ? 'error' : 'success'" },
        appearance: p.appearance,
        size: p.size,
        strokeWidth: p.strokeWidth,
        burst: p.burst ? undefined : { raw: 'false' },
        ripple: p.ripple ? undefined : { raw: 'false' },
        duration: p.duration,
        ...(p.appearance === 'glass' ? pickGlass(p) : {}),
        material: undefined,
      },
      null,
      { appearance: 'outline', size: 64, strokeWidth: 3.2, duration: 450 },
    ),
  props: [
    ['status', "'idle' | 'loading' | 'success' | 'error' | 'warning' | 'info'", "'success'", 'Each change plays the animation for the new status.'],
    ['appearance', "'outline' | 'filled' | 'glass' | 'minimal'", "'outline'", 'Ring that draws itself; disc that pops in; liquid-glass disc; just the mark.'],
    ['size / strokeWidth', 'number', '64 / 3.2', 'px, and line width in a 52-unit box.'],
    ['color', 'string', 'per status', 'Override the tone (green, red, yellow, blue).'],
    ['burst / ripple', 'boolean', 'true / true', 'Sparks fly out on success; rings spread out on success and error.'],
    ['duration', 'number', '450', 'ms to draw the mark.'],
    ['playKey', 'any', '-', 'Change it to replay without changing status.'],
    ['labels', 'object', 'STATUS_MARK_LABELS', 'Spoken by screen readers for each status.'],
    ...GLASS_PROPS.filter((r) => r[0] !== 'material').map((r) => (r[0] === 'variant' ? [r[0], r[1], r[2], 'Glass settings apply to the glass disc (appearance="glass").'] : r)),
  ],
};

export const PAYMENT_BUTTON_ENTRY = {
  slug: 'glass-payment-button',
  name: 'Glass Payment Button',
  tagline: 'The pay button that tells you what happened. Pressed, it shrinks into a spinning glass circle; when the payment goes through it grows back green with a tick drawing itself (and confetti, if you like); when it fails it turns red, shakes and shows a cross. Then it’s ready again.',
  Demo: PaymentButtonDemo,
  defaults: glassValues({ label: 'Pay $49.00', outcome: 'random', delay: 1800, size: 'md', morph: true, celebrate: true, fullWidth: true, successText: 'Paid', errorText: 'Card declined', thickness: 14, refraction: 55 }),
  controls: [
    { key: 'label', label: 'Label', type: 'text' },
    {
      key: 'outcome',
      label: 'Demo payment',
      type: 'select',
      options: [
        { value: 'random', label: 'Random' },
        { value: 'succeed', label: 'Always succeeds' },
        { value: 'fail', label: 'Always fails' },
      ],
    },
    { key: 'delay', label: 'Takes', type: 'range', min: 300, max: 5000, step: 100, unit: 'ms' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'] },
    { key: 'morph', label: 'Shrink to a circle', type: 'toggle' },
    { key: 'celebrate', label: 'Confetti on success', type: 'toggle' },
    { key: 'fullWidth', label: 'Full width', type: 'toggle' },
    { key: 'successText', label: 'Success text', type: 'text' },
    { key: 'errorText', label: 'Failure text', type: 'text' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassPaymentButton') +
    '// resolve = paid, reject = failed\nconst pay = () => fetch(\'/api/pay\', { method: \'POST\' }).then((r) => { if (!r.ok) throw r; });\n\n' +
    jsx(
      'GlassPaymentButton',
      { onPay: { raw: 'pay' }, size: p.size, morph: p.morph ? undefined : { raw: 'false' }, celebrate: p.celebrate, fullWidth: p.fullWidth, successText: p.successText, errorText: p.errorText, ...pickGlass(p) },
      p.label,
      { size: 'md', successText: 'Paid', errorText: 'Declined' },
    ),
  props: [
    ['children', 'ReactNode', "'Pay'", 'The idle label, e.g. “Pay $49.00”.'],
    ['onPay', '() => Promise', '-', 'Automatic mode: resolve when paid, reject when it failed.'],
    ['status / defaultStatus / onStatusChange', "'idle' | 'processing' | 'success' | 'error'", "'idle'", 'Controlled mode: set the status yourself.'],
    ['successText / errorText', 'ReactNode', "'Paid' / 'Declined'", 'Shown next to the tick or cross.'],
    ['resetAfter', 'number', '2600', 'ms before going back to idle (0 = stay).'],
    ['morph', 'boolean', 'true', 'Shrink into a circle while processing.'],
    ['celebrate', 'boolean', 'false', 'Confetti bursts out of the button on success.'],
    ['fullWidth / size', "boolean / 'sm' | 'md' | 'lg'", "false / 'md'", ''],
    ['labels', 'object', 'PAYMENT_BUTTON_LABELS', 'Spoken by screen readers: processing, success, error.'],
    ...GLASS_PROPS,
  ],
};

export const TRANSACTION_STATUS_ENTRY = {
  slug: 'glass-transaction-status',
  name: 'Glass Transaction Status',
  tagline: 'The screen after “Pay”: a glass card that shows the payment processing, then turns into a big drawn tick with the amount and receipt lines sliding in and confetti — or into a shaking cross with what went wrong and a way to retry. Works for any action with your own titles.',
  Demo: TransactionStatusDemo,
  stageHeight: 'h-[640px]',
  defaults: glassValues({ outcome: 'success', delay: 2200, amount: 49, details: true, markAppearance: 'filled', celebrate: true, blur: 16, dim: true, thickness: 16, refraction: 50 }),
  controls: [
    { key: 'outcome', label: 'Ends in', type: 'select', options: ['success', 'error'] },
    { key: 'delay', label: 'Processing for', type: 'range', min: 500, max: 6000, step: 100, unit: 'ms' },
    { key: 'amount', label: 'Amount', type: 'range', min: 1, max: 2000, step: 1 },
    { key: 'details', label: 'Receipt lines', type: 'toggle' },
    { key: 'markAppearance', label: 'Mark', type: 'select', options: ['filled', 'outline', 'glass'] },
    { key: 'celebrate', label: 'Confetti on success', type: 'toggle' },
    ...glassControls(),
  ],
  code: (p) =>
    imp('GlassTransactionStatus', 'GlassButton') +
    jsx(
      'GlassTransactionStatus',
      {
        status: { raw: 'status /* processing → success | error */' },
        amount: p.amount,
        details: p.details ? { raw: "[\n    { label: 'Paid to', value: 'Aurora Labs' },\n    { label: 'Reference', value: 'AUR-82F1-0042' },\n  ]" } : undefined,
        markAppearance: p.markAppearance,
        celebrate: p.celebrate ? undefined : { raw: 'false' },
        actions: { raw: "(s) => s === 'error' && <GlassButton onClick={retry}>Try again</GlassButton>" },
        ...pickGlass(p),
      },
      null,
      { markAppearance: 'filled' },
    ),
  props: [
    ['status', "'processing' | 'success' | 'error'", "'processing'", 'Change it as the action progresses.'],
    ['amount / currency / locale', 'number | string / string', "- / 'USD'", 'Numbers are formatted as money. Struck through on failure.'],
    ['title / description', 'ReactNode', 'per status', 'Override the text (use any action: “Message sent”, “Booking confirmed”).'],
    ['details', '{ label, value }[]', '[]', 'Receipt lines that slide in on success and error.'],
    ['actions', 'ReactNode | (status) => ReactNode', '-', 'Buttons under the card, e.g. “Try again” on error.'],
    ['markAppearance', "'filled' | 'outline' | 'glass'", "'filled'", 'Style of the big status mark.'],
    ['celebrate', 'boolean', 'true', 'Confetti from the tick on success.'],
    ['labels', 'object', 'TRANSACTION_LABELS', 'Per-status { title, description } defaults.'],
    ['classNames', 'object', '-', 'mark, title, amount, description, details, actions.'],
    ...GLASS_PROPS,
  ],
};

export const ACTION_FEEDBACK_ENTRY = {
  slug: 'action-feedback',
  name: 'Action Feedback',
  tagline: 'Wrap anything to give it a reaction when something happens: shake a field with a wrong code, pop a button that worked, wiggle a locked item, ring a card in green or red. Uses the Web Animations API, so it never fights the element’s own styles.',
  Demo: ActionFeedbackDemo,
  defaults: { intensity: 1, color: '#30d158' },
  controls: [
    { key: 'intensity', label: 'Intensity', type: 'range', min: 0.3, max: 2.5, step: 0.05 },
    { key: 'color', label: 'Glow colour', type: 'color' },
  ],
  code: (p) =>
    imp('ActionFeedback', 'GlassTextField') +
    '// shake the field every time the code is wrong\n' +
    jsx('ActionFeedback', { play: { raw: 'wrongAttempts' }, effect: 'shake', intensity: p.intensity }, '<GlassTextField value={code} onChange={setCode} />', { intensity: 1 }) +
    '\n\n// a green ring when it saved\n' +
    jsx('ActionFeedback', { play: { raw: 'savedAt' }, effect: 'glow', color: p.color || '#30d158', radius: '14px' }, '<Card>…</Card>', {}),
  props: [
    ['play', 'any', '-', 'Change it to play: a counter, a timestamp, an error message. null / false do nothing.'],
    ['effect', "'shake' | 'pop' | 'pulse' | 'bounce' | 'wiggle' | 'jelly' | 'glow' | 'flash'", "'shake'", 'The reaction.'],
    ['intensity', 'number', '1', '0.5 subtle … 2 strong.'],
    ['duration', 'number', 'per effect', 'ms.'],
    ['color / radius', 'string', "'#30d158' / -", 'Glow colour and the corner radius of the glow ring.'],
    ['as', 'ElementType', "'span'", 'The wrapper (inline-block).'],
  ],
};

const SHAPE_OPTIONS = ['mixed', 'circles', 'stars', 'strips'];
export const CONFETTI_ENTRY = {
  slug: 'confetti',
  name: 'Confetti',
  tagline: 'Celebrate a success: paper confetti that flutters and flips as it falls, bursting from a button, firing from both corners, or popping like fireworks. Call confetti() from any handler, or use <Confetti fire={…}>. Tiny and short with Reduce Motion.',
  Demo: ConfettiDemo,
  defaults: { count: 140, spread: 80, velocity: 45, gravity: 1, scalar: 1, palette: 'celebrate', shapes: 'mixed' },
  controls: [
    { key: 'count', label: 'Pieces', type: 'range', min: 10, max: 400, step: 5 },
    { key: 'spread', label: 'Spread', type: 'range', min: 10, max: 360, step: 5, unit: '°' },
    { key: 'velocity', label: 'Power', type: 'range', min: 10, max: 90, step: 1 },
    { key: 'gravity', label: 'Gravity', type: 'range', min: 0.2, max: 3, step: 0.05 },
    { key: 'scalar', label: 'Piece size', type: 'range', min: 0.4, max: 3, step: 0.05 },
    PALETTE_CONTROL,
    { key: 'shapes', label: 'Shapes', type: 'select', options: SHAPE_OPTIONS },
  ],
  code: (p) =>
    "import { confetti, Confetti } from 'glassform';\n\n" +
    `// from an event handler, out of the pressed button\n<button onClick={(e) => confetti({ element: e.currentTarget, count: ${p.count}, spread: ${p.spread}${p.palette !== 'celebrate' ? `, palette: ${paletteCode(p.palette).raw}` : ''} })}>\n  Celebrate\n</button>\n\n` +
    '// presets\nconfetti.cannons();\nconfetti.fireworks(2.5);\n\n// declaratively: fires each time `fire` changes\n<Confetti fire={orderId}>\n  <StatusMark status="success" />\n</Confetti>',
  props: [
    ['confetti(options)', 'function', '-', 'One burst. Options below.'],
    ['origin / element', '{ x, y } (0–1) / Element', 'middle', 'Where it bursts from: a point in the window, or the centre of an element.'],
    ['count / spread / angle', 'number', '120 / 70 / 90', 'Pieces, cone width (degrees) and direction (90 = up).'],
    ['velocity / gravity / drag', 'number', '45 / 1 / 0.94', 'Launch power, fall speed, air resistance.'],
    ['duration / scalar', 'number', '3 / 1', 'Seconds a piece lives, and piece size.'],
    ['palette / shapes', "string[] / ('square'|'circle'|'strip'|'star')[]", 'CONFETTI_PALETTE / mixed', 'Colours and paper shapes.'],
    ['confetti.cannons(options) / confetti.fireworks(seconds, options) / confetti.reset()', 'function', '-', 'Two corner cannons; star bursts across the top; clear everything.'],
    ['<Confetti fire preset options>', 'component', '-', 'Fires whenever `fire` changes (never on first render). preset: burst | cannons | fireworks. Wrap children to burst from them.'],
  ],
};
