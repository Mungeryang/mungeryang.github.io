export {};
type Quote = { anchor: string; text: string; date: string };
const root = document.querySelector<HTMLElement>('#status-feed')!;
const quotes: Quote[] = JSON.parse(root.querySelector('#status-quotes')?.textContent || '[]');
const notes = [...root.querySelectorAll<HTMLElement>('.status-note')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let currentQuote = 0;
root.querySelector('#status-shuffle')?.addEventListener('click', () => {
  if (quotes.length < 2) return;
  currentQuote =
    (currentQuote + 1 + Math.floor(Math.random() * (quotes.length - 1))) % quotes.length;
  const quote = quotes[currentQuote];
  root.querySelector('#status-quote')!.textContent = quote.text;
  root.querySelector('#status-quote-date')!.textContent = quote.date;
  root.querySelector<HTMLAnchorElement>('#status-quote-go')!.href = `#${quote.anchor}`;
});
function measure() {
  for (const note of notes) {
    const text = note.querySelector<HTMLElement>('.status-text')!;
    const button = note.querySelector<HTMLButtonElement>('.status-expand')!;
    const long = text.scrollHeight > 235;
    note.classList.toggle('status-long', long);
    button.hidden = !long;
  }
}
measure();
// Fonts, images and viewport changes may turn a short note into a long one.
document.fonts.ready.then(measure);
root.querySelectorAll('img').forEach((image) => image.addEventListener('load', measure));
const resizeObserver = new ResizeObserver(measure);
notes.forEach((note) => resizeObserver.observe(note.querySelector('.status-text')!));
root.querySelectorAll<HTMLButtonElement>('.status-expand').forEach((button) =>
  button.addEventListener('click', () => {
    const note = button.closest('.status-note')!;
    const open = note.classList.toggle('status-open');
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? '收起 ↑' : '展开全文 ↓';
  }),
);
function jump(note: HTMLElement) {
  note.focus({ preventScroll: true });
  note.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'center' });
  notes.forEach((item) => item.classList.toggle('status-selected', item === note));
}
function fromHash() {
  let id: string;
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  const note = notes.find((item) => item.id === id);
  if (note) jump(note);
}
root.querySelector('#status-quote-go')?.addEventListener('click', (event) => {
  const note = notes.find((item) => item.id === quotes[currentQuote]?.anchor);
  if (!note) return;
  event.preventDefault();
  history.pushState(null, '', `#${note.id}`);
  jump(note);
});
let at = -1;
document.addEventListener('keydown', (event) => {
  if (
    !notes.length ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey ||
    (event.target as Element).closest(
      'input,textarea,select,[contenteditable]:not([contenteditable="false"]),dialog',
    ) ||
    document.querySelector('dialog[open]')
  )
    return;
  if (event.key !== 'f' && event.key !== 'g') return;
  event.preventDefault();
  const focused = notes.findIndex(
    (note) => note === document.activeElement || note.contains(document.activeElement),
  );
  if (focused >= 0) at = focused;
  at = Math.min(notes.length - 1, Math.max(0, at + (event.key === 'g' ? 1 : -1)));
  jump(notes[at]);
});
fromHash();
window.addEventListener('hashchange', fromHash);
