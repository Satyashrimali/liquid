/* Sample data for the Table and Stat Card pages. Deterministic so screenshots stay stable. */

const FIRST = ['Ava', 'Liam', 'Maya', 'Noah', 'Zoe', 'Ethan', 'Isla', 'Kai', 'Lena', 'Omar', 'Priya', 'Ravi', 'Sofia', 'Theo', 'Uma', 'Yuki', 'Aria', 'Leo', 'Nina', 'Hugo', 'Ines', 'Jonas', 'Mila', 'Sami', 'Tara', 'Felix', 'Rosa', 'Arjun', 'Elsa', 'Diego', 'Hana', 'Milo'];
const LAST = ['Chen', 'Patel', 'Okafor', 'Silva', 'Novak', 'Kim', 'Haddad', 'Moreau', 'Jensen', 'Rossi', 'Sato', 'Mehta', 'Lopez', 'Berg', 'Duarte', 'Ito'];
const ROLES = ['Designer', 'Engineer', 'Product manager', 'Researcher', 'Engineer', 'Marketing', 'Engineer', 'Support'];
const TEAMS = ['Core', 'Growth', 'Platform', 'Mobile', 'Design systems'];
const STATUSES = ['Active', 'Active', 'Active', 'Invited', 'Active', 'Paused'];

/** Tiny seeded random so values look organic but never change. */
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seeded(42);

export const PEOPLE = FIRST.map((first, i) => {
  const last = LAST[(i * 7) % LAST.length];
  const base = 20 + rand() * 60;
  return {
    id: `u${i + 1}`,
    name: `${first} ${last}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@studio.dev`,
    role: ROLES[i % ROLES.length],
    team: TEAMS[(i * 3) % TEAMS.length],
    status: STATUSES[(i * 5) % STATUSES.length],
    revenue: Math.round(800 + rand() * 24000),
    joined: new Date(2022 + (i % 4), (i * 5) % 12, 1 + ((i * 11) % 27)),
    activity: Array.from({ length: 12 }, (_, k) => Math.round(base + Math.sin(k / 1.7 + i) * 14 + rand() * 18)),
    hue: (i * 47) % 360,
  };
});

/** Rising series for stat-card sparklines; reversed when the trend is down. */
export const TREND = [18, 22, 19, 27, 25, 31, 29, 36, 34, 41, 39, 46, 44, 52];

