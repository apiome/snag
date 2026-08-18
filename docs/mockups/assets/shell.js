/* SNAG — icon set, app shell, theme, command palette. Plain script (file:// safe). */
(function () {
  var P = {
    home:'M3 10.5 12 3l9 7.5M5 9.5V20h5v-5h4v5h5V9.5',
    inbox:'M3 12h5l2 3h4l2-3h5M4.5 5.5 3 12v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6l-1.5-6.5A2 2 0 0 0 17.6 4H6.4a2 2 0 0 0-1.9 1.5Z',
    search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3',
    bug:'M8 6a4 4 0 0 1 8 0M6 10h12v4a6 6 0 0 1-12 0v-4ZM3 12h3M18 12h3M4.5 6.5 7 8M19.5 6.5 17 8M4.5 18.5 7 17M19.5 18.5 17 17',
    file:'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5ZM14 3v5h5M9 13h6M9 17h4',
    plus:'M12 5v14M5 12h14',
    'plus-square':'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6ZM12 8.5v7M8.5 12h7',
    filter:'M3 5h18l-7 8v6l-4 2v-8L3 5Z',
    columns:'M4 4h4v16H4zM10 4h4v16h-4zM16 4h4v11h-4z',
    cycle:'M20 12a8 8 0 1 1-2.6-5.9M20 4v4h-4',
    map:'M3 7 9 4l6 3 6-3v13l-6 3-6-3-6 3V7ZM9 4v13M15 7v13',
    rocket:'M12 2.4c3.3 2.7 5 6.4 5 10.6l-1.9 4.3H8.9L7 13C7 8.8 8.7 5.1 12 2.4ZM12 11.2a1.9 1.9 0 1 0 0-3.8 1.9 1.9 0 0 0 0 3.8ZM8.8 17.6 5.2 20.6l.9-4.4M15.2 17.6l3.6 3-.9-4.4',
    chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',
    folder:'M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z',
    sliders:'M4 8h10M18 8h2M4 16h4M12 16h8M16 5.5v5M8 13.5v5',
    plug:'M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-6 6 6 6 0 0 1-6-6V8ZM12 17v5',
    zap:'M13 2 4 14h7l-1 8 9-12h-7l1-8Z',
    code:'m9 17-5-5 5-5M15 7l5 5-5 5',
    monitor:'M3 5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5ZM8 20h8M12 16v4',
    users:'M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 20v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
    building:'M4 21V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15M14 10h4a2 2 0 0 1 2 2v9M2 21h20M7.5 8h3M7.5 12h3M7.5 16h3M17 14h.01M17 18h.01',
    user:'M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
    'user-plus':'M15 20v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM19 7v6M22 10h-6',
    lock:'M6 11a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-7ZM8.5 9V7a3.5 3.5 0 0 1 7 0v2M12 14v2',
    key:'M14.5 3a6.5 6.5 0 0 0-6.2 8.5L2 17.8V22h4.2l1.3-1.3v-2h2v-2h2l1.3-1.3A6.5 6.5 0 1 0 14.5 3ZM16.5 8h.01',
    palette:'M12 21a9 9 0 1 1 9-9c0 2-1.6 2.5-3 2.5h-1.5a2 2 0 0 0-1.4 3.4c.5.6.2 1.6-.6 2-.8.1-1.7.1-2.5.1ZM7.5 11h.01M10 7.5h.01M15 7.5h.01M17.5 11h.01',
    smartphone:'M7 3a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V3ZM11 18.5h2',
    grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    bell:'M18 9a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7ZM10.5 20a2 2 0 0 0 3 0',
    sun:'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 1.5v2.5M12 20v2.5M4.2 4.2l1.8 1.8M18 18l1.8 1.8M1.5 12H4M20 12h2.5M4.2 19.8 6 18M18 6l1.8-1.8',
    moon:'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z',
    chevron:'m6 9 6 6 6-6',
    'chevron-right':'m9 6 6 6-6 6',
    check:'M20 6 9 17l-5-5',
    x:'M18 6 6 18M6 6l12 12',
    dots:'M5 12h.01M12 12h.01M19 12h.01',
    arrow:'M7 17 17 7M9 7h8v8',
    branch:'M6 3v12M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 6a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 12a9 9 0 0 1-9 9',
    comment:'M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5a8.4 8.4 0 0 1 3.7-11.4 8.4 8.4 0 0 1 12.4 6.9Z',
    clip:'M21 11.5 12.5 20a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.9-7.8',
    link:'M10 13a5 5 0 0 0 7.5.5l3-3A5 5 0 0 0 13.4 3.4l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3A5 5 0 0 0 10.6 20.6l1.7-1.7',
    tag:'M20.6 13.4 12 22l-9-9V4h9l8.6 8.6a1.4 1.4 0 0 1 0 2ZM7.5 7.5h.01',
    clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2',
    alert:'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0ZM12 9v4M12 17h.01',
    eye:'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
    star:'m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.3-6.2 3.3L7 14.2l-5-4.9 6.9-1L12 2Z',
    download:'M12 3v12M7 11l5 5 5-5M4 20h16',
    external:'M15 3h6v6M10 14 21 3M18 13v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h7',
    mail:'M3 6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6ZM3.4 6.5 12 13l8.6-6.5',
    shield:'M12 22s8-3.6 8-10V5.5L12 2 4 5.5V12c0 6.4 8 10 8 10ZM9 12l2 2 4-4',
    book:'M12 6.5C10.5 5 8.2 4.2 5 4.2a1 1 0 0 0-1 1v12.2a1 1 0 0 0 1 1c3.2 0 5.5.8 7 2.3 1.5-1.5 3.8-2.3 7-2.3a1 1 0 0 0 1-1V5.2a1 1 0 0 0-1-1c-3.2 0-5.5.8-7 2.3ZM12 6.5V21',
    activity:'M22 12h-4l-3 9L9 3l-3 9H2',
    layers:'m12 2 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 17l9 5 9-5',
    db:'M12 8c5 0 9-1.3 9-3s-4-3-9-3-9 1.3-9 3 4 3 9 3ZM3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3',
    terminal:'m4 17 6-5-6-5M12 19h8',
    play:'m6 3 15 9-15 9V3Z',
    trash:'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
    edit:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4 11.5-11.5Z',
    copy:'M8 8a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2V8ZM4 15a2 2 0 0 1-1-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 1',
    refresh:'M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6',
    github:'M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21',
    slack:'M9 3a2 2 0 1 1 0 4H7a2 2 0 1 1 0-4h2ZM3 15a2 2 0 1 1 4 0v2a2 2 0 1 1-4 0v-2ZM15 21a2 2 0 1 1 0-4h2a2 2 0 1 1 0 4h-2ZM21 9a2 2 0 1 1-4 0V7a2 2 0 1 1 4 0v2ZM9 9h6v6H9V9Z',
    flag:'M4 21V4h10l-1 3h7l-2 5 2 5h-9l-1-3H4',
    target:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
    camera:'M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8ZM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
    sparkle:'M12 3v5M12 16v5M3 12h5M16 12h5M6.3 6.3 9 9M15 15l2.7 2.7M17.7 6.3 15 9M9 15l-2.7 2.7',
    merge:'M7 21V9M7 9a4 4 0 0 0 4 4h3M7 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM17 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
    globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z',
    menu:'M3 6h18M3 12h18M3 18h18',
    logout:'M15 17l5-5-5-5M20 12H9M12 20H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7',
    archive:'M3 5h18v4H3zM5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4'
  };

  window.icon = function (name, cls, size) {
    var d = P[name] || P.dots;
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' +
      (size ? ' width="' + size + '" height="' + size + '"' : '') + '><path d="' + d + '"/></svg>';
  };

  /* ---- theme ---- */
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var urlTheme = /[?&]theme=(light|dark)/.exec(location.search);
  var theme = (urlTheme && urlTheme[1]) || store('snag-theme') || 'dark';
  function applyTheme(t) {
    theme = t;
    document.documentElement.setAttribute('data-theme', t);
    store('snag-theme', t);
    document.querySelectorAll('[data-logo]').forEach(function (el) {
      var kind = el.getAttribute('data-logo') || 'lockup';
      var base = kind === 'word' ? 'wordmark' : 'logo';
      el.src = 'assets/' + base + '-' + (t === 'light' ? 'light' : 'dark') + '.svg';
    });
    document.querySelectorAll('[data-theme-icon]').forEach(function (el) {
      el.innerHTML = window.icon(t === 'light' ? 'moon' : 'sun');
    });
  }
  window.snagToggleTheme = function () { applyTheme(theme === 'light' ? 'dark' : 'light'); };
  document.documentElement.setAttribute('data-theme', theme);

  /* ---- shell markup ---- */
  function topbar(o) {
    return '' +
      '<header class="topbar">' +
        '<button class="btn btn--ghost btn--icon btn--sm hide-lg" id="snag-menu" aria-label="Menu" style="margin-right:-4px">' + icon('menu') + '</button>' +
        '<a class="topbar__brand" href="index.html">' +
          '<img src="assets/mark.svg" alt="" width="30" height="30">' +
          '<span class="brand-word">SN<span class="a">A</span>G</span>' +
        '</a>' +
        '<button class="filter-chip" style="height:30px;gap:7px">' + icon('layers') +
          '<span class="t-bold">' + (o.project || 'Atlas Platform') + '</span>' + icon('chevron') + '</button>' +
        '<button class="filter-chip" style="height:30px;flex:1;max-width:420px;justify-content:flex-start;color:var(--ink-4)" onclick="snagPalette(true)">' +
          icon('search') + '<span>Search issues, projects, people…</span>' +
          '<kbd style="margin-left:auto">⌘K</kbd></button>' +
        '<div class="topbar__spacer"></div>' +
        '<div class="topbar__actions">' +
          '<button class="btn btn--sm btn--primary" onclick="location.href=\'issue-new.html\'">' + icon('plus') + 'Report bug</button>' +
          '<button class="btn btn--ghost btn--icon" aria-label="Theme" onclick="snagToggleTheme()"><span data-theme-icon></span></button>' +
          '<a class="btn btn--ghost btn--icon" href="inbox.html" aria-label="Inbox" style="position:relative">' + icon('bell') +
            '<span class="badge-dot" style="position:absolute;top:7px;right:7px"></span></a>' +
          '<a href="profile-settings.html" class="avatar v4" title="Rae Okonjo">RO</a>' +
        '</div>' +
      '</header>';
  }

  function sidebar(active) {
    var h = '<aside class="sidebar" id="snag-sidebar">';
    window.SNAG_NAV.forEach(function (g) {
      h += '<div class="nav-group"><div class="nav-group__label">' + g.group + '</div>';
      g.items.forEach(function (it) {
        h += '<a class="nav-item' + (it.id === active ? ' is-active' : '') + '" href="' + it.href + '">' +
          icon(it.icon) + '<span>' + it.label + '</span>' +
          (it.count ? '<span class="count">' + it.count + '</span>' : '') + '</a>';
      });
      h += '</div>';
    });
    h += '<div class="nav-group" style="margin-top:6px;border-top:1px solid var(--border-soft);padding-top:12px">' +
      '<a class="nav-item" href="index.html">' + icon('grid') + '<span>Mockup index</span></a>' +
      '<a class="nav-item" href="design-system.html">' + icon('palette') + '<span>Design system</span></a>' +
      '<a class="nav-item" href="gap-analysis.html">' + icon('target') + '<span>Gap analysis</span></a>' +
      '<a class="nav-item" href="login.html">' + icon('logout') + '<span>Sign out</span></a>' +
      '</div></aside>';
    return h;
  }

  function palette() {
    var items = '';
    var quick = [
      ['plus', 'Report a new bug', 'issue-new.html', 'C'],
      ['filter', 'Open triage queue', 'triage.html', 'T'],
      ['bug', 'My assigned issues', 'issues.html', 'A'],
      ['branch', 'Link a pull request', 'issue-detail.html', ''],
      ['zap', 'Create automation rule', 'automations.html', ''],
    ];
    items += '<div class="palette__section">Quick actions</div>';
    quick.forEach(function (q, i) {
      items += '<a class="palette__item' + (i === 0 ? ' on' : '') + '" href="' + q[2] + '">' + icon(q[0]) +
        '<span>' + q[1] + '</span>' + (q[3] ? '<kbd class="k">' + q[3] + '</kbd>' : '') + '</a>';
    });
    items += '<div class="palette__section">Go to</div>';
    window.SNAG_NAV.forEach(function (g) {
      g.items.forEach(function (it) {
        items += '<a class="palette__item" href="' + it.href + '">' + icon(it.icon) +
          '<span>' + it.label + '</span><span class="t-xs t-dim2 k">' + g.group + '</span></a>';
      });
    });
    return '<div class="overlay" id="snag-palette" onclick="if(event.target===this)snagPalette(false)">' +
      '<div class="palette"><div class="palette__input">' + icon('search') +
      '<input placeholder="Type a command or search…" id="snag-palette-input">' +
      '<kbd>ESC</kbd></div><div class="palette__list">' + items + '</div>' +
      '<div class="card__foot" style="justify-content:space-between"><span><kbd>↑</kbd> <kbd>↓</kbd> navigate · <kbd>↵</kbd> select</span>' +
      '<span>' + icon('sparkle', '', 12) + ' Ask Snag AI</span></div></div></div>';
  }

  window.snagPalette = function (open) {
    var el = document.getElementById('snag-palette');
    if (!el) return;
    el.classList.toggle('open', open);
    if (open) { var i = document.getElementById('snag-palette-input'); if (i) i.focus(); }
  };

  document.addEventListener('DOMContentLoaded', function () {
    var body = document.body;
    if (body.dataset.shell === 'app') {
      var active = body.dataset.page || '';
      var main = body.innerHTML;
      body.innerHTML = topbar({ project: body.dataset.project }) +
        '<div class="app">' + sidebar(active) + main + '</div>' + palette();
    }
    document.querySelectorAll('[data-i]').forEach(function (el) { el.innerHTML = window.icon(el.getAttribute('data-i')); });
    applyTheme(theme);
    var mb = document.getElementById('snag-menu');
    if (mb) mb.onclick = function () { document.getElementById('snag-sidebar').classList.toggle('open'); };
    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); snagPalette(true); }
      if (e.key === 'Escape') snagPalette(false);
    });
    /* demo interactivity: switches, tabs, segmented controls, filter chips */
    document.addEventListener('click', function (e) {
      var s = e.target.closest('.switch'); if (s) s.classList.toggle('on');
      var seg = e.target.closest('.segmented button');
      if (seg) { seg.parentNode.querySelectorAll('button').forEach(function (b) { b.classList.remove('on'); }); seg.classList.add('on'); }
      var tab = e.target.closest('.tabs .tab');
      if (tab && tab.tagName !== 'A') { tab.parentNode.querySelectorAll('.tab').forEach(function (b) { b.classList.remove('on'); }); tab.classList.add('on'); }
      var fc = e.target.closest('.filter-chip[data-toggle]'); if (fc) fc.classList.toggle('on');
    });
  });
})();
