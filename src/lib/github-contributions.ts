export async function githubContributions(profile: string) {
  const username = /^https:\/\/github\.com\/([a-z\d-]+)\/?$/i.exec(profile)?.[1];
  if (!username) return;

  try {
    const response = await fetch(`https://github.com/users/${username}/contributions`, {
      headers: { 'Accept-Language': 'en-US' },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const html = await response.text();
    // GitHub pairs each calendar cell with a tooltip containing its daily count.
    const counts = new Map<string, number>();
    for (const [, id, count] of html.matchAll(
      /<tool-tip\b[^>]*\bfor="(contribution-day-component-[^"]+)"[^>]*>\s*(No|[\d,]+) contributions?\b/gi,
    )) {
      counts.set(id, count.toLowerCase() === 'no' ? 0 : Number(count.replaceAll(',', '')));
    }

    const days = Array.from(
      html.matchAll(/<td\b[^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*>/g),
      ([cell]) => {
        const date = cell.match(/\bdata-date="([^"]+)"/)![1];
        const id = cell.match(/\bid="([^"]+)"/)?.[1];
        const level = cell.match(/\bdata-level="([0-4])"/)?.[1];
        const count = id && counts.get(id);
        if (level === undefined || typeof count !== 'number') {
          throw new Error(`Incomplete GitHub contribution data for ${date}`);
        }
        return { date, level: Number(level), count };
      },
    ).sort((a, b) => a.date.localeCompare(b.date));

    if (!days.length) throw new Error('GitHub contribution calendar is empty');
    return days;
  } catch (error) {
    console.warn(`Could not load the GitHub contribution calendar for ${username}:`, error);
  }
}
