/* Shared pieces for every screen added on 2026-11-27: one dialog, one side panel, one menu, and a way to give an existing button its real screen.
   Calm by design: white surface, one title, one short description, one primary action at most. Nothing is saved or sent anywhere. */
(function () {
  const stack = [];
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const close = () => { const top = stack.pop(); if (!top) return; top.el.classList.remove('dz-in'); setTimeout(() => top.el.remove(), 160); if (top.onClose) top.onClose(); if (top.focus && top.focus.focus) top.focus.focus(); document.body.classList.toggle('dz-lock', stack.length > 0); };
  /* D.open({ title, desc, body, actions, size:'sm'|'md'|'lg'|'xl', side:false, onOpen(el) })  actions: HTML string (use D.btn) */
  window.D = {
    open(o) {
      const el = document.createElement('div');
      el.className = 'dz-backdrop' + (o.side ? ' dz-side-wrap' : '');
      el.innerHTML = '<div class="dz ' + (o.side ? 'dz-side' : 'dz-' + (o.size || 'md')) + '" role="dialog" aria-modal="true" aria-label="' + esc(o.title || 'Dialog') + '">' +
        '<header class="dz-head"><div>' + (o.eyebrow ? '<span class="dz-eyebrow">' + o.eyebrow + '</span>' : '') + '<h2>' + (o.title || '') + '</h2>' + (o.desc ? '<p>' + o.desc + '</p>' : '') + '</div>' +
        '<button type="button" class="dz-x" data-dz-close aria-label="Close">&times;</button></header>' +
        '<div class="dz-body">' + (o.body || '') + '</div>' + (o.actions ? '<footer class="dz-foot">' + o.actions + '</footer>' : '') + '</div>';
      document.body.appendChild(el); stack.push({ el, onClose: o.onClose, focus: document.activeElement });
      document.body.classList.add('dz-lock');
      requestAnimationFrame(() => el.classList.add('dz-in'));
      const first = el.querySelector('.dz-body input,.dz-body textarea,.dz-body select,.dz-foot button,.dz-x'); first && first.focus({ preventScroll: true });
      o.onOpen && o.onOpen(el.querySelector('.dz'));
      return el.querySelector('.dz');
    },
    close,
    closeAll() { while (stack.length) close(); },
    /* buttons: D.btn('Save', 'primary', 'data-x="1"')  kind: 'primary' | '' | 'quiet' | 'danger' */
    btn(label, kind = '', attrs = '') { return '<button type="button" class="dz-btn ' + kind + '" ' + attrs + '>' + label + '</button>'; },
    closeBtn(label = 'Cancel') { return '<button type="button" class="dz-btn quiet" data-dz-close>' + label + '</button>'; },
    /* A short confirmation after a staged action, inside the open dialog or as a toast */
    toast(text) { const t = document.createElement('div'); t.className = 'dz-toast'; t.setAttribute('role', 'status'); t.textContent = text; document.body.appendChild(t); requestAnimationFrame(() => t.classList.add('dz-in')); setTimeout(() => { t.classList.remove('dz-in'); setTimeout(() => t.remove(), 200); }, 2600); },
    /* A small dropdown menu anchored to a button. items: [[label, onClick, kind]] or ['-'] for a divider, or [label, href] */
    menu(anchor, items, opts = {}) {
      document.querySelectorAll('.dz-menu').forEach(m => m.remove());
      const m = document.createElement('div'); m.className = 'dz-menu'; m.setAttribute('role', 'menu');
      m.innerHTML = (opts.header || '') + items.map((it, i) => it === '-' || it[0] === '-' ? '<hr>' : typeof it[1] === 'string' ? '<a role="menuitem" href="' + it[1] + '"' + (it[2] === 'new' ? ' target="_blank" rel="noopener"' : '') + '>' + it[0] + '</a>' : '<button type="button" role="menuitem" class="' + (it[2] || '') + '" data-dz-mi="' + i + '">' + it[0] + '</button>').join('');
      document.body.appendChild(m);
      const r = anchor.getBoundingClientRect(), w = Math.max(220, opts.width || 0); m.style.minWidth = w + 'px';
      let left = opts.align === 'left' ? r.left : r.right - m.offsetWidth; left = Math.max(8, Math.min(left, innerWidth - m.offsetWidth - 8));
      let top = r.bottom + 6; if (top + m.offsetHeight > innerHeight - 8) top = Math.max(8, r.top - m.offsetHeight - 6);
      m.style.left = left + 'px'; m.style.top = top + 'px';
      m.addEventListener('click', e => { const b = e.target.closest('[data-dz-mi]'); if (b) { const it = items[+b.dataset.dzMi]; m.remove(); it[1] && it[1](); } else if (e.target.closest('a')) m.remove(); });
      setTimeout(() => { const off = e => { if (!m.contains(e.target) && e.target !== anchor) { m.remove(); document.removeEventListener('click', off, true); } }; document.addEventListener('click', off, true); });
      return m;
    },
    esc
  };
  document.addEventListener('click', e => { if (e.target.closest('[data-dz-close]')) { e.preventDefault(); close(); return; } const bd = e.target.classList && e.target.classList.contains('dz-backdrop') ? e.target : null; if (bd && stack.length && stack[stack.length - 1].el === bd) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (document.querySelector('.dz-menu')) document.querySelectorAll('.dz-menu').forEach(m => m.remove()); else if (stack.length) close(); } });
  addEventListener('hashchange', () => { document.querySelectorAll('.dz-menu').forEach(m => m.remove()); window.D.closeAll(); });

  /* Real screens for buttons that today open the generic preview. K_ACTIONS['Exact button label'] = (button, event) => { ... }.
     Checked before the generic preview in kit.js. Labels are the button text or its data-k-action value. */
  window.K_ACTIONS = window.K_ACTIONS || {};
  /* Load a feature stylesheet after every other layer's styles (on window load), so it is not overridden. */
  window.loadCss = href => { if([...document.querySelectorAll('link[rel="stylesheet"]')].some(l=>new URL(l.href).pathname.endsWith('/'+href)))return;const l=document.createElement('link');l.rel='stylesheet';l.href=href;l.dataset.css=href;document.head.append(l); };
  window.loadCss('dialogs.css');
})();
