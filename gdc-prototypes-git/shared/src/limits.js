// Shared constants used by the kit and every prototype. Source: PRD FR-3.1-002 and Data Availability doc V1.41.
export const DAY = 86400000;
export const NOW_MS = Date.now();
export const LIMITS = { queryMs: 7 * DAY, availMs: 730 * DAY, pageSize: 100, maxTags: 10 };
