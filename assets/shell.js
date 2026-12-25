// Every page loads this small file: search, the light and dark switch, and a mark on the section you are reading.
(() => {
  const root = document.currentScript.src.replace(/assets\/shell\.js.*$/, ''), doc = document.documentElement;
  const keep = { get: () => { try { return localStorage.getItem('look') } catch { return null } }, set: v => { try { localStorage.setItem('look', v) } catch { } } };
  if (keep.get()) doc.style.colorScheme = keep.get();        // before the page is drawn, so nothing flashes
  const dark = () => (keep.get() || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  // A link from outside to a film, for example from GitHub: go to the light film page at once, where the film starts by itself.
  const at = location.href.slice(root.length).match(/^([a-z0-9-]+\/[a-z0-9-]+)\/(?:index\.html)?#film$/), way = performance.getEntriesByType('navigation')[0];
  if (at && location.href.startsWith(root) && (!way || way.type === 'navigate')) { try { sessionStorage.setItem('film ' + at[1], document.title.replace(/ \| Minje Kim$/, '')) } catch { } location.replace(root + 'watch/?f=' + at[1]); return }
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

  // ---------- films: a tap on a film starts it right here, before the heavy 3D page has loaded ----------
  let room, film, note; const phone = matchMedia('(pointer:coarse) and (max-width:950px)').matches;      // a phone gets a smaller file, so the film starts sooner
  function cover(v) {                                        // the picture and a word stay on top until the film really moves
    const box = el('div', 's-show'), top = el('div', 's-wait'), pic = el('img'); v.before(box); box.append(v); pic.alt = ''; top.append(pic, el('span', '', 'Loading the film…'));
    const off = () => top.remove();
    v.addEventListener('play', () => { if (!v.currentTime) { pic.src = v.poster; box.append(top) } });
    v.addEventListener('timeupdate', () => { if (v.currentTime > 0) off() }); ['pause', 'error', 'emptied'].forEach(e => v.addEventListener(e, off));
  }
  function openFilm(page, title, start, from) {
    if (room) room.remove();
    room = el('dialog', 's-film'); room.setAttribute('aria-label', 'Film: ' + title);
    const top = el('div', 'top'), close = el('button', '', 'Close'), full = el('a', '', 'Open the full page'); film = el('video'); note = el('p'); note.setAttribute('role', 'status');
    Object.assign(film, { controls: true, playsInline: true, preload: 'metadata', poster: page + 'film.jpg' });
    const words = el('track'); Object.assign(words, { kind: 'captions', src: page + 'film.vtt', srclang: 'en', label: 'English' }); film.append(words);
    let light = phone, begun = start; film.src = page + (light ? 'film-small.mp4' : 'film.mp4');
    film.onerror = () => {
      if (light) { light = false; film.src = page + 'film.mp4'; if (begun) film.play().catch(() => { }); return }
      note.textContent = 'The film did not load. Check the internet connection, then try again. '; const again = el('button', '', 'Try again'); again.type = 'button'; again.onclick = () => { note.textContent = ''; film.load(); film.play().catch(() => { }) }; note.append(again) };
    const here = page === location.origin + location.pathname.replace(/index\.html$/, '');
    full.href = page; if (here) { full.textContent = 'Go to the page'; full.onclick = e => { e.preventDefault(); room.close() } }
    close.type = 'button'; close.onclick = () => room.close();
    room.onclick = e => { const b = mine.getBoundingClientRect(); if (e.target === mine && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)) mine.close() };      // only outside the window, not on its edge
    const mine = room, v = film; room.onclose = () => { v.onerror = null; v.pause(); v.removeAttribute('src'); v.load(); mine.remove(); if (room === mine) room = null; if (here && location.hash === '#film') history.replaceState(null, '', location.pathname + location.search); if (from) from.focus({ preventScroll: true, focusVisible: false }) };
    const name = el('strong', '', title); name.tabIndex = -1; name.autofocus = true; top.append(name, close); room.append(top, film, note, full); cover(film); document.body.append(room); room.showModal();
    if (start) film.play().catch(() => { });                 // allowed, because the visitor has just tapped
  }
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href$="#film"]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const page = a.href.replace(/(index\.html)?#film$/, ''); if (a.getAttribute('href') === '#film' || !page.startsWith(root)) return;
    e.preventDefault(); openFilm(page, (a.querySelector('strong') || a).textContent.trim(), true, a);
  });
  // Safari does not hold the place when the fonts make the page shorter: go to the place in the address once more, if the visitor has not moved yet.
  if (location.hash.length > 1) {
    let moved = false; ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(e => addEventListener(e, () => { moved = true }, { once: true, passive: true }));
    addEventListener('load', () => document.fonts.ready.then(() => { const place = !moved && document.getElementById(location.hash.slice(1)); if (place) place.scrollIntoView({ block: 'start', behavior: 'instant' }) }));
  }

  addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.film video, .reel video').forEach(v => {
      cover(v); const s = v.querySelector('source'); if (!phone || !s) return;
      const big = s.src; v.src = big.replace(/\.mp4$/, '-small.mp4'); v.addEventListener('error', () => { const on = !v.paused; v.src = big; if (on) v.play().catch(() => { }) }, { once: true });
    });
    document.addEventListener('play', e => document.querySelectorAll('video').forEach(v => { if (v !== e.target) v.pause() }), true);      // one film at a time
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
