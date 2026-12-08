const millisecondsPerDay = 24 * 60 * 60 * 1000;

export function siteOnlineDays(launchedAt: string) {
  return Math.max(0, Math.floor((Date.now() - Date.parse(launchedAt)) / millisecondsPerDay));
}
