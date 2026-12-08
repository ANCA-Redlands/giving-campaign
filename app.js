(function () {
  'use strict';
  var C = window.CAMPAIGN;
  if (!C) { return; }

  var qs = new URLSearchParams(location.search);
  var isLive = C.status === 'live';

  /* ---------- helpers ---------- */
  function el(tag, props, kids) {
    var n = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      if (k === 'text') { n.textContent = props[k]; }
      else if (k === 'class') { n.className = props[k]; }
      else { n.setAttribute(k, props[k]); }
    });
    (kids || []).forEach(function (c) { if (c) { n.appendChild(c); } });
    return n;
  }
  function section(id, cls, headingText, lead) {
    var wrap = el('div', { class: 'wrap' });
    var s = el('section', { id: id, class: cls || '' }, [wrap]);
    if (headingText) { wrap.appendChild(el('h2', { text: headingText })); }
    if (lead) { wrap.appendChild(el('p', { class: 'lead', text: lead })); }
    return { node: s, wrap: wrap };
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function addDays(iso, n) {
    var p = iso.split('-');
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n));
    return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
  }
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function shortDate(iso) { var p = iso.split('-'); return MONTHS[+p[1] - 1] + ' ' + (+p[2]); }

  /* ---------- today, phase, source ---------- */
  var today;
  try {
    today = new Intl.DateTimeFormat('en-CA', { timeZone: C.timezone || 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  } catch (e) {
    var t = new Date(); today = t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate());
  }
  var dateOverride = qs.get('date');
  if (dateOverride && /^\d{4}-\d{2}-\d{2}$/.test(dateOverride)) { today = dateOverride; }

  var phase = null;
  (C.phases || []).some(function (p) { if (today >= p.from && today <= p.to) { phase = p; return true; } return false; });
  if (!phase) { phase = (C.phases || [])[0]; }

  var src = (qs.get('src') || qs.get('utm_source') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);

  function formKeyFor(key) { return key === 'phase' ? phase.form : key; }
  function giveUrl(key, content) {
    var f = (C.forms || {})[formKeyFor(key)];
    if (!f || !f.url) { return ''; }
    if (!src && !content) { return f.url; }
    try {
      var u = new URL(f.url);
      u.searchParams.set('utm_source', src || 'campaign-page');
      u.searchParams.set('utm_campaign', C.campaignId || 'campaign');
      if (content) { u.searchParams.set('utm_content', content); }
      return u.toString();
    } catch (e) { return f.url; }
  }

  function btnFromUrl(cls, label, url) {
    if (url) { return el('a', { class: 'btn ' + cls, href: url, rel: 'noopener', text: label }); }
    if (isLive) { return null; }
    return el('a', { class: 'btn ' + cls, 'aria-disabled': 'true', role: 'link', title: 'Link not set yet', text: label });
  }
  function giveButton(cls, label, key, content) { return btnFromUrl(cls, label, giveUrl(key, content)); }
  function contactUrl() {
    var e = (C.org || {}).contactEmail;
    return e ? 'mailto:' + e : '';
  }

  function tipHint() {
    var t = C.tip || {};
    if (!t.hint) { return null; }
    var p = el('p', { class: 'tip-hint' });
    p.appendChild(document.createTextNode(t.hint + ' '));
    if (t.link && t.note) { p.appendChild(el('a', { href: '#tip-note', text: t.link })); }
    return p;
  }
  function blockEl(b) {
    if (b.list) { var ul = el('ul'); b.list.forEach(function (t) { ul.appendChild(el('li', { text: t })); }); return ul; }
    return el('p', { text: b.p });
  }
  function signEl(lines) {
    var sg = el('p', { class: 'sign' });
    lines.forEach(function (line, i) { if (i) { sg.appendChild(document.createElement('br')); } sg.appendChild(document.createTextNode(line)); });
    return sg;
  }
  function daysBetween(a, b) {
    var pa = a.split('-'), pb = b.split('-');
    return Math.round((Date.UTC(+pb[0], +pb[1] - 1, +pb[2]) - Date.UTC(+pa[0], +pa[1] - 1, +pa[2])) / 86400000);
  }
  // Which day of the 12 Days to show, or 0 for none. A day tag in the link wins over the date.
  function pickDay(D) {
    if (!D || !D.enabled) { return 0; }
    var last = addDays(D.start, D.days - 1);
    var m = /^day-?(\d{1,2})/.exec((qs.get('utm_content') || qs.get('day') || '').toLowerCase());
    if (m) {
      var n = +m[1];
      if (n >= 1 && n <= D.days && today <= addDays(last, D.graceDays || 0)) { return n; }
    }
    if (today >= D.start && today <= last) { return daysBetween(D.start, today) + 1; }
    return 0;
  }

  /* ---------- build page ---------- */
  var app = document.getElementById('app');
  app.innerHTML = ''; // replace static crawler fallback
  var theme = C.theme || {};
  var org = C.org || {};
  var missing = [];

  // draft ribbon
  if (!isLive) {
    var rtxt = 'Draft for review. Wording and links are placeholders until approved.';
    if (dateOverride) { rtxt += ' Previewing as of ' + today + '.'; }
    var rib = el('div', { class: 'ribbon', role: 'note' }, [el('div', { class: 'wrap' }, [el('b', { text: 'Draft' }), document.createTextNode(rtxt)])]);
    app.appendChild(rib);
  }

  // sticky header with persistent Give CTA
  var nav = el('nav', { 'aria-label': 'Page sections' });
  var headerActions = el('div', { class: 'header-actions' }, [nav]);
  var headerGiveBtn = giveButton('primary header-cta', phase.button || 'Give today', 'phase');
  if (headerGiveBtn) { headerActions.appendChild(headerGiveBtn); }

  var header = el('header', { class: 'site-header' }, [el('div', { class: 'wrap' }, [
    el('a', { class: 'brand', href: org.home || '#', 'aria-label': (org.name || 'ANCA') + ' home page' }, [
      el('img', { src: 'assets/logo.png', alt: '', width: '48', height: '48' }),
      el('div', {}, [el('b', { text: org.name || 'ANCA Redlands' }), el('span', { text: org.tagline || '' })])
    ]),
    headerActions
  ])]);
  app.appendChild(header);

  var main = el('main', { id: 'main' });
  app.appendChild(main);
  var navItems = [];
  function addNav(id, label) { navItems.push([id, label]); }

  // 1. HERO (2-column split on desktop when impactTiers enabled)
  var heroBtns = el('div', { class: 'cta-row' });
  var b1 = giveButton('primary', phase.button, 'phase');
  var heroUrl = giveUrl('climateHero');
  var b2 = (phase.form !== 'climateHero' && (!heroUrl || heroUrl !== giveUrl('phase'))) ? giveButton('ghost', 'Become a Monthly Climate Hero', 'climateHero') : null;
  if (b1) { heroBtns.appendChild(b1); }
  if (b2) { heroBtns.appendChild(b2); }

  var heroLeft = el('div', { class: 'hero-copy' }, [
    el('span', { class: 'tag', text: phase.tag }),
    el('h1', { text: theme.headline || '' }),
    el('p', { class: 'sub', text: theme.subline || '' }),
    heroBtns,
    tipHint(),
    C.heroNote ? el('p', { class: 'hero-note', text: C.heroNote }) : null
  ]);

  var heroGridKids = [heroLeft];
  var hp = C.hero || {};
  if (hp.image) {
    var fig = el('figure', { class: 'hero-photo' }, [el('img', { src: hp.image, alt: hp.alt || '', loading: 'eager' })]);
    if (hp.credit) { fig.appendChild(el('figcaption', { text: hp.credit })); }
    heroGridKids.push(fig);
  }

  var heroInner = el('div', { class: heroGridKids.length > 1 ? 'wrap hero-grid' : 'wrap' }, heroGridKids);
  main.appendChild(el('section', { class: 'hero' }, [heroInner]));

  // 2. WHY WE ARE ASKING (Need)
  var need = C.need || {};
  var needParas = (need.paragraphs || []).filter(Boolean);
  var L = need.letter;
  var DL = need.daily;
  var dayN = pickDay(DL);
  var dayE = dayN && DL.entries ? DL.entries[dayN] : null;
  if (dayE && L && L.blocks && L.blocks.length) {
    // 12 Days of Resilience: this section follows the day of resilience. Linda's Giving Tuesday letter stays available behind a fold.
    var sd = section('need', 'alt', need.heading || 'Why we\u2019re asking');
    var copy = el('div', { class: 'daily-copy' }, [
      el('div', { class: 'daily-kicker', text: '12 Days of Resilience \u00b7 Day ' + dayN + ' of ' + DL.days + ' \u00b7 ' + dayE.date }),
      el('h3', { text: dayE.title }),
      dayE.block ? el('p', { class: 'daily-block', text: dayE.block }) : (dayE.sub ? el('p', { class: 'daily-block', text: dayE.sub }) : null)
    ]);
    var dprose = el('div', { class: 'prose' + (dayE.letter ? ' letter' : '') });
    (dayE.body || []).forEach(function (t) { dprose.appendChild(el('p', { text: t })); });
    if (dayE.signoff) { dprose.appendChild(signEl([dayE.signoff, 'Linda Hamilton', 'Executive Director, ANCA Redlands'])); }
    copy.appendChild(dprose);
    if (dayE.action) {
      copy.appendChild(el('div', { class: 'action-box' }, [el('b', { text: 'Try this' }), document.createTextNode(' ' + dayE.action)]));
    }
    var dbtn = giveButton('primary', dayE.cta || 'Give today', 'phase', 'page-day-' + pad(dayN));
    if (dbtn) { copy.appendChild(el('div', { class: 'letter-cta' }, [dbtn, tipHint()])); }
    var dkids = [copy];
    if (DL.imageBase) {
      dkids.push(el('figure', { class: 'daily-fig' }, [el('img', { src: DL.imageBase + pad(dayN) + '.png', alt: dayE.alt || '', width: '1200', height: '1200', loading: 'lazy' })]));
    }
    sd.wrap.appendChild(el('div', { class: 'daily' }, dkids));
    var fold = el('details', { class: 'letter-more daily-letter' });
    fold.appendChild(el('summary', { text: DL.foldLabel || 'Read the full letter' }));
    var fbox = el('div', { class: 'prose letter' });
    L.blocks.forEach(function (b) { fbox.appendChild(blockEl(b)); });
    if (L.signoff && L.signoff.length) { fbox.appendChild(signEl(L.signoff)); }
    fold.appendChild(fbox);
    sd.wrap.appendChild(fold);
    main.appendChild(sd.node); addNav('need', 'Why we ask');
  } else if (L && L.enabled && L.blocks && L.blocks.length) {
    // Giving Tuesday letter: opening shown, the rest folds behind "Read the full letter".
    var sl = section('need', 'alt', need.heading || 'Why we\u2019re asking');
    var lbox = el('div', { class: 'prose letter' });
    var cut = L.visibleBlocks || 3;
    L.blocks.slice(0, cut).forEach(function (b) { lbox.appendChild(blockEl(b)); });
    var rest = L.blocks.slice(cut);
    if (rest.length || (L.signoff && L.signoff.length)) {
      var det = el('details', { class: 'letter-more' });
      det.appendChild(el('summary', { text: L.moreLabel || 'Read the full letter' }));
      rest.forEach(function (b) { det.appendChild(blockEl(b)); });
      if (L.signoff && L.signoff.length) { det.appendChild(signEl(L.signoff)); }
      lbox.appendChild(det);
    }
    sl.wrap.appendChild(lbox);
    var lcta = giveButton('primary', L.button || 'Give today', 'phase');
    if (lcta) { sl.wrap.appendChild(el('div', { class: 'letter-cta' }, [lcta, tipHint()])); }
    main.appendChild(sl.node); addNav('need', 'Why we ask');
  } else if (needParas.length) {
    var sn = section('need', 'alt', need.heading || 'Why we\u2019re asking');
    var prose = el('div', { class: 'prose' });
    needParas.forEach(function (p) { prose.appendChild(el('p', { text: p })); });
    sn.wrap.appendChild(prose);
    main.appendChild(sn.node); addNav('need', 'Why we ask');
  } else if (!isLive) {
    var sn2 = section('need', 'alt', need.heading || 'Why we\u2019re asking');
    sn2.wrap.appendChild(el('div', { class: 'slot', text: 'Statement of need goes here, taken from Linda\'s approved letter. Add it to config.js under need.paragraphs.' }));
    main.appendChild(sn2.node); addNav('need', 'Why we ask');
    missing.push('Statement of need (from Linda\'s letter) is empty.');
  }

  // 3. WAYS TO GIVE
  var cards = [];
  (C.ways || []).forEach(function (w) {
    var isContact = w.form === 'contact';
    var url = isContact ? contactUrl() : giveUrl(w.form);
    if (w.hideIfSameAsMain && url && url === giveUrl('phase')) { return; }
    if (!url && isLive) { return; }
    if (!url) { missing.push(isContact ? 'Contact email for "' + w.title + '" is empty (suggested: info@ancainlandempire.org).' : 'Form link missing for "' + w.title + '" (' + formKeyFor(w.form) + ').'); }
    var label = w.form === 'phase' ? phase.button : w.button;
    var h3 = el('h3'); h3.appendChild(document.createTextNode(w.title));
    if (!isLive && w.confirm) { h3.appendChild(el('span', { class: 'flag', text: 'to confirm' })); missing.push('Confirm: ' + w.title + '.' + (typeof w.confirm === 'string' ? ' ' + w.confirm : '')); }
    var body = w.text;
    if (isContact && org.mailingAddress) { body += ' To give by check, mail it to: ' + org.mailingAddress + '.'; }
    var btn = btnFromUrl('dark', label, url);
    var listEl = null;
    if (w.list && w.list.length) {
      listEl = el('ul', { class: 'gift-list' });
      w.list.forEach(function (it) { listEl.appendChild(el('li', {}, [el('b', { text: it.amount }), document.createTextNode(' ' + it.text)])); });
    }
    cards.push(el('article', { class: 'card' }, [
      el('div', { class: 'kicker', text: w.kicker }), h3, el('p', { text: body }), listEl, btn
    ]));
  });
  if (cards.length) {
    var sw = section('give', '', 'Ways to give', C.waysIntro || 'Choose one-time support, steady monthly backing, or a leadership gift.');
    var gridCls = cards.length === 2 ? 'grid2' : 'grid3';
    var g = el('div', { class: gridCls }); cards.forEach(function (c) { g.appendChild(c); });
    sw.wrap.appendChild(g);
    sw.wrap.appendChild(tipHint());
    main.appendChild(sw.node); addNav('give', 'Ways to give');
  }

  // 4. WHAT ANCA DOES (Programs — moved above Challenges so donors see impact before seasonal calendar)
  var pr = C.programs || {};
  var items = (pr.items || []).filter(function (x) { return x && x.title; });
  if (pr.enabled && items.length) {
    var sp = section('programs', 'alt', pr.heading || 'What ANCA does', pr.intro || 'Neighbor-led programs building a cleaner, safer, more connected Redlands.');
    var pg = el('div', { class: 'grid2' });
    items.forEach(function (it) {
      var h = el('h3'); h.appendChild(document.createTextNode(it.title));
      if (!isLive && it.confirm) { h.appendChild(el('span', { class: 'flag', text: 'to confirm' })); missing.push('Confirm: ' + it.title + '. ' + it.confirm); }
      pg.appendChild(el('article', { class: 'card' }, [h, el('p', { text: it.text || '' }), it.url ? el('a', { class: 'more', href: it.url, rel: 'noopener', text: 'Learn more →' }) : null]));
    });
    if (pr.moreLink && pr.moreLink.url) { pg.appendChild(el('div', { class: 'more-tile' }, [el('a', { class: 'more', href: pr.moreLink.url, rel: 'noopener', text: pr.moreLink.label || 'Learn more' })])); }
    sp.wrap.appendChild(pg);
    main.appendChild(sp.node); addNav('programs', 'What we do');
    if (!isLive && !(C.approved || {}).programs) { missing.push('"What ANCA does" descriptions are drawn from the Hub Programs page. Confirm they are current.'); }
  }

  // 5. CHALLENGES (Goal bar, 12 Days, Match)
  var td = C.twelveDays || {};
  var goal = C.goal || {};
  var match = C.match || {};
  if (td.enabled || goal.enabled || match.enabled) {
    var sc = section('challenges', '', (td.enabled && !goal.enabled && !match.enabled) ? 'The 12 Days of Resilience' : 'Challenges');
    if (goal.enabled && goal.target > 0) {
      var pct = Math.max(0, Math.min(100, Math.round((goal.raised / goal.target) * 100)));
      var money = function (n) { return '$' + Number(n).toLocaleString('en-US'); };
      var bar = el('div', { class: 'bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(pct), 'aria-label': 'Progress toward goal' }, [el('i', { style: 'width:' + pct + '%' })]);
      var prog = el('div', { class: 'progress' }, [
        el('div', { class: 'row' }, [el('span', { text: goal.name || 'Current goal' }), el('span', { text: money(goal.raised) + ' of ' + money(goal.target) + ' (' + pct + '%)' })]),
        bar,
        goal.updated ? el('small', { text: 'Updated ' + goal.updated }) : null
      ]);
      sc.wrap.appendChild(prog);
    }
    if (td.enabled) {
      var end = addDays(td.start, td.days - 1);
      sc.wrap.appendChild(el('p', { class: 'lead', text: shortDate(td.start) + ' to ' + shortDate(end).replace(/^\w+ /, '') + '. ' + (td.intro || '') }));
      if (!isLive) {
        var pv = el('p', { class: 'preview' });
        pv.appendChild(document.createTextNode('Preview a day: '));
        for (var k = 1; k <= td.days; k++) {
          var pu = new URLSearchParams(location.search); pu.set('date', addDays(td.start, k - 1));
          pv.appendChild(el('a', { href: '?' + pu.toString() + '#challenges', text: 'Day ' + k }));
        }
        sc.wrap.appendChild(pv);
      }
      var list = el('ol', { class: 'days' });
      for (var i = 1; i <= td.days; i++) {
        var iso = addDays(td.start, i - 1);
        var entry = (td.entries && td.entries[i]) || {};
        var title = entry.title || (td.titles && td.titles[i]) || (td.blockPrefix + ' ' + (i - 1));
        var isGift = (td.givingPromptDays || []).indexOf(i) !== -1;
        var opened = iso <= today;
        var cls = 'day' + (isGift ? ' gift' : '') + (iso < today ? ' past' : '') + (iso === today ? ' today' : '') + (opened ? '' : ' closed');
        var kids = [
          el('div', { class: 'day-head' }, [el('b', { text: 'Day ' + i }), el('span', { text: shortDate(iso) })])
        ];
        if (opened) {
          kids.push(el('em', { text: title }));
          if (entry.text) { kids.push(el('p', { text: entry.text })); }
          if (entry.action) { kids.push(el('p', { class: 'try', text: 'Try this: ' + entry.action })); }
          if (!entry.text && !isLive) { kids.push(el('p', { class: 'todo', text: 'Content to come' })); }
          if (isGift && !isLive) { kids.push(el('span', { class: 'prompt', text: 'Giving prompt' })); }
          if (isGift && iso === today) { var gb = giveButton('dark small', td.promptButton || 'Give today', 'phase', 'day-' + i); if (gb) { kids.push(gb); } }
        } else {
          kids.push(el('em', { text: 'Opens ' + shortDate(iso) }));
        }
        var li = el('li', { class: cls }, kids);
        if (iso === today) { li.setAttribute('aria-current', 'date'); }
        list.appendChild(li);
      }
      sc.wrap.appendChild(list);
    }
    if (match.enabled) {
      var rows = [['Matched', match.matched], ['Cap', match.cap], ['Window', match.window], ['How gifts count', match.howCounted], ['Announcement', match.announcement]];
      var dl = el('dl');
      rows.forEach(function (r) { if (r[1]) { dl.appendChild(el('dt', { text: r[0] })); dl.appendChild(el('dd', { text: r[1] })); } });
      sc.wrap.appendChild(el('div', { class: 'match' }, [el('h3', { text: 'Match' }), dl]));
    }
    main.appendChild(sc.node); addNav('challenges', '12 Days');
  }

  // 6. SUPPORTERS (names only)
  var sup = C.supporters || {};
  var names = (sup.names || []).filter(Boolean);
  if (names.length) {
    var ssn = section('supporters', 'alt', sup.heading || 'Our supporters', sup.intro || '');
    var nl = el('ul', { class: 'names' });
    names.forEach(function (n) { nl.appendChild(el('li', { text: n })); });
    ssn.wrap.appendChild(nl);
    if (sup.note) { ssn.wrap.appendChild(el('p', { class: 'lead', text: sup.note })); }
    main.appendChild(ssn.node); addNav('supporters', 'Supporters');
  }

  // 7. OTHER WAYS TO HELP
  var helpBtns = [];
  (C.help || []).forEach(function (h) {
    if (h.url === 'share') {
      var sb = el('button', { type: 'button', class: 'btn outline', text: h.label });
      sb.addEventListener('click', function () {
        var shareUrl = location.origin + location.pathname;
        if (navigator.share) { navigator.share({ title: document.title, url: shareUrl }).catch(function () {}); return; }
        if (navigator.clipboard) {
          navigator.clipboard.writeText(shareUrl).then(function () { sb.textContent = 'Link copied!'; setTimeout(function () { sb.textContent = h.label; }, 2200); });
        }
      });
      helpBtns.push(sb);
    } else if (h.url) {
      helpBtns.push(el('a', { class: 'btn outline', href: h.url, rel: 'noopener', text: h.label }));
    } else if (!isLive) {
      helpBtns.push(el('a', { class: 'btn outline', 'aria-disabled': 'true', role: 'link', title: 'Link not set yet', text: h.label }));
      missing.push('Link missing for "' + h.label + '" button (Other ways to help).');
    }
  });
  if (helpBtns.length) {
    var sh = section('help', 'alt', 'Other ways to help', 'Not ready to give? Showing up and spreading the word count too.');
    var hb = el('div', { class: 'help' }); helpBtns.forEach(function (b) { hb.appendChild(b); });
    sh.wrap.appendChild(hb);
    main.appendChild(sh.node); addNav('help', 'Other ways to help');
  }

  // FOOTER
  var f = C.footer || {};
  var col1 = el('div', {}, [el('strong', { text: org.name || '' }), el('br'), document.createTextNode(org.tagline || '')]);
  if (org.mailingAddress) { col1.appendChild(el('br')); col1.appendChild(document.createTextNode(org.mailingAddress)); }
  if (org.contactEmail) { col1.appendChild(el('br')); col1.appendChild(el('a', { href: 'mailto:' + org.contactEmail, text: org.contactEmail })); }
  var col2 = el('div', {}, [document.createTextNode(f.taxLine || '')]);
  var col3 = el('div', {}, [document.createTextNode(f.note || '')]);
  var soc = org.social || {};
  var socKids = [];
  [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['linkedin', 'LinkedIn']].forEach(function (p) {
    if (soc[p[0]]) { socKids.push(el('a', { href: soc[p[0]], rel: 'noopener', text: p[1] })); }
  });
  if (socKids.length) { var sd = el('div', { class: 'social' }); socKids.forEach(function (k) { sd.appendChild(k); }); if (f.note) { col3.appendChild(el('br')); } col3.appendChild(sd); }
  col3.appendChild(el('br')); col3.appendChild(el('a', { href: '#main', text: 'Back to top ↑' }));
  var tp = C.tip || {};
  var tipBlock = tp.note ? el('div', { class: 'tipnote', id: 'tip-note' }, [el('b', { text: (tp.title || '') + ' ' }), document.createTextNode(tp.note)]) : null;
  app.appendChild(el('footer', {}, [el('div', { class: 'wrap' }, [el('div', { class: 'cols' }, [col1, col2, col3]), tipBlock])]));

  // nav links
  navItems.forEach(function (n) { nav.appendChild(el('a', { href: '#' + n[0], text: n[1] })); });
  nav.appendChild(el('a', { href: org.home || '#', text: 'ancaredlands.org' }));

  /* ---------- draft-only checklist ---------- */
  if (!isLive) {
    var a = C.approved || {};
    if (!a.theme) { missing.push('Theme is a placeholder. Milan to approve the final wording.'); }
    if (!a.need) { missing.push('Statement of need not yet approved.'); }
    if (!org.contactEmail && (C.ways || []).some(function (w) { return w.form === 'contact'; })) { missing.push('Contact email is empty (hidden until set). We could create an email like donate@ancainlandempire.org or giving@ancainlandempire.org and link it to someone\'s email.'); }
    if (!(C.analytics && C.analytics.goatcounter)) { missing.push('Visit counting is off (optional).'); }
    if (/github\.io$/.test(location.hostname)) { missing.push('Still on the GitHub address. Do not put this link in public emails or posts until it is on the ANCA domain.'); }
    missing.push('Before going live: set status to "live" in config.js and remove the noindex line in index.html.');
    var ul = el('ul'); missing.forEach(function (m) { ul.appendChild(el('li', { text: m })); });
    app.appendChild(el('section', { class: 'checklist', 'aria-label': 'Setup checklist' }, [el('div', { class: 'wrap' }, [
      el('h2', { text: 'Setup checklist (shows only while in draft)' }),
      el('p', { text: 'Preview other dates with ?date=2026-12-01 and source tags with ?src=facebook on the address.' }),
      ul
    ])]));
  }

  /* ---------- optional analytics ---------- */
  if (C.analytics && C.analytics.goatcounter && isLive) {
    var s = document.createElement('script');
    s.async = true;
    s.src = '//gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', 'https://' + C.analytics.goatcounter + '.goatcounter.com/count');
    document.body.appendChild(s);
  }

  document.title = (org.name || 'ANCA Redlands') + ': ' + (theme.headline || 'Support our work');
})();
