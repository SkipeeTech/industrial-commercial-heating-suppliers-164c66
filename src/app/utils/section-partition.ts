/**
 * Keeps the document head + hero on the critical path for LCP.
 * Everything after `hero` may lazy-load; if there is no `hero`, sync the first two entries.
 */
export function partitionSectionsThroughHero(sections: string[]): {
  sync: string[];
  async: string[];
} {
  const heroIdx = sections.indexOf("hero");
  if (heroIdx >= 0) {
    return {
      sync: sections.slice(0, heroIdx + 1),
      async: sections.slice(heroIdx + 1),
    };
  }
  const n = Math.min(2, sections.length);
  return { sync: sections.slice(0, n), async: sections.slice(n) };
}
