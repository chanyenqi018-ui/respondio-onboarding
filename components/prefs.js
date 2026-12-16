
/* Theme toggle (sun/moon) + language picker (English, Bahasa Melayu, 简体中文).
   Shared by Design 1, Design 2 and the second screen. Choice is saved in localStorage.
   Translation swaps visible text only; stored answers stay in English, so the flow logic is unchanged. */
(function () {
  'use strict';
  var root = document.documentElement;
  var sb = /storybook/.test(location.pathname) || /viewMode=/.test(location.search);
  var design = sb ? 'sb' : document.body.getAttribute('data-design') === '2' ? '2' : '1';
  var DEFAULT_THEME = design === '1' ? 'dark' : 'light';
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  /* ---------- translations: [English, Bahasa Melayu, 简体中文] ---------- */
  var T = [
    ["What's your organization name?", 'Apakah nama organisasi anda?', '您的组织名称是什么？'],
    ['We use it to name your workspace. You can change it later.', 'Kami menggunakannya untuk menamakan ruang kerja anda. Anda boleh menukarnya kemudian.', '我们将用它为您的工作区命名。之后可以更改。'],
    ['Organization name', 'Nama organisasi', '组织名称'],
    ["What's your company website?", 'Apakah laman web syarikat anda?', '您的公司网站是什么？'],
    ['Optional', 'Pilihan', '可选'],
    ['Optional. Helps us tailor your workspace.', 'Pilihan. Membantu kami menyesuaikan ruang kerja anda.', '可选。帮助我们为您定制工作区。'],
    ['Company website', 'Laman web syarikat', '公司网站'],
    ["What's your industry?", 'Apakah industri anda?', '您所在的行业是什么？'],
    ['So we can show examples and templates that match your business.', 'Supaya kami boleh menunjukkan contoh dan templat yang sepadan dengan perniagaan anda.', '以便我们展示适合您业务的示例和模板。'],
    ['E-commerce & Retail', 'E-dagang & Runcit', '电子商务与零售'],
    ['SaaS & Technology', 'SaaS & Teknologi', 'SaaS 与科技'],
    ['Healthcare', 'Penjagaan kesihatan', '医疗健康'],
    ['Education', 'Pendidikan', '教育'],
    ['Financial Services', 'Perkhidmatan kewangan', '金融服务'],
    ['Travel & Hospitality', 'Pelancongan & Hospitaliti', '旅游与酒店'],
    ['Real Estate', 'Hartanah', '房地产'],
    ['Agency / Consulting', 'Agensi / Perundingan', '代理 / 咨询'],
    ['Other', 'Lain-lain', '其他'],
    ['Others', 'Lain-lain', '其他'],
    ['How many people work at your organization?', 'Berapa ramai orang bekerja di organisasi anda?', '您的组织有多少名员工？'],
    ['This helps us suggest the right team and inbox setup.', 'Ini membantu kami mencadangkan tetapan pasukan dan peti masuk yang sesuai.', '这有助于我们推荐合适的团队和收件箱设置。'],
    ['More than 1,000', 'Lebih daripada 1,000', '超过 1,000'],
    ['Who are your main customers?', 'Siapakah pelanggan utama anda?', '您的主要客户是谁？'],
    ['Consumers and businesses chat differently, so we adjust your starter workflows.', 'Pengguna dan perniagaan bersembang secara berbeza, jadi kami melaraskan aliran kerja permulaan anda.', '消费者和企业的聊天方式不同，因此我们会调整您的初始工作流。'],
    ['Consumers (B2C)', 'Pengguna (B2C)', '消费者 (B2C)'],
    ['Businesses (B2B)', 'Perniagaan (B2B)', '企业 (B2B)'],
    ['Both B2C & B2B', 'Kedua-dua B2C & B2B', 'B2C 和 B2B 都有'],
    ['Why do you chat with customers?', 'Mengapa anda bersembang dengan pelanggan?', '您为什么与客户聊天？'],
    ["Pick all that apply — we'll tailor your workspace shortcuts.", 'Pilih semua yang berkenaan — kami akan menyesuaikan pintasan ruang kerja anda.', '可多选 — 我们将为您定制工作区快捷方式。'],
    ['Pick all that apply.', 'Pilih semua yang berkenaan.', '可多选。'],
    ['Assist with online checkout', 'Membantu pembayaran dalam talian', '协助在线结账'],
    ['Booking appointments', 'Menempah janji temu', '预约'],
    ['Sending quotations', 'Menghantar sebut harga', '发送报价'],
    ['Booking a free or trial class', 'Menempah kelas percuma atau percubaan', '预约免费或试听课'],
    ['Customer support', 'Sokongan pelanggan', '客户支持'],
    ['Receive payment', 'Menerima bayaran', '收款'],
    ['Sending bulk broadcasts', 'Menghantar siaran pukal', '群发消息'],
    ['What is your role at your organization?', 'Apakah peranan anda di organisasi anda?', '您在组织中的职位是什么？'],
    ['So we can suggest the right permissions and next steps.', 'Supaya kami boleh mencadangkan kebenaran dan langkah seterusnya yang sesuai.', '以便我们推荐合适的权限和下一步。'],
    ['Owner', 'Pemilik', '所有者'],
    ['Founder / Executive', 'Pengasas / Eksekutif', '创始人 / 高管'],
    ['Director / VP', 'Pengarah / VP', '总监 / 副总裁'],
    ['Manager', 'Pengurus', '经理'],
    ['Team lead', 'Ketua pasukan', '团队负责人'],
    ['Operations / Admin', 'Operasi / Pentadbiran', '运营 / 行政'],
    ['Individual contributor', 'Penyumbang individu', '普通员工'],
    ['What is your phone number?', 'Apakah nombor telefon anda?', '您的电话号码是多少？'],
    ['Optional. You can add it later.', 'Pilihan. Anda boleh menambahnya kemudian.', '可选。之后可以添加。'],
    ["We won't share your phone number with anyone.", 'Kami tidak akan berkongsi nombor telefon anda dengan sesiapa.', '我们不会与任何人分享您的电话号码。'],
    ['How did you hear about us?', 'Bagaimana anda mengetahui tentang kami?', '您是如何得知我们的？'],
    ['Optional. It helps us understand what works, and it never blocks you.', 'Pilihan. Ia membantu kami memahami apa yang berkesan, dan ia tidak pernah menghalang anda.', '可选。这有助于我们了解哪些渠道有效，且不会阻碍您。'],
    ['It helps us understand what works, and it never blocks you.', 'Ia membantu kami memahami apa yang berkesan, dan ia tidak pernah menghalang anda.', '这有助于我们了解哪些渠道有效，且不会阻碍您。'],
    ['Google Search', 'Carian Google', 'Google 搜索'],
    ['Friend or colleague', 'Rakan atau rakan sekerja', '朋友或同事'],
    ['← Back', '← Kembali', '← 返回'],
    ['Next →', 'Seterusnya →', '下一步 →'],
    ['Get started →', 'Mula →', '开始使用 →'],
    ['Skip', 'Langkau', '跳过'],
    ['is ready', 'sudah sedia', '已准备就绪'],
    ['Taking you to your workspace...', 'Membawa anda ke ruang kerja anda...', '正在带您进入工作区...'],
    ['Paused.', 'Dijeda.', '已暂停。'],
    ['Pause', 'Jeda', '暂停'],
    ['Replay', 'Main semula', '重播'],
    ['Open workspace now →', 'Buka ruang kerja sekarang →', '立即打开工作区 →'],
    ['Your workspace', 'Ruang kerja anda', '您的工作区'],
    ['Your Workspace', 'Ruang kerja anda', '您的工作区'],
    ['Welcome to your workspace', 'Selamat datang ke ruang kerja anda', '欢迎来到您的工作区'],
    ['Prototype: this is where the respond.io homepage opens.', 'Prototaip: di sinilah laman utama respond.io dibuka.', '原型：这里将打开 respond.io 主页。'],
    ['Replay flow', 'Main semula aliran', '重新开始'],
    ['Connect your first channel →', 'Sambungkan saluran pertama anda →', '连接您的第一个渠道 →'],
    ['Enter your organization name to continue.', 'Masukkan nama organisasi anda untuk meneruskan.', '请输入您的组织名称以继续。'],
    ['Please specify', 'Sila nyatakan', '请注明'],
    ['Search industries', 'Cari industri', '搜索行业'],
    ['Country code', 'Kod negara', '国家代码'],
    ['Phone number', 'Nombor telefon', '电话号码'],
    ['Progress', 'Kemajuan', '进度'],
    ['No match. Pick “Other”.', 'Tiada padanan. Pilih “Lain-lain”.', '没有匹配项。请选择“其他”。'],
    /* Design 2 */
    ['Tell us about your organization', 'Beritahu kami tentang organisasi anda', '介绍一下您的组织'],
    ['We use this to set up your workspace. You can change it later in Settings.', 'Kami menggunakan ini untuk menyediakan ruang kerja anda. Anda boleh menukarnya kemudian dalam Tetapan.', '我们用这些信息设置您的工作区。之后可以在设置中更改。'],
    ['Help us get to know your organization', 'Bantu kami mengenali organisasi anda', '帮助我们了解您的组织'],
    ['We ask so we can suggest templates and workflows that fit you. You can skip this step.', 'Kami bertanya supaya kami boleh mencadangkan templat dan aliran kerja yang sesuai untuk anda. Anda boleh melangkau langkah ini.', '我们询问这些是为了推荐适合您的模板和工作流。您可以跳过此步骤。'],
    ['Almost done', 'Hampir selesai', '即将完成'],
    ['All optional. You can add them later.', 'Semua pilihan. Anda boleh menambahnya kemudian.', '全部可选。之后可以添加。'],
    ['Onboarding', 'Persediaan awal', '新手引导'],
    ['What respond.io helps you do', 'Apa yang respond.io bantu anda lakukan', 'respond.io 能帮您做什么'],
    ['Hi! Is this still available?', 'Hai! Adakah ini masih ada?', '你好！这个还有货吗？'],
    ['Can I book for Saturday?', 'Boleh saya tempah untuk hari Sabtu?', '我可以预约周六吗？'],
    ['Team Inbox', 'Peti Masuk Pasukan', '团队收件箱'],
    ['Assigned to you', 'Ditugaskan kepada anda', '已分配给您'],
    ['Internal comments', 'Komen dalaman', '内部评论'],
    ['Can you check this order?', 'Boleh anda semak pesanan ini?', '你能查一下这个订单吗？'],
    ['Collaborators', 'Kolaborator', '协作者'],
    ['Teammates join the chat', 'Rakan sepasukan menyertai sembang', '队友加入聊天'],
    ['AI Agent replied', 'Ejen AI membalas', 'AI 智能体已回复'],
    ['Answers, qualifies, books', 'Menjawab, menilai, menempah', '回答、筛选、预约'],
    ['Send a booking reminder', 'Hantar peringatan tempahan', '发送预约提醒'],
    ['New chat', 'Sembang baharu', '新聊天'],
    ['AI Agent replies', 'Ejen AI membalas', 'AI 智能体回复'],
    ['Route to team', 'Halakan ke pasukan', '转给团队'],
    ['Omnichannel Inbox: every chat in one place', 'Peti Masuk Omnichannel: semua sembang di satu tempat', '全渠道收件箱：所有聊天集中一处'],
    ['WhatsApp, Instagram, Messenger, TikTok, Telegram and more, together in one team inbox.', 'WhatsApp, Instagram, Messenger, TikTok, Telegram dan banyak lagi, bersama dalam satu peti masuk pasukan.', 'WhatsApp、Instagram、Messenger、TikTok、Telegram 等，全部汇集在一个团队收件箱。'],
    ['Assign and collaborate as a team', 'Tugaskan dan bekerjasama sebagai satu pasukan', '团队分配与协作'],
    ['Each chat has one owner. Teammates join as collaborators and leave internal comments customers never see.', 'Setiap sembang mempunyai seorang pemilik. Rakan sepasukan menyertai sebagai kolaborator dan meninggalkan komen dalaman yang tidak dilihat pelanggan.', '每个聊天都有一位负责人。队友以协作者身份加入，并留下客户看不到的内部评论。'],
    ['Automate with AI Agents and Workflows', 'Automasi dengan Ejen AI dan Aliran Kerja', '用 AI 智能体和工作流实现自动化'],
    ['AI Agents answer, qualify leads and book appointments. Workflows route chats and follow up.', 'Ejen AI menjawab, menilai prospek dan menempah janji temu. Aliran kerja menghalakan sembang dan membuat susulan.', 'AI 智能体回答问题、筛选潜在客户并预约。工作流分配聊天并进行跟进。'],
    /* Second screen */
    ['First channel · Optional', 'Saluran pertama · Pilihan', '第一个渠道 · 可选'],
    ['Which channel do you want to connect first?', 'Saluran manakah yang anda mahu sambungkan dahulu?', '您想先连接哪个渠道？'],
    ['Pick one to start. Setup times are honest estimates. You can add more channels later.', 'Pilih satu untuk bermula. Masa persediaan ialah anggaran. Anda boleh menambah saluran lain kemudian.', '选择一个开始。设置时间为估计值。之后可以添加更多渠道。'],
    ['~2 min · Paste 1 script', '~2 min · Tampal 1 skrip', '约 2 分钟 · 粘贴 1 段脚本'],
    ['~5 min · Needs BotFather token', '~5 min · Perlukan token BotFather', '约 5 分钟 · 需要 BotFather 令牌'],
    ['Connect ~5 min · Free Meta test number available · Meta verification: 10 min–14 working days, optional to start', 'Sambung ~5 min · Nombor ujian Meta percuma tersedia · Pengesahan Meta: 10 min–14 hari bekerja, pilihan untuk bermula', '连接约 5 分钟 · 提供免费 Meta 测试号码 · Meta 验证：10 分钟至 14 个工作日，开始时可选'],
    ['Skip for now', 'Langkau buat masa ini', '暂时跳过'],
    ['Connect →', 'Sambung →', '连接 →'],
    ['Channel', 'Saluran', '渠道'],
    /* Controls */
    ['Switch to light theme', 'Tukar ke tema cerah', '切换到浅色主题'],
    ['Switch to dark theme', 'Tukar ke tema gelap', '切换到深色主题'],
    ['Language', 'Bahasa', '语言']
  ];
  var LANGS = [['en', 'English'], ['ms', 'Bahasa Melayu'], ['zh', '简体中文']];
  var MAP = { ms: {}, zh: {} };
  T.forEach(function (r) { MAP.ms[r[0]] = r[1]; MAP.zh[r[0]] = r[2]; });
  var PATTERNS = [
    [/^Question (\d+) of (\d+)$/, function (m, l) { return l === 'ms' ? 'Soalan ' + m[1] + ' daripada ' + m[2] : '第 ' + m[1] + ' 个问题，共 ' + m[2] + ' 个'; }],
    [/^Step (\d+) of (\d+)$/, function (m, l) { return l === 'ms' ? 'Langkah ' + m[1] + ' daripada ' + m[2] : '第 ' + m[1] + ' 步，共 ' + m[2] + ' 步'; }],
    [/^(.+) is ready$/, function (m, l) { var n = m[1] === 'Your workspace' || m[1] === 'Your Workspace' ? (l === 'ms' ? 'Ruang kerja anda' : '您的工作区') : m[1]; return l === 'ms' ? n + ' sudah sedia' : n + '已准备就绪'; }],
    [/^Step (\d+) of (\d+) · First channel$/, function (m, l) { return l === 'ms' ? 'Langkah ' + m[1] + ' daripada ' + m[2] + ' · Saluran pertama' : '第 ' + m[1] + ' 步，共 ' + m[2] + ' 步 · 第一个渠道'; }]
  ];

  var lang = store.get('rio-lang') || 'en';
  if (!['en', 'ms', 'zh'].includes(lang)) lang = 'en';
  var theme = store.get('rio-theme-' + design) || DEFAULT_THEME;
  if (sb && theme !== 'dark') theme = 'light';

  function translate(s) {
    if (lang === 'en') return null;
    var key = s.trim();
    if (!key) return null;
    var hit = MAP[lang][key];
    if (!hit) { for (var i = 0; i < PATTERNS.length; i++) { var m = PATTERNS[i][0].exec(key); if (m) { hit = PATTERNS[i][1](m, lang); break; } } }
    if (!hit || hit === key) return null;
    return s.replace(key, hit);
  }

  var busy = false;
  function applyText(scope) {
    if (lang === 'en') return;
    busy = true;
    var walker = document.createTreeWalker(scope || document.body, NodeFilter.SHOW_TEXT);
    var nodes = [], n;
    while ((n = walker.nextNode())) { var p = n.parentElement; if (p && !/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName) && !p.closest('.rio-prefs')) nodes.push(n); }
    nodes.forEach(function (t) {
      if (!t.__en || t.nodeValue !== t.__last) t.__en = t.nodeValue; // remember the English source
      var out = translate(t.__en);
      var v = out === null ? t.__en : out;
      if (t.nodeValue !== v) t.nodeValue = v;
      t.__last = t.nodeValue;
    });
    (scope || document.body).querySelectorAll('[placeholder],[aria-label],[title]').forEach(function (el) {
      if (el.closest('.rio-prefs')) return;
      ['placeholder', 'aria-label', 'title'].forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var k = '__en_' + a;
        if (el[k] === undefined || el.getAttribute(a) !== el['__last_' + a]) el[k] = el.getAttribute(a);
        var out = translate(el[k]);
        var v = out === null ? el[k] : out;
        if (el.getAttribute(a) !== v) el.setAttribute(a, v);
        el['__last_' + a] = v;
      });
    });
    busy = false;
  }
  function restoreEnglish() {
    busy = true;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var n; while ((n = walker.nextNode())) { if (n.__en !== undefined && n.nodeValue !== n.__en) { n.nodeValue = n.__en; n.__last = n.nodeValue; } }
    document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(function (el) {
      ['placeholder', 'aria-label', 'title'].forEach(function (a) { var k = '__en_' + a; if (el[k] !== undefined) { el.setAttribute(a, el[k]); el['__last_' + a] = el[k]; } });
    });
    busy = false;
  }

  var mo = new MutationObserver(function () { if (!busy && lang !== 'en') applyText(document.body); });
  mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'aria-label', 'title'] });

  /* ---------- controls ---------- */
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  var GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>';
  var CHEV = '<svg viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg>';

  var box = document.createElement('div');
  box.className = 'rio-prefs';
  box.innerHTML = '<div class="rio-lang"><button type="button" class="rio-lang__btn" aria-haspopup="listbox" aria-expanded="false">' + GLOBE + '<span class="rio-lang__cur"></span>' + CHEV + '</button>' +
    '<ul class="rio-lang__menu" role="listbox" hidden>' + LANGS.map(function (l) { return '<li role="option" tabindex="-1" data-lang="' + l[0] + '">' + l[1] + '</li>'; }).join('') + '</ul></div>' +
    '<button type="button" class="rio-theme"></button>';

  var themeBtn = box.querySelector('.rio-theme');
  var langBtn = box.querySelector('.rio-lang__btn');
  var menu = box.querySelector('.rio-lang__menu');
  var cur = box.querySelector('.rio-lang__cur');

  function label(en) { var o = translate(en); return o === null ? en : o; }
  function paintControls() {
    var dark = theme === 'dark';
    themeBtn.innerHTML = dark ? SUN : MOON; // show the icon of the theme you can switch to
    var tl = label(dark ? 'Switch to light theme' : 'Switch to dark theme');
    themeBtn.setAttribute('aria-label', tl); themeBtn.setAttribute('title', tl);
    themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    cur.textContent = LANGS.filter(function (l) { return l[0] === lang; })[0][1];
    langBtn.setAttribute('aria-label', label('Language'));
    menu.querySelectorAll('li').forEach(function (li) { li.setAttribute('aria-selected', li.dataset.lang === lang ? 'true' : 'false'); });
  }
  function tellManager() { try { if (window.parent && window.parent !== window) window.parent.postMessage({ rioSbTheme: theme }, '*'); } catch (e) {} }
  function applyTheme() {
    if (theme === 'default') { root.removeAttribute('data-theme'); root.style.colorScheme = ''; return; }
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
  }
  function setLang(l) {
    lang = l; store.set('rio-lang', l);
    root.setAttribute('lang', l === 'zh' ? 'zh-Hans' : l);
    if (l === 'en') restoreEnglish(); else { restoreEnglish(); applyText(document.body); }
    paintControls();
  }
  themeBtn.addEventListener('click', function () {
    if (sb) { theme = theme === 'dark' ? 'light' : 'dark'; store.set('rio-theme-sb', theme); applyTheme(); paintControls(); tellManager(); return; }
    theme = theme === 'dark' ? 'light' : 'dark'; store.set('rio-theme-' + design, theme); applyTheme(); paintControls(); });
  function openMenu(open) { menu.hidden = !open; langBtn.setAttribute('aria-expanded', open ? 'true' : 'false'); if (open) { var sel = menu.querySelector('[aria-selected="true"]') || menu.firstElementChild; sel.focus(); } }
  langBtn.addEventListener('click', function (e) { e.stopPropagation(); openMenu(menu.hidden); });
  menu.addEventListener('click', function (e) { var li = e.target.closest('li'); if (!li) return; setLang(li.dataset.lang); openMenu(false); langBtn.focus(); });
  menu.addEventListener('keydown', function (e) {
    var items = Array.prototype.slice.call(menu.querySelectorAll('li')), i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i > -1) { setLang(items[i].dataset.lang); openMenu(false); langBtn.focus(); } }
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
  root.setAttribute('lang', lang === 'zh' ? 'zh-Hans' : lang);
  paintControls();
  if (lang !== 'en') applyText(document.body);
  window.RIOPrefs = { setLang: setLang, getLang: function () { return lang; } };
})();
