/* Page behavior: offers, projects, filters, detail pages, lightbox and forms. */
(function () {
  'use strict';
  var config = window.SITE_CONFIG || {};
  var projects = window.PROJECTS || [];
  var offers = window.OFFERS || { packages: [], hire: [], additional: [], process: [], inquiryServices: [] };

  /* ---------- helpers ---------- */
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') { n.textContent = attrs[k]; } else if (attrs[k] !== null && attrs[k] !== undefined) { n.setAttribute(k, attrs[k]); }
    });
    (children || []).forEach(function (c) { if (c) { n.appendChild(c); } });
    return n;
  }
  function ul(items, cls) { return el('ul', { 'class': cls || 'plain' }, items.map(function (t) { return el('li', { text: t }); })); }
  function byId(id) { return projects.filter(function (p) { return p.id === id; })[0]; }
  function href(p) { return 'project.html?id=' + encodeURIComponent(p.id); }
  function join(a) { return (a && a.length) ? a.join(', ') : ''; }
  function thumb(p) { return p.gallery && p.gallery[0]; }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  /* Only https links from the data files are rendered as external links. */
  function safeUrl(u) { return typeof u === 'string' && /^https:\/\/[^\s]+$/.test(u) ? u : null; }
  function external(a) { a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }
  function stackLine(p) {
    var m = p.matrix || {}; var all = [].concat(m.frontend || [], m.backend || [], m.database || []);
    var seen = {}; return all.filter(function (x) { if (seen[x]) { return false; } seen[x] = 1; return true; }).slice(0, 6).join(' · ');
  }
  function mount(id) { return document.getElementById(id); }

  /* ---------- profile photo fallback ---------- */
  var photo = mount('photo'), pimg = photo && photo.querySelector('img');
  if (pimg) {
    var fb = function () { photo.classList.add('photo--fallback'); };
    pimg.addEventListener('error', fb); if (pimg.complete && pimg.naturalWidth === 0) { fb(); }
  }

  /* ---------- lightbox (native dialog) ---------- */
  var lb = null, lbItems = [], lbIndex = 0, lbOpener = null;
  function buildLightbox() {
    var dlg = el('dialog', { 'class': 'lb', 'aria-label': 'Image preview' });
    var prev = el('button', { type: 'button', text: 'Previous' }), next = el('button', { type: 'button', text: 'Next' });
    var size = el('button', { type: 'button', text: 'Actual size', 'aria-pressed': 'false' }), close = el('button', { type: 'button', text: 'Close' });
    var cap = el('p', { 'class': 'lb__cap', 'aria-live': 'polite' }); cap.style.margin = '0';
    var stage = el('div', { 'class': 'lb__stage', tabindex: '0' }), im = el('img', { alt: '' }); stage.appendChild(im);
    dlg.appendChild(el('div', { 'class': 'lb__bar' }, [cap, prev, next, size, close])); dlg.appendChild(stage);
    function show(i) {
      lbIndex = (i + lbItems.length) % lbItems.length; var it = lbItems[lbIndex];
      im.src = it.src; im.alt = it.alt; cap.textContent = (lbItems.length > 1 ? (lbIndex + 1) + ' of ' + lbItems.length + '. ' : '') + (it.caption || it.alt);
      prev.disabled = next.disabled = lbItems.length < 2; stage.scrollTo(0, 0);
    }
    prev.addEventListener('click', function () { show(lbIndex - 1); });
    next.addEventListener('click', function () { show(lbIndex + 1); });
    size.addEventListener('click', function () {
      var on = dlg.classList.toggle('lb--actual'); size.setAttribute('aria-pressed', String(on)); size.textContent = on ? 'Fit to window' : 'Actual size';
    });
    close.addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) { dlg.close(); } });
    dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' && lbItems.length > 1) { show(lbIndex + 1); } if (e.key === 'ArrowLeft' && lbItems.length > 1) { show(lbIndex - 1); } });
    dlg.addEventListener('close', function () { if (lbOpener) { lbOpener.focus(); } });
    document.body.appendChild(dlg); dlg._show = show; dlg._size = size; return dlg;
  }
  function openLightbox(items, index, opener) {
    if (!lb) { lb = buildLightbox(); }
    lbItems = items; lbOpener = opener;
    lb.classList.remove('lb--actual'); lb._size.setAttribute('aria-pressed', 'false'); lb._size.textContent = 'Actual size';
    lb._show(index); lb.showModal();
  }

  /* ---------- offers: services, Hire Me and home ---------- */
  function priceBlock(o) {
    return el('p', { 'class': 'price' }, [document.createTextNode('Starting at ' + money(o.price) + ' USD'), el('small', { text: o.unit + (o.hours ? ', ' + o.hours : '') })]);
  }
  function packageCard(o) {
    var card = el('article', { 'class': 'package', 'aria-labelledby': 'pk-' + o.id }, [
      el('h3', { id: 'pk-' + o.id, text: o.name }), priceBlock(o), el('p', { 'class': 'audience', text: o.audience }),
      el('h4', { text: o.includesLabel || 'Base inclusions' }), ul(o.includes),
      el('p', { 'class': 'excl', text: (o.includesLabel ? '' : 'Not included: ') + o.excludes })
    ]);
    card.appendChild(el('a', { 'class': 'btn btn--primary', href: 'discovery.html?package=' + encodeURIComponent(o.id) + '#inquiry', text: o.cta }));
    return card;
  }
  function hireCard(o) {
    var card = el('article', { 'class': 'package', 'aria-labelledby': 'hr-' + o.id }, [
      el('h3', { id: 'hr-' + o.id, text: o.name }), priceBlock(o), ul(o.points)
    ]);
    card.appendChild(el('a', { 'class': 'btn btn--primary', href: 'opportunity.html?engagement=' + encodeURIComponent(o.id) + '#inquiry', text: 'Discuss an Opportunity' }));
    return card;
  }
  var pk = mount('packages'); if (pk) { offers.packages.forEach(function (o) { pk.appendChild(packageCard(o)); }); }
  var hr = mount('hireOptions'); if (hr) { offers.hire.forEach(function (o) { hr.appendChild(hireCard(o)); }); }
  var add = mount('additionalServices');
  if (add) {
    var tb = el('tbody'); offers.additional.forEach(function (r) { tb.appendChild(el('tr', {}, [el('th', { scope: 'row', text: r[0] }), el('td', { text: r[1] })])); });
    add.appendChild(el('caption', { 'class': 'sr-only', text: 'Additional professional services and starting prices in USD' }));
    add.appendChild(el('thead', {}, [el('tr', {}, [el('th', { scope: 'col', text: 'Service' }), el('th', { scope: 'col', text: 'Starting price (USD)' })])]));
    add.appendChild(tb);
  }
  var pr = mount('processSteps');
  if (pr) { offers.process.forEach(function (s) { pr.appendChild(el('li', {}, [el('h3', { text: s[0] }), el('p', { text: s[1] })])); }); }
  /* Home page prices come from the same file as the Services and Hire Me pages. */
  Array.prototype.forEach.call(document.querySelectorAll('[data-price]'), function (n) {
    var parts = n.getAttribute('data-price').split(':'), list = parts[0] === 'hire' ? offers.hire : offers.packages;
    var o = list.filter(function (x) { return x.id === parts[1]; })[0]; if (o) { n.textContent = 'Starting at ' + money(o.price) + ' USD ' + o.unit; }
  });

  /* ---------- home: featured projects ---------- */
  var feat = mount('featured');
  if (feat) {
    var leadDone = false;
    projects.filter(function (p) { return p.featured; }).forEach(function (p) {
      var t = thumb(p), lead = !!t && !leadDone; if (lead) { leadDone = true; }
      var card = el('article', { 'class': 'fp' + (lead ? ' fp--lead' : '') });
      if (t) { card.appendChild(el('a', { 'class': 'fp__img', href: href(p), tabindex: '-1', 'aria-hidden': 'true' }, [el('img', { src: t.src, alt: '', width: '640', height: '400', loading: lead ? 'eager' : 'lazy' })])); }
      var body = el('div', { 'class': 'fp__body' });
      body.appendChild(el('p', { 'class': 'meta mono', text: p.type + ' · ' + p.status }));
      body.appendChild(el('h3', {}, [el('a', { href: href(p), text: p.name })]));
      body.appendChild(el('p', { text: p.summary }));
      body.appendChild(el('p', { 'class': 'stack mono', text: stackLine(p) }));
      body.appendChild(el('a', { 'class': 'btn btn--ghost btn--small', href: href(p), text: 'View case study' }));
      card.appendChild(body); feat.appendChild(card);
    });
  }

  /* ---------- projects page: list and filter ---------- */
  var rows = mount('projectRows');
  if (rows) {
    projects.forEach(function (p) {
      var t = thumb(p), row = el('article', { 'class': 'row', 'data-tags': (p.tags || []).join(' ') });
      if (t) { row.appendChild(el('a', { 'class': 'row__thumb', href: href(p), tabindex: '-1', 'aria-hidden': 'true' }, [el('img', { src: t.src, alt: '', width: '640', height: '400', loading: 'lazy' })])); }
      var b = el('div');
      b.appendChild(el('p', { 'class': 'meta mono', text: p.type + ' · ' + p.status }));
      b.appendChild(el('h2', {}, [el('a', { href: href(p), text: p.name })]));
      b.appendChild(el('p', { 'class': 'row__sub', text: p.subtitle }));
      b.appendChild(el('p', { text: p.summary }));
      b.appendChild(el('p', { 'class': 'stack mono', text: stackLine(p) }));
      var lk = el('div', { 'class': 'row__links' }, [el('a', { 'class': 'btn btn--ghost btn--small', href: href(p), text: 'View case study' })]);
      var repo = safeUrl(p.repo), demo = safeUrl(p.demo);
      if (repo) { lk.appendChild(external(el('a', { href: repo, text: 'GitHub repository' }))); }
      if (demo) { lk.appendChild(external(el('a', { href: demo, text: (p.demoLabel || 'Live demo') + ' (opens in a new tab)' }))); }
      b.appendChild(lk); row.appendChild(b); rows.appendChild(row);
    });
    var chips = document.querySelectorAll('.chip'), count = mount('count');
    var apply = function (tag) {
      var shown = 0;
      Array.prototype.forEach.call(rows.children, function (r) {
        var ok = tag === 'all' || (' ' + r.getAttribute('data-tags') + ' ').indexOf(' ' + tag + ' ') > -1; r.hidden = !ok; if (ok) { shown++; }
      });
      count.textContent = 'Showing ' + shown + ' of ' + projects.length + ' case studies';
    };
    Array.prototype.forEach.call(chips, function (c) {
      c.addEventListener('click', function () {
        Array.prototype.forEach.call(chips, function (x) { x.setAttribute('aria-pressed', String(x === c)); }); apply(c.getAttribute('data-filter'));
      });
    });
    apply('all');
  }

  /* ---------- skills: technology by project ---------- */
  var mx = mount('matrix');
  if (mx) {
    var cols = [['frontend', 'Front-end'], ['backend', 'Back-end'], ['database', 'Database'], ['environment', 'Dev environment'], ['hosting', 'Hosting and deployment']];
    var thead = el('thead', {}, [el('tr', {}, [el('th', { scope: 'col', text: 'Project' })].concat(cols.map(function (c) { return el('th', { scope: 'col', text: c[1] }); })))]);
    var tbody = el('tbody');
    projects.forEach(function (p) {
      var tr = el('tr', {}, [el('th', { scope: 'row' }, [el('a', { href: href(p), text: p.name })])]);
      cols.forEach(function (c) {
        var vals = (p.matrix || {})[c[0]] || [];
        var td = el('td', { 'data-label': c[1] });
        if (vals.length) { vals.forEach(function (v) { td.appendChild(el('span', { text: v })); }); } else { td.className = 'no'; td.appendChild(el('span', { text: '\u2014', 'aria-label': 'not documented' })); }
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    mx.appendChild(thead); mx.appendChild(tbody);
  }

  /* ---------- project detail page ---------- */
  var detail = mount('projectDetail');
  if (detail) {
    var p = byId(new URLSearchParams(window.location.search).get('id'));
    if (!p) {
      document.title = 'Case study not found | Kriszia Mae Pamintuan';
      detail.appendChild(el('h1', { text: 'Case study not found' }));
      detail.appendChild(el('p', {}, [el('a', { href: 'projects.html', text: 'See all case studies' })]));
    } else {
      document.title = p.name + ' case study | Kriszia Mae Pamintuan';
      var desc = document.querySelector('meta[name="description"]'); if (desc) { desc.setAttribute('content', p.name + ': ' + p.summary); }
      var sec = function (title, nodes) { return el('section', { 'class': 'dsec' }, [el('h2', { text: title })].concat(nodes)); };
      var main = el('div', { 'class': 'detail__main' });
      if (p.notice) { main.appendChild(el('div', { 'class': 'note', role: 'note' }, [el('p', { text: p.notice })])); }
      main.appendChild(sec('Case study overview', [el('p', { text: p.summary })]));
      main.appendChild(sec('Problem and context', [el('p', { text: p.caseStudy ? p.caseStudy.challenge : p.purpose })]));
      main.appendChild(sec('My role and contribution', [el('p', { text: p.role })]));
      if (p.caseStudy) { main.appendChild(sec('Design and implementation approach', [el('p', { text: p.caseStudy.approach })])); }
      if (p.featureGroups) {
        var fg = [];
        p.featureGroups.forEach(function (g) { fg.push(el('h3', { text: g.title })); fg.push(ul(g.items)); });
        if (p.featureNote) { fg.push(el('p', { 'class': 'note', text: p.featureNote })); }
        main.appendChild(sec('Features shown in the interface', fg));
      } else if (p.features) { main.appendChild(sec('System features', [ul(p.features)])); }
      var dl = el('dl', { 'class': 'techgrid' });
      Object.keys(p.stack).forEach(function (k) { dl.appendChild(el('dt', { text: k })); dl.appendChild(el('dd', { 'class': 'mono', text: p.stack[k].join(', ') })); });
      main.appendChild(sec('Technologies and development tools', [dl]));
      if (p.gallery && p.gallery.length) {
        var g = el('ul', { 'class': 'gallery' });
        p.gallery.forEach(function (it, i) {
          var b = el('button', { type: 'button', 'aria-label': 'Open image ' + (i + 1) + ' of ' + p.gallery.length + ': ' + it.alt }, [el('img', { src: it.src, alt: '', loading: 'lazy', width: '640', height: '400' })]);
          b.addEventListener('click', function () { openLightbox(p.gallery, i, b); });
          var f = el('figure', {}, [b]); if (it.caption) { f.appendChild(el('figcaption', { text: it.caption })); } g.appendChild(el('li', {}, [f]));
        });
        main.appendChild(sec('Screenshots', (p.imageNote ? [el('p', { 'class': 'note', text: p.imageNote })] : []).concat([g])));
      }
      if (p.testing) { main.appendChild(sec('Testing', [el('p', { text: p.testing })])); }
      if (p.deployment) { main.appendChild(sec('Deployment', [el('p', { text: p.deployment })])); }
      main.appendChild(sec('Outcome and limitations', [el('p', { text: p.caseStudy ? p.caseStudy.outcome : p.type + '. Status: ' + p.status + '.' })]));

      var m = p.matrix || {}, ds = el('dl'), addRow = function (k, v) { if (v) { ds.appendChild(el('dt', { text: k })); ds.appendChild(el('dd', { text: v })); } };
      addRow('Type', p.type); addRow('Category', p.category); addRow('Status', p.status); addRow('Front-end', join(m.frontend)); addRow('Back-end', join(m.backend)); addRow('Database', join(m.database)); addRow('Hosting', join(m.hosting));
      var aside = el('aside', { 'class': 'datasheet', 'aria-label': 'Project summary' }, [el('h2', { text: 'At a glance' }), ds]);
      var repoUrl = safeUrl(p.repo), demoUrl = safeUrl(p.demo);
      if (repoUrl) { aside.appendChild(external(el('a', { 'class': 'btn btn--ghost btn--small', href: repoUrl, text: 'GitHub repository (opens in a new tab)' }))); }
      if (demoUrl) {
        aside.appendChild(external(el('a', { 'class': 'btn btn--primary btn--small', href: demoUrl, text: (p.demoLabel || 'Live demo') + ' (opens in a new tab)' })));
        if (p.demoNote) { aside.appendChild(el('p', { 'class': 'privacy', text: p.demoNote })); }
      }
      var head = el('header', { 'class': 'detail__head' }, [el('p', { 'class': 'meta mono', text: p.type + ' · ' + p.status }), el('h1', { text: p.name }), el('p', { text: p.subtitle })]);
      detail.appendChild(el('p', { 'class': 'crumb' }, [el('a', { href: 'projects.html', text: 'All case studies' })]));
      detail.appendChild(el('div', { 'class': 'detail' }, [head, aside, main]));
    }
  }

  /* ---------- forms (contact, discovery, hire me) ---------- */
  function preselect(select, param) {
    var wanted = new URLSearchParams(window.location.search).get(param);
    if (!wanted) { return; }
    /* Only values that exist in the select are accepted. */
    Array.prototype.forEach.call(select.options, function (o) { if (o.value === wanted && o.value) { select.value = wanted; } });
  }
  function initForm(form) {
    var status = form.querySelector('.status'), btn = form.querySelector('button[type="submit"]'), label = btn.textContent, busy = false;
    var fields = Array.prototype.filter.call(form.elements, function (f) { return f.name && f.name !== '_gotcha' && f.type !== 'hidden' && f.willValidate; });
    function errorEl(f) {
      var id = f.id + '-error', e = document.getElementById(id);
      if (!e) {
        e = el('p', { 'class': 'error', id: id, hidden: '' });
        (f.closest('.field') || f.parentNode).appendChild(e);
        f.setAttribute('aria-describedby', ((f.getAttribute('aria-describedby') || '') + ' ' + id).trim());
      }
      return e;
    }
    function message(f) {
      var v = f.validity;
      if (v.valueMissing) { return f.getAttribute('data-error') || 'Complete this field.'; }
      if (v.typeMismatch || v.patternMismatch) { return f.getAttribute('data-format-error') || 'Check the format of this field.'; }
      if (v.tooShort) { return f.getAttribute('data-error') || 'This entry is too short.'; }
      return f.validationMessage;
    }
    function check(f) {
      var msg = f.checkValidity() ? '' : message(f), out = errorEl(f);
      out.textContent = msg; out.hidden = !msg;
      if (msg) { f.setAttribute('aria-invalid', 'true'); } else { f.removeAttribute('aria-invalid'); }
      return !msg;
    }
    fields.forEach(function (f) {
      errorEl(f);
      f.addEventListener('blur', function () { if (f.value || f.getAttribute('aria-invalid')) { check(f); } });
      f.addEventListener('input', function () { if (f.getAttribute('aria-invalid')) { check(f); } });
    });
    var dateField = form.querySelector('input[type="date"]');
    if (dateField) { dateField.min = new Date().toISOString().slice(0, 10); }
    function show(kind, text) { status.className = 'status ' + kind; status.textContent = text; status.focus(); }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); if (busy) { return; }
      status.className = 'status'; status.textContent = '';
      var invalid = fields.filter(function (f) { return !check(f); });
      if (invalid.length) {
        status.textContent = 'Please correct ' + invalid.length + (invalid.length === 1 ? ' field' : ' fields') + ' before sending.';
        invalid[0].focus(); return;
      }
      if (form.elements._gotcha && form.elements._gotcha.value) { return; }
      var mail = 'You can also email me directly at ' + config.email + '.';
      if (!config.formEndpoint) { show('is-fail', 'The form is not connected yet, so nothing was sent. ' + mail); return; }
      busy = true; btn.disabled = true; btn.textContent = 'Sending...';
      fetch(config.formEndpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) { throw new Error('HTTP ' + r.status); } form.reset(); show('is-ok', form.getAttribute('data-success')); })
        .catch(function () { show('is-fail', 'Your message could not be sent. Please try again. ' + mail); })
        .then(function () { busy = false; btn.disabled = false; btn.textContent = label; });
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('form.js-form'), initForm);
  var svc = mount('service'); if (svc) { preselect(svc, 'package'); }
  var eng = mount('engagement'); if (eng) { preselect(eng, 'engagement'); }
})();
