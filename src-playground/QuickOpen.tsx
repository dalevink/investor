// Quick open, like app's KeyboardNavList: just start typing anywhere on the page.
// Filters by substring (starts-with first, then A-Z), highlights the match,
// arrows move, Enter or Space opens in a new tab, Esc clears.
// Server renders the list; a small inline script does the rest. No client framework.

export type QuickOpenItem = { name: string; href: string; description?: string };

export function QuickOpen({ items }: { items: QuickOpenItem[] }) {
  return (
    <div>
      <div class="mx-auto mb-4 flex max-w-lg items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-lg">
        <span class="text-slate-400">⌕</span>
        <span data-qo-search class="min-h-7 flex-1"></span>
        <span data-qo-hint class="text-sm text-slate-400">Type to search</span>
      </div>
      <ul data-qo-list class="mx-auto max-w-lg">
        {items.map((item) => (
          <li class="m-0 list-none p-0" data-qo-item data-name={item.name}>
            <a href={item.href} target="_blank" class="block rounded-md px-3 py-2 hover:bg-slate-100">
              <span data-qo-name class="text-lg font-medium">{item.name}</span>
              {item.description && <span class="block text-sm text-slate-500">{item.description}</span>}
            </a>
          </li>
        ))}
      </ul>
      <p data-qo-empty class="hidden text-center text-slate-500">No match</p>
      <script dangerouslySetInnerHTML={{ __html: quickOpenScript }} />
    </div>
  );
}

const quickOpenScript = `(() => {
  const list = document.querySelector('[data-qo-list]');
  const searchEl = document.querySelector('[data-qo-search]');
  const hintEl = document.querySelector('[data-qo-hint]');
  const emptyEl = document.querySelector('[data-qo-empty]');
  const all = [...list.querySelectorAll('[data-qo-item]')];
  let search = '';
  let selected = 0;
  let shown = all;

  const esc = (s) => s.replace(/[&<>"']/g, (ch) => '&#' + ch.charCodeAt(0) + ';');

  function render() {
    const q = search.toLowerCase();
    shown = all
      .filter((li) => li.dataset.name.toLowerCase().includes(q))
      .sort((a, b) => {
        const an = a.dataset.name.toLowerCase(), bn = b.dataset.name.toLowerCase();
        const as = an.startsWith(q), bs = bn.startsWith(q);
        if (as !== bs) return as ? -1 : 1;
        return an > bn ? 1 : -1;
      });
    selected = Math.min(selected, Math.max(shown.length - 1, 0));
    all.forEach((li) => { li.hidden = true; });
    shown.forEach((li, i) => {
      li.hidden = false;
      list.appendChild(li);
      li.firstElementChild.classList.toggle('bg-slate-100', i === selected);
      const name = li.dataset.name;
      const at = q ? name.toLowerCase().indexOf(q) : -1;
      li.querySelector('[data-qo-name]').innerHTML = at === -1 ? esc(name)
        : esc(name.slice(0, at)) + '<span class="bg-yellow-200">' + esc(name.slice(at, at + q.length)) + '</span>' + esc(name.slice(at + q.length));
    });
    searchEl.textContent = search;
    hintEl.hidden = search !== '';
    emptyEl.classList.toggle('hidden', shown.length > 0);
  }

  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); selected = Math.min(selected + 1, shown.length - 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); selected = Math.max(selected - 1, 0); }
    else if (e.key === 'Enter' || e.key === ' ') {
      const li = shown[selected];
      if (li) { e.preventDefault(); window.open(li.querySelector('a').href, '_blank'); }
      return;
    }
    else if (e.key === 'Escape') { search = ''; selected = 0; }
    else if (e.key === 'Backspace') { search = search.slice(0, -1); selected = 0; }
    else if (e.key.length === 1) { search += e.key; selected = 0; }
    else return;
    render();
  });

  render();
})();`;
