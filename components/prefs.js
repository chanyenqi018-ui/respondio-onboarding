
/* Theme toggle (sun/moon) + language picker, placed like respond.io's own survey: theme first, then language.
   Shared by both designs and the second screen. The theme choice is saved in localStorage.
   Only English is live. The other languages are listed to show the language UX; choosing one says it is
   not available, rather than showing translations nobody has checked. */
(function () {
  'use strict';
  var root = document.documentElement;
  var sb = /storybook/.test(location.pathname) || /viewMode=/.test(location.search);
  var design = sb ? 'sb' : document.body.getAttribute('data-design') === '2' ? '2' : '1';
  var DEFAULT_THEME = design === '2' ? 'light' : 'dark'; // Storytelling opens light; Immersive and Storybook open dark
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  var LANGS = [['🇬🇧', 'English', 'en'], ['🇸🇦', 'عربي', 'ar'], ['🇪🇸', 'Español', 'es'], ['🇵🇹', 'Português', 'pt'],
    ['🇲🇲', 'မြန်မာဘာသာ', 'my'], ['🇹🇭', 'ภาษาไทย', 'th'], ['🇹🇼', '繁體中文', 'zh-Hant'], ['🇨🇳', '简体中文', 'zh-Hans']];

  var theme = store.get('rio-theme-' + design) || DEFAULT_THEME;
  if (sb && theme !== 'dark') theme = 'light';

  /* ---------- controls ---------- */
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  var CHEV = '<svg viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg>';

  var box = document.createElement('div');
  box.className = 'rio-prefs';
  box.innerHTML = '<button type="button" class="rio-theme"></button>' +
    '<div class="rio-lang"><button type="button" class="rio-lang__btn" aria-haspopup="listbox" aria-expanded="false" aria-label="Language: English">' +
    '<span class="rio-lang__flag" aria-hidden="true">' + LANGS[0][0] + '</span><span class="rio-lang__cur">' + LANGS[0][1] + '</span>' + CHEV + '</button>' +
    '<ul class="rio-lang__menu" role="listbox" hidden>' + LANGS.map(function (l, i) {
      return '<li role="option" tabindex="-1" data-i="' + i + '" aria-selected="' + (i === 0) + '"><span class="rio-lang__flag" aria-hidden="true">' + l[0] + '</span><span lang="' + l[2] + '">' + l[1] + '</span></li>';
    }).join('') + '</ul><p class="rio-lang__note" role="status"></p></div>';

  var themeBtn = box.querySelector('.rio-theme');
  var langBtn = box.querySelector('.rio-lang__btn');
  var menu = box.querySelector('.rio-lang__menu');
  var note = box.querySelector('.rio-lang__note');
  var noteTimer;

  function paintControls() {
    var dark = theme === 'dark';
    themeBtn.innerHTML = dark ? SUN : MOON; // show the icon of the theme you can switch to
    var tl = dark ? 'Switch to light theme' : 'Switch to dark theme';
    themeBtn.setAttribute('aria-label', tl); themeBtn.setAttribute('title', tl);
    themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }
  function tellManager() { try { if (window.parent && window.parent !== window) window.parent.postMessage({ rioSbTheme: theme }, '*'); } catch (e) {} }
  function applyTheme() {
    if (theme === 'default') { root.removeAttribute('data-theme'); root.style.colorScheme = ''; return; }
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
  }
  function chooseLang(li) {
    var l = LANGS[+li.dataset.i];
    clearTimeout(noteTimer);
    note.textContent = '';
    if (l[2] === 'en') return;
    note.textContent = l[1] + ' is not available in this prototype yet.';
    noteTimer = setTimeout(function () { note.textContent = ''; }, 3200);
  }
  themeBtn.addEventListener('click', function () {
    if (sb) { theme = theme === 'dark' ? 'light' : 'dark'; store.set('rio-theme-sb', theme); applyTheme(); paintControls(); tellManager(); return; }
    theme = theme === 'dark' ? 'light' : 'dark'; store.set('rio-theme-' + design, theme); applyTheme(); paintControls(); });
  function openMenu(open) { menu.hidden = !open; langBtn.setAttribute('aria-expanded', open ? 'true' : 'false'); if (open) { var sel = menu.querySelector('[aria-selected="true"]') || menu.firstElementChild; sel.focus(); } }
  langBtn.addEventListener('click', function (e) { e.stopPropagation(); openMenu(menu.hidden); });
  menu.addEventListener('click', function (e) { var li = e.target.closest('li'); if (!li) return; chooseLang(li); openMenu(false); langBtn.focus(); });
  menu.addEventListener('keydown', function (e) {
    var items = Array.prototype.slice.call(menu.querySelectorAll('li')), i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i > -1) { chooseLang(items[i]); openMenu(false); langBtn.focus(); } }
    else if (e.key === 'Escape') { openMenu(false); langBtn.focus(); }
  });
  langBtn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); openMenu(true); } });
  document.addEventListener('click', function (e) { if (!box.contains(e.target)) openMenu(false); });

  var topbar = document.querySelector('.topbar');
  if (!topbar && sb) { box.classList.add('rio-prefs--sb'); document.body.appendChild(box); }
  if (topbar) {
    var skip = topbar.querySelector('.skip-ws');
    var right = document.createElement('div');
    right.className = 'rio-topright';
    topbar.appendChild(right);
    if (skip) right.appendChild(skip);
    right.appendChild(box);
  }
  applyTheme();
  if (sb) tellManager();
  paintControls();
})();
