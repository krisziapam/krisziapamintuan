/* Shared header, footer and theme control. Edit the links here and every page updates. */
(function () {
  'use strict';

  var NAV = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'about', label: 'About Me', href: 'about.html' },
    { id: 'projects', label: 'Projects', href: 'projects.html' },
    { label: 'Work With Me', children: [
      { id: 'services', label: 'Services & Pricing', href: 'services.html' },
      { label: 'Business Solutions', href: 'business-solutions.html' },
      { label: 'Maintenance & Support', href: 'services.html#maintenance' },
      { id: 'hire', label: 'Hire Me', href: 'hire-me.html' },
      { id: 'faq', label: 'FAQs', href: 'faq.html' }
    ] },
    { id: 'contact', label: 'Contact', href: 'contact.html' },
    { label: 'Book a Call', href: 'discovery.html', cta: true }
  ];
  var EMAIL = (window.SITE_CONFIG && window.SITE_CONFIG.email) || '';
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var ICON = {
    sun: ['M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42', 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z'],
    moon: ['M20.9 13.35a9 9 0 1 1-10.25-10.25A7 7 0 0 0 20.9 13.35z'],
    monitor: ['M3 4h18v13H3zM8 21h8m-4-4v4'],
    github: ['M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4', 'M9 18c-4.51 2-5-2-7-2'],
    linkedin: ['M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z', 'M2 9h4v12H2z', 'M4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z'],
    facebook: ['M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z'],
    mail: ['M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7']
  };

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') { n.textContent = attrs[k]; } else if (attrs[k] !== null && attrs[k] !== undefined) { n.setAttribute(k, attrs[k]); }
    });
    (children || []).forEach(function (c) { n.appendChild(c); });
    return n;
  }
  function svg(name) {
    var s = document.createElementNS(SVG_NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
    ICON[name].forEach(function (d) { var p = document.createElementNS(SVG_NS, 'path'); p.setAttribute('d', d); s.appendChild(p); });
    return s;
  }
  function iconLink(name, href, label, external) {
    var a = el('a', { href: href, 'aria-label': label + (external ? ' (opens in a new tab)' : '') }, [svg(name)]);
    if (external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    return el('li', {}, [a]);
  }
  window.SiteIcons = {
    links: function (withMail) {
      var list = el('ul', { 'class': 'icon-links', 'aria-label': 'Profiles' }, [
        iconLink('github', 'https://github.com/krisziapam', 'GitHub profile', true),
        iconLink('linkedin', 'https://linkedin.com/in/krisziapam', 'LinkedIn profile', true),
        iconLink('facebook', 'https://www.facebook.com/profile.php?id=61597596939882', 'BeyondDesk Solutions on Facebook', true)
      ]);
      if (withMail && EMAIL) { list.appendChild(iconLink('mail', 'mailto:' + EMAIL, 'Email Kriszia', false)); }
      return list;
    }
  };

  /* ---------- theme: light, dark or system. The pre-paint script in each <head> applies the saved choice. ---------- */
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function savedTheme() {
    try { var t = localStorage.getItem('theme'); return (t === 'light' || t === 'dark') ? t : 'system'; } catch (e) { return 'system'; }
  }
  function applyTheme(pref) {
    var dark = pref === 'dark' || (pref === 'system' && media && media.matches);
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
  }
  function buildThemeControl() {
    var select = el('select', { id: 'themeSelect', 'aria-label': 'Color theme' }, [
      el('option', { value: 'system', text: 'System' }),
      el('option', { value: 'light', text: 'Light' }),
      el('option', { value: 'dark', text: 'Dark' })
    ]);
    select.value = savedTheme();
    var symbol = el('span', { 'class': 'theme-symbol', 'aria-hidden': 'true' });
    var control = el('span', { 'class': 'theme-control' }, [symbol, select]);
    function updateIcon() {
      var names = { system: 'monitor', light: 'sun', dark: 'moon' };
      symbol.textContent = '';
      symbol.appendChild(svg(names[select.value] || 'monitor'));
      select.title = 'Color theme: ' + select.options[select.selectedIndex].text;
    }
    updateIcon();
    select.addEventListener('change', function () {
      try { if (select.value === 'system') { localStorage.removeItem('theme'); } else { localStorage.setItem('theme', select.value); } } catch (e) { /* storage unavailable: the choice applies to this page only */ }
      applyTheme(select.value);
      updateIcon();
    });
    if (media) {
      var onChange = function () { if (select.value === 'system') { applyTheme('system'); } };
      if (media.addEventListener) { media.addEventListener('change', onChange); } else if (media.addListener) { media.addListener(onChange); }
    }
    return el('li', { 'class': 'theme' }, [control]);
  }

  /* ---------- header ---------- */
  var page = document.body.getAttribute('data-page');
  var header = document.getElementById('site-header');
  if (header) {
    function navLink(n) {
      var a = el('a', { href: n.href, text: n.label, 'class': n.cta ? 'nav__cta' : null });
      if (location.pathname.split('/').pop() === n.href || (n.id === page && page === 'home')) { a.setAttribute('aria-current', 'page'); }
      return el('li', {}, [a]);
    }
    var dropdown;
    var links = el('ul', { 'class': 'nav__links', id: 'navLinks' }, NAV.map(function (n) {
      if (!n.children) { return navLink(n); }
      dropdown = el('details', { 'class': 'nav__group' }, [
        el('summary', { text: n.label }),
        el('ul', { 'class': 'nav__submenu' }, n.children.map(navLink))
      ]);
      return el('li', {}, [dropdown]);
    }));
    links.appendChild(buildThemeControl());
    var toggle = el('button', { 'class': 'nav__toggle', id: 'navToggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'navLinks' }, [
      el('span', { text: 'Menu' }), el('span', { 'class': 'bars', 'aria-hidden': 'true' })
    ]);
    var nav = el('nav', { 'class': 'nav', 'aria-label': 'Main' }, [
      el('a', { 'class': 'brand', href: 'index.html' }, [el('span', { 'class': 'brand__mark', 'aria-hidden': 'true', text: 'KP' }), el('span', { text: 'Kriszia Mae Pamintuan' })]),
      toggle, links
    ]);
    header.textContent = '';
    header.appendChild(el('div', { 'class': 'site-header' }, [nav]));

    function closeMenu() { dropdown.open = false; links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    toggle.addEventListener('click', function () { toggle.setAttribute('aria-expanded', String(links.classList.toggle('open'))); });
    document.addEventListener('click', function (e) { if (!dropdown.contains(e.target)) { dropdown.open = false; } });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && dropdown.open) { dropdown.open = false; dropdown.querySelector('summary').focus(); return; }
      if (e.key === 'Escape' && links.classList.contains('open')) { closeMenu(); toggle.focus(); }
    });
  }

  /* ---------- footer ---------- */
  var footer = document.getElementById('site-footer');
  if (footer) {
    var fnav = el('ul', { 'class': 'footer__nav' }, [
      el('li', {}, [el('a', { href: 'services.html', text: 'Services' })]),
      el('li', {}, [el('a', { href: 'business-solutions.html', text: 'Partner solutions' })]),
      el('li', {}, [el('a', { href: 'faq.html', text: 'FAQs & service terms' })]),
      el('li', {}, [el('a', { href: 'skills.html', text: 'Skills' })]),
      el('li', {}, [el('a', { href: 'discovery.html?package=technical-support#inquiry', text: 'Request support' })]),
      el('li', {}, [el('a', { href: 'contact.html#privacy-notice', text: 'Privacy notice' })]),
      el('li', {}, [el('a', { href: 'hire-me.html', text: 'Hire Me' })]),
      el('li', {}, [el('a', { href: 'discovery.html', text: 'Discovery call' })])
    ]);
    footer.textContent = '';
    footer.appendChild(el('footer', { 'class': 'site-footer' }, [
      el('div', { 'class': 'container footer__row' }, [
        el('p', { text: '\u00A9 ' + new Date().getFullYear() + ' Kriszia Mae Pamintuan' }),
        el('nav', { 'aria-label': 'Footer' }, [fnav]),
        window.SiteIcons.links(true),
        el('a', { 'class': 'to-top', href: '#top', text: 'Back to top' })
      ])
    ]));
  }
})();
