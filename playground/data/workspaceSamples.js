/* Sample data for the workspace component pages (projects, files, search, sharing). Icons are icon names. */

export const PROJECTS_SAMPLE = [
  { id: 'p1', title: 'Website redesign', description: 'New landing page, pricing page and onboarding flow for the spring launch.', updated: 'Updated 2 hours ago', badge: 'Shared', starred: true, members: ['Maya Okafor', 'Leo Brandt', 'Ana Ruiz', 'Sam Lee'] },
  { id: 'p2', title: 'Q4 planning', description: 'Goals, budget and hiring plan for the last quarter.', updated: 'Updated yesterday', badge: 'Private', members: ['Maya Okafor'] },
  { id: 'p3', title: 'Research notes', description: 'Interview transcripts and survey results from 40 customers, with summaries and themes we found.', updated: 'Updated 4 days ago', badge: 'Shared', members: ['Maya Okafor', 'Ana Ruiz'] },
];

export const FILES_SAMPLE = [
  { name: 'Customer interviews.pdf', size: 2_480_000, type: 'application/pdf' },
  { name: 'survey-results.csv', size: 84_000 },
  { name: 'launch-plan.md', size: 6_200 },
  { name: 'importer.ts', size: 12_400 },
];

export const SEARCH_SECTIONS = [
  {
    title: 'Chats',
    items: [
      { value: 'c1', label: 'Launch plan for the spring campaign', meta: '2 days ago', icon: 'chat', keywords: 'marketing launch' },
      { value: 'c3', label: 'Summarise the customer interviews', meta: 'Just now', icon: 'chat', keywords: 'research' },
      { value: 'c4', label: 'Fix the date parsing bug in the importer', meta: '1 hour ago', icon: 'chat', keywords: 'code typescript' },
      { value: 'c9', label: 'Weekend hiking packing list', meta: 'Last week', icon: 'chat' },
    ],
  },
  {
    title: 'Projects',
    items: [
      { value: 'p1', label: 'Website redesign', description: '12 chats · 8 files', icon: 'folder' },
      { value: 'p3', label: 'Research notes', description: '5 chats · 40 files', icon: 'folder' },
    ],
  },
  {
    title: 'Actions',
    items: [
      { value: 'new', label: 'New chat', icon: 'plus', shortcut: 'mod+shift+o' },
      { value: 'settings', label: 'Open settings', icon: 'settings', shortcut: 'mod+shift+,' },
    ],
  },
];

export const ARTIFACT_CODE = `<section class="plan">
  <h1>Spring campaign launch</h1>
  <p>Goal: 2,000 sign-ups in the first two weeks.</p>
  <ol>
    <li>Week 1: teaser posts and the landing page</li>
    <li>Week 2: launch email and partner posts</li>
    <li>Week 3: customer stories and retargeting</li>
  </ol>
</section>`;

export const ARTIFACT_VERSIONS = [
  { goal: '1,000 sign-ups in the first month', weeks: ['Teaser posts', 'Launch email', 'Customer stories'] },
  { goal: '2,000 sign-ups in the first two weeks', weeks: ['Teaser posts and the landing page', 'Launch email and partner posts', 'Customer stories and retargeting'] },
  { goal: '2,000 sign-ups in the first two weeks, 30% from partners', weeks: ['Teaser posts, landing page, partner kit', 'Launch email, partner posts, a short video', 'Customer stories and retargeting'] },
];
