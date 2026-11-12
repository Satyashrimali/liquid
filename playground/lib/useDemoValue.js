import { useState } from 'react';

/** Selected value for a demo; falls back to the first item if the list changes. */
export function useDemoValue(items) {
  const [value, setValue] = useState(items[1]?.value ?? items[0]?.value);
  const current = items.some((o) => o.value === value) ? value : items[0]?.value;
  return [current, setValue];
}
