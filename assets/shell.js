// Every page loads this small file: search, the light and dark switch, and a mark on the section you are reading.
(() => {
  const root = document.currentScript.src.replace(/assets\/shell\.js.*$/, ''), doc = document.documentElement;
  const keep = { get: () => { try { return localStorage.getItem('look') } catch { return null } }, set: v => { try { localStorage.setItem('look', v) } catch { } } };
  if (keep.get()) doc.style.colorScheme = keep.get();        // before the page is drawn, so nothing flashes
  const dark = () => (keep.get() || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e };

  // ---------- search ----------
  let box, input, hits, data;
  const examples = ['relay', 'xenon', 'transformer', 'torque', 'fuse', 'glasses'];
  function link(cls, url, title, text, image) {
    const a = el('a', cls), body = el('span'); a.href = root + url;
    if (image) { const i = el('img'); i.src = root + image; i.alt = ''; i.loading = 'lazy'; a.append(i) }
    body.append(el('strong', '', title), el('small', '', text)); a.append(body); return a;
  }
  function show() {
    const words = input.value.toLowerCase().split(/[^\p{L}\p{N}.]+/u).filter(Boolean); hits.replaceChildren();
    if (!data) return hits.append(el('p', '', 'Loading the list of pages.'));
    if (!words.length) {
      const row = el('div', 'ex'); examples.forEach(w => { const b = el('button', '', w); b.type = 'button'; b.onclick = () => { input.value = w; show(); input.focus() }; row.append(b) });
      return hits.append(el('p', '', 'Search ' + data.pages.length + ' pages and ' + data.words.length + ' key words. For example:'), row);
    }
    // Every word must be found. A word in the title counts more than a word in the text.
    const score = (title, text) => { let n = 0; const t = title.toLowerCase(), all = (title + ' ' + text).toLowerCase(); for (const w of words) { if (!all.includes(w)) return 0; n += t.startsWith(w) ? 5 : t.includes(w) ? 3 : 1 } return n };
    const best = (list, f, max) => list.map(x => [f(x), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).slice(0, max).map(x => x[1]);
    const pages = best(data.pages, p => score(p.t, p.s + ' ' + p.g + ' ' + p.k), 12), terms = best(data.words, w => score(w.w, w.m), 8);
    if (pages.length) hits.append(el('h2', '', 'Pages'), ...pages.map(p => link('s-hit', p.u, p.t, p.s, p.i)));
    if (terms.length) hits.append(el('h2', '', 'Key words'), ...terms.map(w => link('s-hit w', w.u, w.w, w.m)));
    if (!pages.length && !terms.length) hits.append(el('p', '', 'Nothing found. Try one shorter word.'));
    hits.scrollTop = 0;
  }
  function openSearch() {
    if (!box) {
      box = el('dialog', 's-dlg'); box.setAttribute('aria-label', 'Search'); const form = el('form'), close = el('button', '', 'Close'); hits = el('div', 's-hits');
      input = el('input'); input.type = 'search'; input.placeholder = 'Search pages and key words'; input.setAttribute('aria-label', 'Search pages and key words');
      form.onsubmit = e => { e.preventDefault(); const a = hits.querySelector('a'); if (a && input.value.trim()) location.href = a.href };
      close.type = 'button'; close.onclick = () => box.close(); form.append(input, close); box.append(form, hits); document.body.append(box);
      box.onclick = e => { if (e.target === box) box.close() }; input.oninput = show;
      box.onkeydown = e => { const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!step) return; e.preventDefault(); const all = [input, ...hits.querySelectorAll('a')], at = all.indexOf(document.activeElement); all[Math.max(0, Math.min(all.length - 1, at + step))].focus() };
      fetch(root + 'assets/search.json').then(r => r.json()).then(d => { data = d; show() }).catch(() => hits.replaceChildren(el('p', '', 'The search list did not load. Please try again.')));
    }
    box.showModal(); input.select(); show();
  }

  addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-find]').forEach(b => b.onclick = openSearch);
    addEventListener('keydown', e => { if ((e.key === '/' && !e.target.closest('input,textarea,select')) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); openSearch() } });
    const look = document.querySelector('.s-look');
    if (look) {
      const name = () => look.setAttribute('aria-label', dark() ? 'Use light colours' : 'Use dark colours'); name(); look.title = look.getAttribute('aria-label');
      look.onclick = () => { const v = dark() ? 'light' : 'dark'; keep.set(v); doc.style.colorScheme = v; name(); look.title = look.getAttribute('aria-label'); dispatchEvent(new Event('look')) };
    }
    document.querySelectorAll('.s-links a').forEach(a => a.addEventListener('click', () => { const m = a.parentElement; if (m.matches(':popover-open')) m.hidePopover() }));

    // ---------- wide drawings and tables on a phone: a soft edge and a label show that there is more ----------
    document.querySelectorAll('.wrap').forEach(w => {
      const side = el('div', 's-side'); w.before(side); side.append(w, el('span', '', 'Swipe to see more'));
      const see = () => { const more = w.scrollWidth - w.clientWidth - w.scrollLeft > 12; side.classList.toggle('more', more); if (more) w.tabIndex = 0; if (w.scrollLeft > 24) side.classList.add('seen') };
      w.addEventListener('scroll', see, { passive: true }); const watch = new ResizeObserver(see); watch.observe(w); if (w.firstElementChild) watch.observe(w.firstElementChild); see();
    });

    // ---------- mark the section you are reading ----------
    const row = document.querySelector('nav[aria-label=Sections] div'); if (!row) return;
    const links = [...row.querySelectorAll('a[href^="#"]')], parts = links.map(a => document.getElementById(a.hash.slice(1))); let now = -2, waiting = false;
    const mark = () => {
      waiting = false; let n = -1; parts.forEach((p, i) => { if (p && p.getClientRects().length && p.getBoundingClientRect().top < innerHeight * .4) n = i }); if (n === now) return; now = n;
      links.forEach((a, i) => i === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      const a = links[n]; if (a && row.scrollWidth > row.clientWidth) row.scrollTo({ left: a.offsetLeft - row.offsetLeft - row.clientWidth / 3, behavior: 'smooth' });
    };
    addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(mark) } }, { passive: true }); mark();
  });
})();
