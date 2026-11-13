/*
 * Sample replies for the Aurora template. There is no model: a reply is picked
 * from the words in the message and streamed in by useAssistant. Swap
 * `replyFor` for a call to your own model API to make it real.
 */

const TRIP = {
  kind: 'trip',
  thinking: 'They want three days in Lisbon on a mid-range budget.\nDay 1: the old town, close to most hotels.\nDay 2: Belém is a short tram ride away.\nA small table for daily costs helps them check the budget.',
  content: `Here’s a relaxed **three-day plan** for Lisbon, with time to wander.

## Day 1: Old town
- Morning in **Alfama**: walk up to a viewpoint for the river
- Lunch at a small tasca (try the grilled sardines)
- Evening: listen to fado in a local bar

## Day 2: Belém and the river
1. Monastery and tower in the morning
2. Custard tarts, of course
3. Sunset by the water

| Item | Per day |
| :--- | ---: |
| Hotel | €90 |
| Food | €45 |
| Transport | €8 |

> Tip: get a transport card on day one; it covers trams and the metro.

Want me to turn this into a printable checklist?`,
};

const CODE = {
  kind: 'code',
  thinking: 'JavaScript months start at 0, so new Date(2026, 11, 13) is in December.\nThe fix is to subtract one from the month.',
  content: `The bug is that \`parseDate\` passes the month straight to \`Date\`, which counts months from **0**. Here’s a fixed version:

\`\`\`ts
export function parseDate(input: string): Date {
  // "2026-11-13" → [2026, 11, 13]
  const [year, month, day] = input.split('-').map(Number);
  return new Date(year, month - 1, day); // months start at 0
}
\`\`\`

Run the tests again with \`npm test\`; the three failing cases should pass now.`,
};

const EMAIL = {
  kind: 'email',
  content: `Here’s a short, friendly follow-up:

**Subject:** Following up on the proposal

Hi Sam,

I hope your week is going well. I wanted to check whether you had a chance to look at the proposal I sent last Tuesday. Happy to walk through it on a quick call if that’s easier.

Best,
Maya

Want it more formal, or shorter?`,
};

const COMPARE = {
  kind: 'compare',
  thinking: 'A table with the same columns for each app makes the trade-offs easy to scan.',
  content: `Here’s a quick comparison of three popular kinds of note-taking app:

| | Simple notes | Linked notes | All-in-one workspace |
| :--- | :---: | :---: | :---: |
| Learning curve | Low | Medium | High |
| Works offline | ✓ | ✓ | Partly |
| Databases and tables | – | – | ✓ |
| Best for | Quick capture | Research and ideas | Team wikis |

**My pick:** start with simple notes if you mostly capture things on the go, and move to linked notes if you want to connect ideas over time.`,
};

const DOC = {
  kind: 'doc',
  thinking: 'They want a document, so I’ll put the full plan in an artifact and keep the reply short.',
  content: 'I made a launch plan from your notes. It’s open in the panel on the right, where you can switch to the code view or step back to earlier versions.\n\nThe idea: warm people up in week 1, launch in week 2, and use customer stories in week 3 to reach people who visited but didn’t sign up.',
  artifact: {
    title: 'Spring campaign launch plan',
    language: 'markdown',
    versions: [
      '# Spring campaign launch\n\nGoal: **1,000 sign-ups** in the first month.\n\n1. Week 1: teaser posts\n2. Week 2: launch email\n3. Week 3: customer stories',
      '# Spring campaign launch\n\nGoal: **2,000 sign-ups** in the first two weeks.\n\n1. Week 1: teaser posts and the landing page\n2. Week 2: launch email and partner posts\n3. Week 3: customer stories and retargeting\n\n## Budget\n\n| Channel | Budget |\n| :-- | --: |\n| Partner posts | $4,000 |\n| Video | $2,500 |\n| Retargeting | $1,500 |',
    ],
  },
};

const GENERIC = (prompt) => ({
  kind: 'generic',
  content: `Good question. Here’s how I’d approach **“${prompt.length > 80 ? `${prompt.slice(0, 77)}…` : prompt}”**:

1. **Start with the goal.** What would a great result look like for you?
2. **Break it down.** List the two or three parts that matter most.
3. **Try a first version,** then improve it with feedback.

*This is a sample reply: the Aurora template has no AI connected. Try asking it to plan a trip, write an email, fix code, compare apps or make a document.*`,
});

const BY_KIND = { trip: TRIP, code: CODE, email: EMAIL, compare: COMPARE, doc: DOC };

/** The reply for a message: { kind, content, thinking?, artifact? }. */
export function replyFor(prompt = '') {
  const p = prompt.toLowerCase();
  if (/\b(trip|travel|itinerary|holiday|vacation|visit)\b/.test(p)) return TRIP;
  if (/\b(code|bug|function|error|fix|typescript|javascript|python)\b/.test(p)) return CODE;
  if (/\b(email|e-mail|letter|reply to|follow[- ]up)\b/.test(p)) return EMAIL;
  if (/\b(compare|comparison|versus|vs\.?|table)\b/.test(p)) return COMPARE;
  if (/\b(doc|document|plan|report|brief|proposal|write up)\b/.test(p)) return DOC;
  return GENERIC(prompt);
}

/** A stored message's reply by kind (seed chats store only the kind). */
export const replyByKind = (kind) => BY_KIND[kind];

/** A short chat title from the first message. */
export function titleFor(prompt) {
  const words = prompt.replace(/\s+/g, ' ').trim().split(' ');
  const t = words.slice(0, 7).join(' ');
  return (words.length > 7 ? `${t}…` : t).replace(/^./, (c) => c.toUpperCase()) || 'New chat';
}
