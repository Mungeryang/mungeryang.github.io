import { getCollection, type CollectionEntry } from 'astro:content';

export type Status = CollectionEntry<'statuses'>;
export function statusDate(entry: Status) {
  const value = entry.data.date;
  return new Date(
    value.length === 10
      ? `${value}T00:00:00+08:00`
      : value.replace(' ', 'T') + (/(Z|[+-]\d{2}:\d{2})$/.test(value) ? '' : '+08:00'),
  );
}
export function statusStamp(entry: Status) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(statusDate(entry));
}
export const statusWeek = (entry: Status) =>
  new Intl.DateTimeFormat('zh-CN', { timeZone: 'Asia/Shanghai', weekday: 'short' }).format(
    statusDate(entry),
  );
export const statusURL = (entry: Status) =>
  `/status/${entry.id.split('/').map(encodeURIComponent).join('/')}/`;
export const statusAnchor = (entry: Status) =>
  `s-${encodeURIComponent(entry.id).replaceAll('%', '_')}`;
export function statusText(entry: Status, limit = 100) {
  const plain = (entry.body || '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]*>/g, '')
    .replace(/[#*_`>~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length > limit ? plain.slice(0, limit) + '…' : plain;
}
export async function allStatuses() {
  return (await getCollection('statuses', ({ data }) => !data.draft)).sort(
    (a, b) => statusDate(b).valueOf() - statusDate(a).valueOf() || b.id.localeCompare(a.id),
  );
}
