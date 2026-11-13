/* Sample replies, code and thinking text for the chat component pages. */

export const USER_QUESTION = 'Can you help me plan a three-day trip to Lisbon on a mid-range budget?';

export const MARKDOWN_SAMPLES = {
  answer: `Here’s a relaxed **three-day plan** for Lisbon, with time to wander.

## Day 1: Old town
- Morning in **Alfama**: walk up to the *Miradouro de Santa Luzia*
- Lunch at a small tasca (try the grilled sardines)
- Evening: listen to fado in a local bar

## Day 2: Belém and the river
1. Monastery and tower in the morning
2. Pastéis de Belém, of course
3. Sunset at the LX Factory

| Item | Per day |
| :--- | ---: |
| Hotel | €90 |
| Food | €45 |
| Transport | €8 |

> Tip: buy a *Viva Viagem* card on day one, it covers trams and the metro.

Want me to turn this into a printable checklist?`,
  code: `The bug is that \`parseDate\` treats the month as zero-based. Here’s a fixed version:

\`\`\`ts
export function parseDate(input: string): Date {
  // "2026-11-13" → [2026, 11, 13]
  const [year, month, day] = input.split('-').map(Number);
  return new Date(year, month - 1, day); // months start at 0
}
\`\`\`

Run the tests again with \`npm test\`, and the **three failing cases** should pass.`,
  everything: `# Heading one
## Heading two
### Heading three

A paragraph with **bold**, *italic*, ***both***, ~~strike~~, \`inline code\` and a [link](https://example.com).
A bare URL works too: https://example.com/docs

- Unordered item
- Another, with a nested list:
  - nested one
  - nested two
- [x] A finished task
- [ ] A task still to do

1. First
2. Second
3. Third

> A quote, with **formatting** inside.

---

| Language | Typed | Year |
| :-- | :-: | --: |
| JavaScript | no | 1995 |
| TypeScript | yes | 2012 |

\`\`\`python
def greet(name: str) -> str:
    """Say hello."""
    return f"Hello, {name}!"  # friendly
\`\`\``,
};

export const CODE_SAMPLES = {
  tsx: {
    filename: 'Counter.tsx',
    code: `import { useState } from 'react';

export function Counter({ start = 0 }: { start?: number }) {
  const [count, setCount] = useState(start);
  // Clicking adds one
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}`,
  },
  python: {
    filename: 'stats.py',
    code: `from statistics import mean

def summarise(values: list[float]) -> dict:
    """Return the basic stats of a list."""
    if not values:
        return {"count": 0}
    return {"count": len(values), "mean": round(mean(values), 2), "max": max(values)}

print(summarise([3.5, 4.0, 9.25]))  # {'count': 3, ...}`,
  },
  bash: {
    filename: 'setup.sh',
    code: `#!/usr/bin/env bash
set -euo pipefail

# Install and start the docs site
npm install --save glassform
export PORT=\${PORT:-5173}
npm run dev -- --port "$PORT"`,
  },
  json: {
    filename: 'package.json',
    code: `{
  "name": "my-chat-app",
  "private": true,
  "dependencies": { "glassform": "^0.1.0", "react": "^19.0.0" },
  "scripts": { "dev": "vite", "build": "vite build" }
}`,
  },
  css: {
    filename: 'theme.css',
    code: `/* Brand colours for the chat */
:root {
  --lg-accent: #4f7cff;
  --lg-radius: 20px;
}
.chat-page { max-width: 48rem; margin: 0 auto; padding: 2rem 1rem; }`,
  },
  sql: {
    filename: 'top-customers.sql',
    code: `-- Top 5 customers by spend this year
SELECT c.name, SUM(o.total) AS spend
FROM customers c
JOIN orders o ON o.customer_id = c.id
WHERE o.created_at >= '2026-01-01'
GROUP BY c.name
ORDER BY spend DESC
LIMIT 5;`,
  },
};

export const THINKING_TEXT = `The person wants three days in Lisbon on a mid-range budget.
Day 1 should cover the old town, since it's close to most hotels.
Belém is a short tram ride away and fits well in one morning.
I should give a rough daily budget so they can check it against theirs.
A table works well for the costs; keep the rest as short lists.`;

export const THINKING_STEPS = ['Reading the request', 'Picking neighbourhoods for each day', 'Estimating daily costs', 'Writing the plan'];
