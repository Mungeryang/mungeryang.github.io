/** Canonical IDs for both single Markdown files and folder/index.md entries. */
export function contentId(entry) {
  return entry.replace(/\.(md|mdx|ya?ml|json)$/i, '').replace(/\/index$/, '');
}

/** Treat timestamps without an offset as China time, independent of the build host. */
export function contentDate(value) {
  if (value instanceof Date) {
    if (Number.isNaN(value.valueOf())) throw new Error('Invalid content date');
    return (
      new Intl.DateTimeFormat('sv-SE', {
        timeZone: 'Asia/Shanghai',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      })
        .format(value)
        .replace(' ', 'T') + '+08:00'
    );
  }
  const input = String(value).trim();
  if (!/^\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})?)?$/.test(input))
    throw new Error(`Invalid content date: ${input}`);
  const day = input.slice(0, 10);
  const dayDate = new Date(`${day}T00:00:00Z`);
  if (Number.isNaN(dayDate.valueOf()) || dayDate.toISOString().slice(0, 10) !== day)
    throw new Error(`Invalid calendar date: ${input}`);
  let date = input.length === 10 ? `${input}T00:00:00+08:00` : input.replace(' ', 'T');
  if (!/(Z|[+-]\d{2}:\d{2})$/.test(date)) date += '+08:00';
  if (Number.isNaN(new Date(date).valueOf())) throw new Error(`Invalid content date: ${input}`);
  return date;
}

/** A custom permalink is a local page path, never a remote URL or query string. */
export function permalinkPath(path) {
  if (
    typeof path !== 'string' ||
    !path.startsWith('/') ||
    path.startsWith('//') ||
    /[?#\\]/.test(path)
  )
    throw new Error(`Invalid permalink: ${path}`);
  const segments = path.split('/').filter(Boolean);
  const decoded = segments.map((segment) => decodeURIComponent(segment));
  if (
    !segments.length ||
    decoded.some((segment) => ['.', '..'].includes(segment) || /[/?#\\\x00-\x1f]/.test(segment))
  )
    throw new Error(`Invalid permalink: ${path}`);
  return decoded.join('/');
}

export function titleSlug(title) {
  const value = title
    .trim()
    .normalize('NFC')
    .replace(/[<>:"/\\|?*#%\x00-\x1f]/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[.-]+|[.-]+$/g, '');
  if (!value) throw new Error('标题不能只包含标点或空白');
  return value;
}
