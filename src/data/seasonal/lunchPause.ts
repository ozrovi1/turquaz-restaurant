// Lunch set menus are off for every branch over December (Osman, 22 Nov 2026).
// Dates are UK midnight in GMT; the pause ends as 1 January begins.
export const lunchPause = {
  from: "2026-12-01T00:00:00Z",
  until: "2027-01-01T00:00:00Z",
};

export function isLunchPaused(now: Date = new Date()): boolean {
  const t = now.getTime();
  return t >= Date.parse(lunchPause.from) && t < Date.parse(lunchPause.until);
}
