/* tvi트비 · Korea Inbound — app logic (vanilla JS) */
(function () {
  'use strict';

  var D = window.TVI_DATA;
  var STR = D.STR, FAQ = D.FAQ, DATES = D.DATES;
  var DATA = window.TVI_PRODUCTS || [];
  var GOODS = D.GOODS || [];
  var BOARD = D.BOARD || [], HOTEL_CHAINS = D.HOTEL_CHAINS || [];
  var INSTAGRAM_URL = D.INSTAGRAM_URL || '';
  var PRICE_HARIM = D.PRICE_HARIM, HARIM_MIN = D.HARIM_MIN, HARIM_MAX = D.HARIM_MAX, INQ_MAX = D.INQ_MAX;
  var DESK_EMAIL = D.DESK_EMAIL || 'all@trevia.co.kr', KAKAO_URL = D.KAKAO_URL || 'https://pf.kakao.com/_xixjNQl', FORM_ENDPOINT = D.FORM_ENDPOINT || '', FORM_TOKEN = D.FORM_TOKEN || '', FORM_KEY = D.FORM_KEY || '';
  var DEFAULT_LANG = D.DEFAULT_LANG || 'en';

  /* ---------------- helpers ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function won(n) { return '₩' + Number(n || 0).toLocaleString('en-US'); }
  function todayIso() { var d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function durText(n) { if (lang === 'ko') return n + '분'; if (lang === 'ja') return n + '分'; if (lang === 'zh') return n + '分钟'; return n + ' min'; }
  function rand4() { var A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = ''; for (var i = 0; i < 4; i++) s += A.charAt(Math.floor(Math.random() * A.length)); return s; }

  var ICO = {
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    ext: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg>',
    kakao: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 3.6c-4.9 0-8.9 3.1-8.9 7 0 2.5 1.7 4.7 4.2 6l-1 3.6c-.1.4.3.7.7.5l4.2-2.7c.3 0 .5.1.8.1 4.9 0 8.9-3.1 8.9-7.1s-4-7-8.9-7z"/></svg>'
  };

  var DOW_KO = ['일', '월', '화', '수', '목', '금', '토'];
  var DOW_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var DOW_JA = ['日', '月', '火', '水', '木', '金', '土'];
  var DOW_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  var MON_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MON_ES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

  /* ---------------- state ---------------- */
  var lang = 'ko';
  var filter = 'all';
  var boardFilter = 'all';
  var boardPost = null;          // current board post id (detail sheet)
  var detail = null;          // { id, date, count, gIdx, result }
  var goodsId = null;         // current goods detail id
  var csState = null;         // { rec, delivered }
  var myTab = 'bookings';
  var lookup = { ref: '', contact: '', loading: false, error: '', result: null }; // '내 신청' 실시간 상태 조회 (public_lookup)
  var openFaq = { 0: true };
  var openOverlay = null;
  var lastFocus = null;
  var toastTimer = null;

  /* ---------------- storage ---------------- */
  function lsGet(k, fb) { try { var v = window.localStorage.getItem(k); return v === null ? fb : v; } catch (e) { return fb; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function ssGet(k, fb) { try { var v = window.sessionStorage.getItem(k); return v === null ? fb : v; } catch (e) { return fb; } }
  function ssSet(k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) {} }

  function listRecords(prefix) {
    var out = [];
    try {
      for (var i = 0; i < window.localStorage.length; i++) {
        var k = window.localStorage.key(i);
        if (k && k.indexOf(prefix) === 0) {
          try {
            var v = JSON.parse(window.localStorage.getItem(k));
            if (v && v.id) out.push(v);
          } catch (e) {}
        }
      }
    } catch (e) {}
    out.sort(function (a, b) { return String(b.createdAt || '').localeCompare(String(a.createdAt || '')); });
    return out;
  }
  function recordExists(id) {
    try {
      return window.localStorage.getItem('tvi.booking.' + id) !== null ||
        window.localStorage.getItem('tvi.inquiry.' + id) !== null ||
        window.localStorage.getItem('tvi.voucher.' + id) !== null ||
        window.localStorage.getItem('tvi.cs.' + id) !== null;
    } catch (e) { return false; }
  }
  function yymmdd(d) { return String(d.getFullYear()).slice(2) + pad2(d.getMonth() + 1) + pad2(d.getDate()); }
  function makeId(prefix, stamp) {
    var id = prefix + '-' + stamp + '-100';
    for (var i = 0; i < 30; i++) {
      id = prefix + '-' + stamp + '-' + Math.floor(100 + Math.random() * 900);
      if (!recordExists(id)) break;
    }
    return id;
  }

  /* ---------------- i18n ---------------- */
  function t(key) {
    var L = STR[lang] || STR.ko;
    if (L && Object.prototype.hasOwnProperty.call(L, key)) return L[key];
    if (Object.prototype.hasOwnProperty.call(STR.ko, key)) return STR.ko[key];
    return key;
  }
  function prodById(id) {
    for (var i = 0; i < DATA.length; i++) if (DATA[i].id === id) return DATA[i];
    return null;
  }
  function pl(p) { return p.i18n[lang] || p.i18n.ko; }

  function fmtDate(iso) {
    if (!iso) return '';
    var pr = String(iso).split('-');
    if (pr.length < 3) return iso;
    var y = +pr[0], m = +pr[1], d = +pr[2];
    var dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    if (isNaN(dow)) return iso;
    if (lang === 'en') return DOW_EN[dow] + ' ' + d + ' ' + MON_EN[m - 1] + ' ' + y;
    if (lang === 'es') return DOW_ES[dow] + ' ' + d + ' ' + MON_ES[m - 1] + ' ' + y;
    if (lang === 'ja') return y + '年' + m + '月' + d + '日（' + DOW_JA[dow] + '）';
    return y + '.' + pad2(m) + '.' + pad2(d) + ' (' + DOW_KO[dow] + ')';
  }
  /* Long UI date for the voucher form / pickers: EN 'Dec 30, 2026 (Wed)' · KO '2026.12.30 (수)' × JA · ZH · ES */
  function fmtDateLong(iso) {
    if (!iso) return '';
    var pr = String(iso).split('-');
    if (pr.length < 3) return iso;
    var d = new Date(Date.UTC(+pr[0], +pr[1] - 1, +pr[2]));
    if (isNaN(d.getTime())) return iso;
    if (lang === 'ko') return fmtDate(iso);
    try {
      var loc = lang === 'ja' ? 'ja-JP' : lang === 'zh' ? 'zh-CN' : lang === 'es' ? 'es-ES' : 'en-US';
      var df = new Intl.DateTimeFormat(loc, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
      var wf = new Intl.DateTimeFormat(loc, { weekday: 'short', timeZone: 'UTC' });
      return df.format(d) + ' (' + wf.format(d) + ')';
    } catch (e) { return fmtDate(iso); }
  }
  function datePlaceholder() { return lang === 'ko' ? '연도-월-일' : 'YYYY-MM-DD'; }
  function money(n) {
    var s = Number(n || 0).toLocaleString('en-US');
    if (lang === 'en') return 'KRW ' + s;
    if (lang === 'es') return 'KRW ' + s.replace(/,/g, '.');
    if (lang === 'ja') return s + 'ウォン';
    return s + '원';
  }
  function ppl(n) {
    if (lang === 'en') return n + (n === 1 ? ' person' : ' people');
    if (lang === 'es') return n + (n === 1 ? ' persona' : ' personas');
    if (lang === 'ja') return n + '名';
    return n + '명';
  }
  function fmtStamp(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var y = d.getFullYear(), m = d.getMonth() + 1, dd = d.getDate(), hh = pad2(d.getHours()), mi = pad2(d.getMinutes());
    if (lang === 'en') return dd + ' ' + MON_EN[m - 1] + ' ' + y + ', ' + hh + ':' + mi;
    if (lang === 'es') return dd + ' ' + MON_ES[m - 1] + ' ' + y + ', ' + hh + ':' + mi;
    if (lang === 'ja') return y + '/' + m + '/' + dd + ' ' + hh + ':' + mi;
    return y + '.' + pad2(m) + '.' + pad2(dd) + ' ' + hh + ':' + mi;
  }

  function applyI18n() {
    var root = document.documentElement;
    root.lang = lang;
    root.setAttribute('data-lang', lang);
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
    $$('[data-lang-btn]').forEach(function (b) {
      var on = b.getAttribute('data-lang-btn') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var sel = $('#csCat');
    if (sel) {
      var cur = sel.value || '0';
      sel.innerHTML = [0, 1, 2, 3, 4].map(function (i) {
        return '<option value="' + i + '">' + esc(t('cs.cat' + i)) + '</option>';
      }).join('');
      sel.value = cur;
      if (sel.value !== cur) sel.value = '0';
    }
  }

  function setLang(l) {
    if (!STR[l] || l === lang) return;
    lang = l;
    lsSet('tvi.lang', l);
    applyI18n();
    renderCards();
    renderGoods();
    renderFaq();
    renderBoard();
    renderPartners();
    renderCsRecent();
    updateBadges();
    if (openOverlay === $('#overlayMy')) renderMy();
    if (openOverlay === $('#overlayVoucher')) renderVoucher();
    if (openOverlay === $('#overlayGoods')) renderGoodsDetail();
    if (openOverlay === $('#overlayBoard') && boardPost) renderBoardDetail();
    if (detail && detail.result) renderFormResult();
    renderCsResult();
    if (heroSoundPaint) heroSoundPaint();
  }

  /* ---------------- catalog ---------------- */
  function setFilter(f) {
    if (['all', 'kfood', 'myeongin', 'vip', 'wellness'].indexOf(f) < 0) f = 'all';
    filter = f;
    ssSet('tvi.tab', f);
    $$('.tab').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-filter') === f ? 'true' : 'false');
    });
    renderCards();
  }

  function renderCards() {
    var wrap = $('#cards');
    if (!wrap) return;
    var list = DATA.filter(function (p) { return filter === 'all' || p.cat === filter; });
    if (!list.length) {
      wrap.innerHTML = '<p class="empty">' + esc(t('catalog.empty')) + '</p>';
      return;
    }
    wrap.innerHTML = list.map(function (p) {
      var L = pl(p);
      return '<button type="button" class="card" data-product="' + p.id + '">' +
        '<div class="card-media">' +
          '<img src="' + (p.cardImg || p.img) + '" alt="' + esc(L.imgAlt) + '" loading="lazy">' +
          '<span class="card-badge' + (p.badgeGold ? ' gold' : '') + '">' + esc(L.badge) + '</span>' +
        '</div>' +
        '<div class="card-body">' +
          '<span class="card-cat">' + esc(L.sub) + '</span>' +
          '<h3 class="card-title">' + esc(L.title) + '</h3>' +
          '<p class="card-sum">' + esc(L.summary) + '</p>' +
          '<ul class="card-facts">' + L.facts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
          '<div class="card-foot">' +
            '<span class="card-price">' + esc(L.price) + '</span>' +
            '<span class="card-cta">' + esc(L.cta) + ' ' + ICO.arrow + '</span>' +
          '</div>' +
        '</div>' +
      '</button>';
    }).join('');
  }

  /* ---------------- official goods ---------------- */
  function goodById(id) {
    for (var i = 0; i < GOODS.length; i++) if (GOODS[i].id === id) return GOODS[i];
    return null;
  }
  function gl(g) { return g.i18n[lang] || g.i18n.ko; }
  function goodsMailHref(L) {
    var subject = t('goods.mailSubject') + ' — ' + L.name;
    var body = t('goods.mailBody').replace('{item}', L.name + ' (' + L.cat + ')');
    return 'mailto:' + DESK_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  function renderGoods() {
    var wrap = $('#goodsGrid');
    if (!wrap) return;
    wrap.innerHTML = GOODS.map(function (g) {
      var L = gl(g);
      return '<button type="button" class="goods-card" data-goods="' + esc(g.id) + '">' +
        '<div class="goods-media"><img src="' + esc(g.img) + '" alt="' + esc(L.alt) + '" width="960" height="540" loading="lazy"></div>' +
        '<div class="goods-body">' +
          '<span class="goods-cat">' + esc(L.cat) + '</span>' +
          '<h3 class="goods-name">' + esc(L.name) + '</h3>' +
          '<p class="goods-desc">' + esc(L.desc) + '</p>' +
          '<div class="goods-foot">' +
            '<span class="goods-tag">' + esc(t('goods.tag')) + '</span>' +
            '<span class="goods-more">' + esc(t('goods.cta')) + ' ' + ICO.arrow + '</span>' +
          '</div>' +
        '</div>' +
      '</button>';
    }).join('');
  }
  function renderGoodsDetail() {
    var g = goodById(goodsId);
    if (!g) return;
    var L = gl(g);
    var kicker = $('#goodsKicker'), heading = $('#goodsHeading'), body = $('#goodsBody');
    if (kicker) kicker.textContent = L.cat;
    if (heading) heading.textContent = L.name;
    if (!body) return;
    var rows = (L.specs || []).map(function (r) {
      return '<div class="fact-row"><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    }).join('');
    body.innerHTML = '<div class="sheet-body-inner">' +
      '<div class="g-stage"><img src="' + esc(g.img) + '" alt="' + esc(L.alt) + '"></div>' +
      '<p class="g-desc">' + esc(L.desc) + '</p>' +
      '<section class="d-sec"><h3 class="d-sec-title">' + esc(t('goods.specTitle')) + '</h3>' +
        '<dl class="fact-grid">' + rows + '</dl></section>' +
      '<div class="note g-note">' + esc(t('goods.notice')) + '</div>' +
      '<div class="g-actions">' +
        '<a class="btn btn-kakao" href="' + esc(KAKAO_URL) + '" target="_blank" rel="noopener">' + ICO.kakao + esc(t('goods.kakaoBtn')) + '</a>' +
        '<a class="btn btn-primary" href="' + esc(goodsMailHref(L)) + '">' + ICO.mail + esc(t('goods.mailBtn')) + '</a>' +
      '</div>' +
    '</div>';
    body.scrollTop = 0;
  }
  function openGoods(id) {
    if (!goodById(id)) return;
    goodsId = id;
    renderGoodsDetail();
    openSheet('goods');
  }

  /* ---------------- board (#board) ---------------- */
  function boardById(id) {
    for (var i = 0; i < BOARD.length; i++) if (BOARD[i].id === id) return BOARD[i];
    return null;
  }
  function boardTagKey(type) {
    return type === 'review' ? 'board.typeReview' : type === 'info' ? 'board.typeInfo' : 'board.typeNotice';
  }
  function renderBoard() {
    var box = $('#boardList');
    if (!box) return;
    var list = BOARD.filter(function (p) { return boardFilter === 'all' || p.type === boardFilter; });
    if (!list.length) {
      box.innerHTML = '<p class="empty">' + esc(t('board.empty')) + '</p>';
      return;
    }
    box.innerHTML = list.map(function (p) {
      var L = p.i18n[lang] || p.i18n.ko;
      return '<button type="button" class="board-row' + (p.link ? ' has-link' : '') + '" data-post="' + esc(p.id) + '">' +
        '<span class="board-tag tag-' + esc(p.type) + '">' + esc(t(boardTagKey(p.type))) + '</span>' +
        '<span class="board-main">' +
          '<strong class="board-row-title">' + esc(L.title) + '</strong>' +
          '<span class="board-ex">' + esc(L.excerpt) + '</span>' +
        '</span>' +
        '<span class="board-side">' +
          '<time class="board-date">' + esc(fmtDate(p.date)) + '</time>' +
          '<span class="board-more">' + esc(t('board.readMore')) + ' ' + ICO.arrow + '</span>' +
        '</span>' +
      '</button>';
    }).join('');
  }
  function setBoardFilter(f) {
    if (['all', 'notice', 'review', 'info'].indexOf(f) < 0) f = 'all';
    boardFilter = f;
    $$('[data-btab]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-btab') === f ? 'true' : 'false');
    });
    renderBoard();
  }
  function renderBoardDetail() {
    var p = boardPost ? boardById(boardPost) : null;
    if (!p) return;
    var L = p.i18n[lang] || p.i18n.ko;
    var kicker = $('#boardKicker'), heading = $('#boardHeading'), body = $('#boardBody');
    if (kicker) kicker.textContent = t(boardTagKey(p.type)) + ' · ' + fmtDate(p.date);
    if (heading) heading.textContent = L.title;
    if (!body) return;
    var paras = (L.body || []).map(function (x) { return '<p class="bp-p">' + esc(x) + '</p>'; }).join('');
    var linkHtml = '';
    if (p.link) {
      linkHtml = '<section class="d-sec"><h3 class="d-sec-title">' + esc(t('board.related')) + '</h3>' +
        '<a class="link-card" href="' + esc(p.link) + '" target="_blank" rel="noopener">' +
          '<span><strong>' + esc(t(p.linkTitleKey || 'board.linkCardTitle')) + '</strong><span>' + esc(t(p.linkSubKey || 'board.linkCardSub')) + '</span></span>' +
          '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></section>';
    }
    body.innerHTML = '<div class="sheet-body-inner bp">' +
      '<div class="bp-meta"><span class="board-tag tag-' + esc(p.type) + '">' + esc(t(boardTagKey(p.type))) + '</span><time class="bp-date">' + esc(fmtDate(p.date)) + '</time></div>' +
      '<h3 class="d-title">' + esc(L.title) + '</h3>' +
      '<div class="bp-body">' + paras + '</div>' + linkHtml +
      '<div class="bp-actions"><button type="button" class="btn btn-primary" data-act="board-inquire">' +
        ICO.arrow + esc(t('board.inquiry')) + '</button></div>' +
    '</div>';
    body.scrollTop = 0;
  }
  function openBoard(id) {
    if (!boardById(id)) return;
    boardPost = id;
    renderBoardDetail();
    openSheet('board');
  }
  function scrollToInquiry() {
    closeSheet();
    window.setTimeout(function () {
      var el = document.getElementById('support');
      if (el) { try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err) { el.scrollIntoView(); } }
      var f = $('#csForm input[name="title"]');
      if (f) { try { f.focus({ preventScroll: true }); } catch (err2) { try { f.focus(); } catch (err3) {} } }
    }, 120);
  }

  /* ---------------- hotel partner chains + lightbox (#hotels) ---------------- */
  function chainById(id) {
    for (var i = 0; i < HOTEL_CHAINS.length; i++) if (HOTEL_CHAINS[i].id === id) return HOTEL_CHAINS[i];
    return null;
  }
  function renderPartners() {
    var wrap = $('#partnerGrid');
    if (!wrap) return;
    wrap.innerHTML = HOTEL_CHAINS.map(function (c) {
      var d = c.desc[lang] || c.desc.ko;
      return '<li><button type="button" class="hp-card" data-partner="' + esc(c.id) + '" aria-label="' + esc(c.name + ' — ' + t('hotels.zoomHint')) + '">' +
        '<span class="hp-media"><img src="' + esc(c.img) + '" alt="' + esc(c.name) + '" width="1400" height="700" loading="lazy"></span>' +
        '<span class="hp-body"><strong>' + esc(c.name) + '</strong><span>' + esc(d) + '</span></span>' +
      '</button></li>';
    }).join('');
  }
  function openLightbox(id) {
    var c = chainById(id);
    if (!c) return;
    var img = $('#lbImg'), cap = $('#lbCap');
    if (img) { img.src = c.img; img.alt = c.name; }
    if (cap) cap.textContent = c.name + ' — ' + (c.desc[lang] || c.desc.ko);
    openSheet('image');
  }

  /* ---------------- hero background music (40s loop) + sound toggle ---------------- */
  var heroSoundPaint = null;
  function initHeroSound() {
    var audio = document.getElementById('heroBgm');
    var btn = document.getElementById('heroSound');
    if (!audio || !btn) return;
    var lbl = btn.querySelector('.hs-label');
    function paint() {
      var on = !audio.paused && !audio.ended;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      var text = t(on ? 'hero.soundOff' : 'hero.soundOn');
      if (lbl) lbl.textContent = text;
      btn.setAttribute('aria-label', text);
    }
    heroSoundPaint = paint;
    btn.addEventListener('click', function () {
      if (audio.paused) {
        try { audio.volume = 0.55; } catch (e) {}
        var p = audio.play();
        if (p && p.catch) p.catch(function () { paint(); });
      } else {
        audio.pause();
      }
      paint();
    });
    audio.addEventListener('play', paint);
    audio.addEventListener('pause', paint);
    audio.addEventListener('ended', paint);
    paint();
  }
  function pauseHeroBgm() {
    var a = document.getElementById('heroBgm');
    if (a && !a.paused) { try { a.pause(); } catch (e) {} }
    if (heroSoundPaint) heroSoundPaint();
  }

  /* ---------------- floating official channels bar (follows scroll) ---------------- */
  function initSnsFloat() {
    var bar = document.getElementById('snsFloat');
    if (!bar) return;
    var toggle = bar.querySelector('.fs-toggle');
    function setOpen(open) {
      bar.classList.toggle('is-open', open);
      if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    if (toggle) {
      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        setOpen(!bar.classList.contains('is-open'));
      });
    }
    document.addEventListener('click', function (e) {
      if (!bar.classList.contains('is-open')) return;
      if (e.target && bar.contains(e.target)) return;
      setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && bar.classList.contains('is-open')) setOpen(false);
    });
    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      bar.classList.toggle('is-scrolled', y > 260);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- videos: poster + click-to-play YouTube embed (sound on) ---------------- */
  function initVideos() {
    var inline = /^https?:$/.test(window.location.protocol);
    $$('.vframe[data-video]').forEach(function (f) {
      var id = f.getAttribute('data-video');
      if (!id) return;
      var trigger = f.querySelector('.vplay');
      if (!trigger) return;
      trigger.addEventListener('click', function (e) {
        if (!inline) return; /* mini-app / file context: keep the anchor behaviour */
        e.preventDefault();
        if (f.querySelector('iframe')) return;
        pauseHeroBgm();
        var ifr = document.createElement('iframe');
        ifr.className = 'viframe';
        var q = 'autoplay=1&rel=0&playsinline=1&modestbranding=1&controls=1&enablejsapi=1';
        try { q += '&origin=' + encodeURIComponent(window.location.origin); } catch (er) {}
        ifr.setAttribute('src', 'https://www.youtube-nocookie.com/embed/' + id + '?' + q);
        ifr.setAttribute('title', 'tvi트비 YouTube');
        ifr.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        ifr.setAttribute('allowfullscreen', '');
        ifr.setAttribute('loading', 'eager');
        ifr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        f.appendChild(ifr);
        f.classList.add('vf-loaded');
      });
    });
  }

  /* ---------------- FAQ ---------------- */
  function renderFaq() {
    var box = $('#faqList');
    if (!box) return;
    box.innerHTML = FAQ.map(function (item, i) {
      var open = !!openFaq[i];
      var q = item.q[lang] || item.q.ko, a = item.a[lang] || item.a.ko;
      return '<div class="faq-item' + (open ? ' open' : '') + '" data-faq="' + i + '">' +
        '<button type="button" class="faq-q" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="faq-a-' + i + '">' +
          '<span>' + esc(q) + '</span>' + ICO.plus +
        '</button>' +
        '<div class="faq-a" id="faq-a-' + i + '"><div class="faq-a-in"><p>' + esc(a) + '</p></div></div>' +
      '</div>';
    }).join('');
  }

  /* ---------------- detail sheet ---------------- */
  function openDetail(id) {
    var p = prodById(id);
    if (!p) return;
    detail = { id: id, date: p.type === 'booking' ? DATES[0] : '', time: '', count: 1, gIdx: 0, result: null, course: 0 };
    renderDetail();
    openSheet('detail');
  }

  function buildFormHtml(p, L) {
    var isBook = p.type === 'booking';
    var maxN = isBook ? HARIM_MAX : INQ_MAX, minN = isBook ? HARIM_MIN : 1;
    var stepper = '<div class="stepper">' +
      '<button type="button" data-step="-1"' + (detail.count <= minN ? ' disabled' : '') + '>−</button>' +
      '<output id="dCount" aria-live="polite">' + detail.count + '</output>' +
      '<button type="button" data-step="1"' + (detail.count >= maxN ? ' disabled' : '') + '>+</button>' +
      '</div>';
    var countField = '<div class="field"><span class="field-label">' + esc(L.countLabel) + '</span>' + stepper + '</div>';
    var html = '<form id="dForm" class="form" novalidate>';

    if (isBook) {
      html += '<div class="field"><span class="field-label">' + esc(L.dateLabel) + '</span>' +
        '<div class="dates" role="group" aria-label="' + esc(L.dateLabel) + '">' +
          DATES.map(function (d) {
            return '<button type="button" class="date-chip" data-date="' + d + '" aria-pressed="' + (d === detail.date ? 'true' : 'false') + '">' + esc(fmtDate(d)) + '</button>';
          }).join('') +
        '</div><span class="field-err" data-err="date"></span></div>' + countField;
    } else {
      html += '<div class="form-row">' +
        '<label class="field"><span class="field-label">' + esc(t('d.wishDateLabel')) + '</span>' +
          '<input class="input" type="date" name="wishDate" min="2026-12-28"></label>' +
        countField + '</div>';
    }

    var nameField = '<label class="field"><span class="field-label">' + esc(L.nameLabel) + ' <span class="req">' + esc(t('common.required')) + '</span></span>' +
      '<input class="input" name="name" type="text" maxlength="40" autocomplete="name"><span class="field-err" data-err="name"></span></label>';
    var phoneField = '<label class="field"><span class="field-label">' + esc(isBook ? L.phoneLabel : L.contactLabel) + ' <span class="req">' + esc(t('common.required')) + '</span></span>' +
      '<input class="input" name="phone" type="' + (isBook ? 'tel' : 'text') + '" inputmode="' + (isBook ? 'tel' : 'text') + '" maxlength="80" autocomplete="' + (isBook ? 'tel' : 'on') + '" placeholder="' + (isBook ? '+1 555 000 0000' : esc(t('cs.contactPh'))) + '"><span class="field-err" data-err="phone"></span></label>';
    html += '<div class="form-row">' + nameField + phoneField + '</div>';

    var emailField = '<label class="field"><span class="field-label">' + esc(L.emailLabel) + '</span>' +
      '<input class="input" name="email" type="email" inputmode="email" maxlength="80" autocomplete="email"><span class="field-err" data-err="email"></span></label>';

    if (isBook) {
      var grade = '<label class="field"><span class="field-label">' + esc(L.gradeLabel) + '</span>' +
        '<select class="select" name="grade"><option value="">' + esc(L.gradeOpt) + '</option>' +
        (L.grades || []).map(function (g, i) { return '<option value="' + i + '">' + esc(g) + '</option>'; }).join('') +
        '</select></label>';
      html += '<div class="form-row">' + emailField + grade + '</div>';
    } else {
      var extra = '<label class="field"><span class="field-label">' + esc(L.extraLabel) + '</span>' +
        '<select class="select" name="extra"><option value="">' + esc(t('d.chooseOpt')) + '</option>' +
        (L.extraOpts || []).map(function (o, i) { return '<option value="' + i + '">' + esc(o) + '</option>'; }).join('') +
        '</select></label>';
      html += '<div class="form-row">' + emailField + extra + '</div>';
      if (p.id === 'vip') {
        html += '<label class="field"><span class="field-label">' + esc(L.affilLabel) + '</span>' +
          '<input class="input" name="affil" type="text" maxlength="80" placeholder="' + esc(L.affilPh) + '"></label>';
      }
    }

    html += '<label class="field"><span class="field-label">' + esc(L.noteLabel) + (isBook ? '' : ' <span class="req">' + esc(t('common.required')) + '</span>') + '</span>' +
      '<textarea class="textarea" name="note" maxlength="800" placeholder="' + esc(L.notePh) + '"></textarea><span class="field-err" data-err="note"></span></label>';

    if (isBook) {
      html += '<div class="total-box" id="dTotalBox" aria-live="polite"><div><span class="tb-label">' + esc(t('d.totalLabel')) + '</span><span class="tb-formula" id="dTotalFormula"></span><span class="tb-usd" id="dTotalUsd"></span></div><span class="tb-val" id="dTotalVal"></span></div>';
    }
    html += '<div class="form-actions"><button type="submit" class="btn btn-primary btn-block">' + esc(L.submitLabel) + '</button></div>';
    html += '<p class="pay-note">' + esc(t('d.payNote')) + '</p>';
    html += '<p class="payline"><span class="pay-label">' + esc(t('d.payMethodsLabel')) + '</span><span class="pay-val">' + esc(t('d.payMethods')) + '</span></p>';
    html += '</form>';
    return html;
  }

  function renderDetail() {
    if (!detail) return;
    var p = prodById(detail.id), L = pl(p);
    $('#detailKicker').textContent = L.sub;
    $('#detailHeading').textContent = L.title;
    if (p.type === 'voucher') { renderVoucherDetail(p, L); return; }

    var g = L.gallery || [];
    var i0 = Math.max(0, Math.min(g.length - 1, detail.gIdx));
    var galHtml = '';
    if (g.length) {
      galHtml = '<div class="d-stage"><img id="dStageImg" src="' + esc(g[i0][0]) + '" alt="' + esc(g[i0][1]) + '"></div>' +
        '<p class="d-caption" id="dCap">' + esc(g[i0][1]) + '</p>' +
        (g.length > 1 ? '<div class="d-thumbs">' + g.map(function (it, i) {
          return '<button type="button" class="d-thumb' + (i === i0 ? ' on' : '') + '" data-gidx="' + i + '" aria-pressed="' + (i === i0 ? 'true' : 'false') + '" aria-label="' + esc(it[1]) + '">' +
            '<img src="' + esc(it[0]) + '" alt="" loading="lazy"></button>';
        }).join('') + '</div>' : '');
    }

    var facts = '<dl class="fact-grid">' + (L.factsDetail || []).map(function (r) {
      return '<div class="fact-row"><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    }).join('') + '</dl>';

    var itin = '<ol class="timeline">' + (L.itinerary || []).map(function (r) {
      return '<li class="tl"><span class="tl-time">' + esc(r[0]) + '</span>' +
        '<p class="tl-title">' + esc(r[1]) + '</p>' +
        (r[2] ? '<p class="tl-desc">' + esc(r[2]) + '</p>' : '') + '</li>';
    }).join('') + '</ol>';

    var inc = '<div class="inc-grid">' +
      '<div class="inc-col"><h3>' + esc(L.inclTitle) + '</h3><ul class="inc-list inc">' +
        (L.included || []).map(function (x) { return '<li>' + ICO.check + '<span>' + esc(x) + '</span></li>'; }).join('') +
      '</ul></div>' +
      '<div class="inc-col"><h3>' + esc(L.excTitle) + '</h3><ul class="inc-list exc">' +
        (L.excluded || []).map(function (x) { return '<li>' + ICO.minus + '<span>' + esc(x) + '</span></li>'; }).join('') +
      '</ul></div></div>';

    var pol = '<ul class="policy-list">' + (L.policy || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';

    var html = galHtml +
      '<div class="d-head">' +
        '<p class="d-cat">' + esc(L.sub) + '</p>' +
        '<h2 class="d-title">' + esc(L.title) + '</h2>' +
        '<p class="d-intro">' + esc(L.intro) + '</p>' +
        '<div class="note">' + esc(L.notice) + '</div>' +
        (L.noticeBox ? '<p class="pillline">' + ICO.check + '<span>' + esc(L.noticeBox) + '</span></p>' : '') +
      '</div>' +
      '<section class="d-sec"><h3 class="d-sec-title">' + esc(L.factsTitle) + '</h3>' + facts + '</section>' +
      '<section class="d-sec"><h3 class="d-sec-title">' + esc(L.itinTitle) + (L.itinSub ? '<small>' + esc(L.itinSub) + '</small>' : '') + '</h3>' + itin + '</section>' +
      '<section class="d-sec">' + inc + '</section>' +
      '<section class="d-sec"><h3 class="d-sec-title">' + esc(L.policyTitle) + '</h3>' + pol + '</section>' +
      '<section class="d-sec" id="dFormSec"><div class="form-card">' +
        '<div class="fc-head"><h3>' + esc(L.formTitle) + '</h3><span class="chip-ok">' + esc(t('d.formBadge')) + '</span></div>' +
        '<div id="formResult"></div>' +
        buildFormHtml(p, L) +
      '</div></section>';

    var body = $('#detailBody');
    body.innerHTML = '<div class="sheet-body-inner">' + html + '</div>';
    body.scrollTop = 0;
    updateTotal(false);
    renderFormResult();
  }

  function updateGallery() {
    if (!detail) return;
    var p = prodById(detail.id), L = pl(p), g = L.gallery || [];
    var i = Math.max(0, Math.min(g.length - 1, detail.gIdx));
    var img = $('#dStageImg');
    if (img && g[i]) { img.src = g[i][0]; img.alt = g[i][1]; }
    var cap = $('#dCap');
    if (cap && g[i]) cap.textContent = g[i][1];
    $$('.d-thumb', $('#detailBody')).forEach(function (b) {
      var on = +b.getAttribute('data-gidx') === i;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function updateTotal(animate) {
    if (!detail) return;
    var p = prodById(detail.id);
    if (!p) return;
    if (p.type === 'voucher') { updateVoucherTotal(animate); return; }
    if (p.type !== 'booking') return;
    var total = PRICE_HARIM * detail.count;
    var val = $('#dTotalVal'), formula = $('#dTotalFormula'), usd = $('#dTotalUsd'), box = $('#dTotalBox');
    if (val) val.textContent = money(total);
    if (formula) formula.textContent = money(PRICE_HARIM) + ' × ' + ppl(detail.count);
    if (usd) usd.textContent = '≈ USD $' + (85 * detail.count) + '–' + (90 * detail.count) + ' · ' + t('d.indicative');
    if (box && animate) {
      box.classList.remove('pulse');
      void box.offsetWidth;
      box.classList.add('pulse');
    }
  }

  /* ---------------- MyeongDong Mud Spa — 10% mobile voucher (B plan) ---------------- */
  function mudOff(price) { return Math.round(price * 0.9); }

  function buildMudMenuHtml(p, L) {
    var html = '';
    for (var c = 0; c < L.menuCats.length; c++) {
      html += '<div class="mud-cat"><div class="mud-cat-head"><h4>' + esc(L.menuCats[c]) + '</h4>' + (c === 0 ? '<span class="mud-women">' + esc(L.womenOnly) + '</span>' : '') + '</div><ul class="mud-items">';
      p.menu.forEach(function (m, i) {
        if (m.cat !== c) return;
        html += '<li class="mud-item"><div class="mi-main"><span class="mi-name">' + esc(L.menuItems[i]) + ' <small>· ' + esc(durText(m.dur)) + '</small></span>' +
          (L.menuNotes[i] ? '<span class="mi-note">' + esc(L.menuNotes[i]) + '</span>' : '') + '</div>' +
          '<span class="mi-price"><s>' + esc(won(m.price)) + '</s><strong>' + esc(won(mudOff(m.price))) + '</strong></span></li>';
      });
      html += '</ul></div>';
    }
    return '<div class="mud-menu">' + html + '<p class="mud-fine">' + esc(L.priceNote) + '</p></div>';
  }

  function buildVoucherFormHtml(p, L) {
    var opts = '';
    for (var c = 0; c < L.menuCats.length; c++) {
      opts += '<optgroup label="' + esc(L.menuCats[c]) + '">';
      p.menu.forEach(function (m, i) {
        if (m.cat !== c) return;
        opts += '<option value="' + i + '"' + (detail.course === i ? ' selected' : '') + '>' + esc(L.menuItems[i] + ' · ' + durText(m.dur) + ' · ' + won(mudOff(m.price))) + '</option>';
      });
      opts += '</optgroup>';
    }
    var stepper = '<div class="stepper">' +
      '<button type="button" data-step="-1"' + (detail.count <= 1 ? ' disabled' : '') + '>−</button>' +
      '<output id="dCount" aria-live="polite">' + detail.count + '</output>' +
      '<button type="button" data-step="1"' + (detail.count >= 10 ? ' disabled' : '') + '>+</button>' +
      '</div>';
    /* Preferred time — MyeongDong Mud hours 09:00–22:30 · 30-minute slots 09:00–21:00 */
    var timeOpts = '<option value="">' + esc(L.timePh || 'Select a time') + '</option>';
    for (var th = 9; th <= 21; th++) {
      for (var tm = 0; tm < 60; tm += 30) {
        if (th === 21 && tm > 0) continue;
        var tv = pad2(th) + ':' + pad2(tm);
        timeOpts += '<option value="' + tv + '"' + (detail.time === tv ? ' selected' : '') + '>' + tv + '</option>';
      }
    }
    /* The native date input is transparent over a display layer so the browser-locale placeholder
       (e.g. Korean '연도-월-일' in EN mode) never shows; the layer shows YYYY-MM-DD or the localized long date. */
    var dateTxt = detail.date ? fmtDateLong(detail.date) : datePlaceholder();
    return '<form id="vForm" class="form" novalidate>' +
      '<label class="field"><span class="field-label">' + esc(L.courseLabel) + '</span>' +
        '<select class="select" name="course" id="vCourse">' + opts + '</select><span class="field-err" data-err="course"></span></label>' +
      '<div class="form-row form-row-3">' +
        '<div class="field"><label class="field-label" for="vDate">' + esc(L.dateLabel) + ' <span class="req">' + esc(t('common.required')) + '</span></label>' +
          '<span class="date-field' + (detail.date ? '' : ' is-empty') + '" id="vDateField">' +
            '<input class="date-native" type="date" name="vdate" id="vDate" min="' + todayIso() + '" value="' + esc(detail.date || '') + '" aria-label="' + esc(L.dateLabel) + '">' +
            '<span class="date-text" id="vDateText" aria-hidden="true">' + esc(dateTxt) + '</span>' +
            '<span class="date-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg></span>' +
          '</span><span class="field-err" data-err="vdate"></span></div>' +
        '<label class="field"><span class="field-label">' + esc(L.timeLabel) + ' <span class="req">' + esc(t('common.required')) + '</span></span>' +
          '<select class="select" name="vtime" id="vTime">' + timeOpts + '</select><span class="field-err" data-err="vtime"></span></label>' +
        '<div class="field"><span class="field-label">' + esc(L.countLabel) + '</span>' + stepper + '</div>' +
      '</div>' +
      '<p class="field-note" id="vTimeNote">' + esc(L.timeNote || '') + '</p>' +
      '<div class="form-row">' +
        '<label class="field"><span class="field-label">' + esc(L.nameLabel) + ' <span class="req">' + esc(t('common.required')) + '</span></span>' +
          '<input class="input" name="name" type="text" maxlength="40" autocomplete="name"><span class="field-err" data-err="name"></span></label>' +
        '<label class="field"><span class="field-label">' + esc(L.contactLabel) + ' <span class="req">' + esc(t('common.required')) + '</span></span>' +
          '<input class="input" name="contact" type="text" maxlength="80" autocomplete="on" placeholder="' + esc(L.contactPh) + '"><span class="field-err" data-err="contact"></span></label>' +
      '</div>' +
      '<div class="total-box v-total" id="vTotalBox" aria-live="polite">' +
        '<div class="vt-lines">' +
          '<span class="vt-cap">' + esc(L.totalTitle) + '</span>' +
          '<span class="vt-row"><span class="tb-label">' + esc(L.totalRegular) + '</span><span class="vt-reg" id="vTotalReg"></span></span>' +
          '<span class="vt-row"><span class="tb-label">' + esc(L.totalDiscount) + '</span><span class="vt-disc" id="vTotalDisc"></span></span>' +
          '<span class="tb-formula" id="vTotalFormula"></span>' +
        '</div>' +
        '<div class="vt-pay"><span class="tb-label">' + esc(L.totalPay) + '</span><span class="tb-val" id="vTotalVal"></span></div>' +
      '</div>' +
      '<div class="form-actions"><button type="submit" class="btn btn-primary btn-block">' + esc(L.submitLabel) + '</button></div>' +
      '</form>';
  }

  function renderVoucherDetail(p, L) {
    var facts = '<dl class="fact-grid">' + (L.factsDetail || []).map(function (r) {
      return '<div class="fact-row"><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    }).join('') + '</dl>';
    var steps = '<ul class="policy-list">' + (L.howSteps || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    var html = '<div class="d-stage"><img src="' + esc(p.img) + '" alt="' + esc(L.imgAlt) + '"></div>' +
      '<div class="d-head">' +
        '<p class="d-cat">' + esc(L.sub) + '</p>' +
        '<h2 class="d-title">' + esc(L.title) + '</h2>' +
        '<p class="d-intro">' + esc(L.intro) + '</p>' +
        '<div class="note">' + esc(L.notice) + '</div>' +
        '<p class="pillline">' + ICO.check + '<span>' + esc(L.noticeBox) + '</span></p>' +
      '</div>' +
      '<section class="d-sec"><h3 class="d-sec-title">' + esc(L.priceTitle) + '<small>' + esc(L.priceSub) + '</small></h3>' + buildMudMenuHtml(p, L) + '</section>' +
      '<section class="d-sec"><h3 class="d-sec-title">' + esc(L.factsTitle) + '</h3>' + facts +
        '<div class="mud-links">' +
          '<a class="link-card" href="' + esc(p.brochure) + '" target="_blank" rel="noopener"><span><strong>' + esc(L.brochureTitle) + '</strong><span>' + esc(L.brochureSub) + '</span></span>' + ICO.ext + '</a>' +
          '<a class="btn btn-outline btn-sm mud-wa" href="https://wa.me/' + esc(p.whatsapp) + '" target="_blank" rel="noopener">' + esc(L.whatsappBtn) + '</a>' +
        '</div>' +
      '</section>' +
      '<section class="d-sec"><h3 class="d-sec-title">' + esc(L.howTitle) + '</h3>' + steps + '</section>' +
      '<section class="d-sec" id="dFormSec"><div class="form-card">' +
        '<div class="fc-head"><h3>' + esc(L.formTitle) + '</h3><span class="chip-ok">' + esc(L.formBadge) + '</span></div>' +
        '<div id="formResult"></div>' +
        buildVoucherFormHtml(p, L) +
      '</div></section>';
    var body = $('#detailBody');
    body.innerHTML = '<div class="sheet-body-inner">' + html + '</div>';
    body.scrollTop = 0;
    updateVoucherTotal(false);
    renderVoucherResult();
  }

  function updateVoucherDateText() {
    var el = $('#vDateText'), wrap = $('#vDateField');
    if (!el || !wrap) return;
    el.textContent = (detail && detail.date) ? fmtDateLong(detail.date) : datePlaceholder();
    wrap.classList.toggle('is-empty', !(detail && detail.date));
  }

  function updateVoucherTotal(animate) {
    if (!detail) return;
    var p = prodById('mudspa');
    if (!p) return;
    var L = pl(p);
    var idx = Math.max(0, Math.min(p.menu.length - 1, +detail.course || 0));
    var m = p.menu[idx];
    var reg = m.price * detail.count, pay = mudOff(m.price) * detail.count;
    var el;
    if ((el = $('#vTotalReg'))) el.textContent = won(reg);
    if ((el = $('#vTotalDisc'))) el.textContent = '−' + won(reg - pay);
    if ((el = $('#vTotalFormula'))) el.textContent = L.menuItems[idx] + ' · ' + durText(m.dur) + ' × ' + ppl(detail.count);
    if ((el = $('#vTotalVal'))) el.textContent = won(pay);
    var box = $('#vTotalBox');
    if (box && animate) { box.classList.remove('pulse'); void box.offsetWidth; box.classList.add('pulse'); }
  }

  function makeVoucherCode(now) {
    var stamp = String(now.getFullYear()) + pad2(now.getMonth() + 1) + pad2(now.getDate());
    var code = 'TVI-MUD-' + stamp + '-' + rand4();
    for (var i = 0; i < 40 && recordExists(code); i++) code = 'TVI-MUD-' + stamp + '-' + rand4();
    return code;
  }

  function handleVoucherSubmit(e) {
    e.preventDefault();
    if (!detail) return;
    var form = e.target, p = prodById('mudspa'), L = pl(p);
    clearErrs(form);
    var cIdx = parseInt(form.elements['course'].value, 10);
    if (isNaN(cIdx) || !p.menu[cIdx]) cIdx = 0;
    var vdate = form.elements['vdate'].value;
    var vtime = form.elements['vtime'] ? form.elements['vtime'].value : '';
    var name = form.elements['name'].value.trim();
    var contact = form.elements['contact'].value.trim();
    var ok = true;
    if (!vdate) { setErr(form, 'vdate', L.errDate); ok = false; }
    else if (vdate < todayIso()) { setErr(form, 'vdate', L.errDatePast); ok = false; }
    if (!vtime) { setErr(form, 'vtime', L.errTime || 'Please choose a preferred time.'); ok = false; }
    if (!name) { setErr(form, 'name', L.errName); ok = false; }
    if (!contact) { setErr(form, 'contact', L.errContact); ok = false; }
    else if (contact.indexOf('@') > -1) { if (!isEmail(contact)) { setErr(form, 'contact', L.errContact); ok = false; } }
    else if (digits(contact).length < 8) { setErr(form, 'contact', L.errContact); ok = false; }
    if (!ok) { focusFirstInvalid(form); return; }

    detail.course = cIdx;
    detail.time = vtime;
    var now = new Date();
    var code = makeVoucherCode(now);
    var m = p.menu[cIdx], reg = m.price * detail.count, pay = mudOff(m.price) * detail.count;
    var rec = {
      id: code, kind: 'voucher', product: 'mudspa', course: cIdx, date: vdate, time: vtime, count: detail.count,
      name: name, contact: contact, listTotal: reg, discount: reg - pay, total: pay,
      status: 'issued', lang: lang, createdAt: now.toISOString()
    };
    if (!lsSet('tvi.voucher.' + code, JSON.stringify(rec))) { toast('저장에 실패했습니다. / Could not save.'); return; }
    detail.result = { kind: 'voucher', rec: rec, delivered: null };
    renderVoucherResult();
    updateBadges();
    openVoucher(code);
    deliverRequest(rec).then(function (ok) {
      if (detail && detail.result && detail.result.rec && detail.result.rec.id === rec.id) detail.result.delivered = ok;
    });
  }

  function renderVoucherResult() {
    var box = $('#formResult');
    if (!box) return;
    if (!detail || !detail.result || detail.result.kind !== 'voucher') { box.innerHTML = ''; return; }
    var p = prodById('mudspa'), L = pl(p), rec = detail.result.rec;
    box.innerHTML = '<div class="success" role="status">' +
      '<span class="badge badge-ok">' + esc(L.successTitle) + '</span>' +
      '<p class="success-no">' + esc(rec.id) + '</p>' +
      '<p class="success-sum">' + esc(L.menuItems[rec.course] + ' · ' + fmtDate(rec.date) + (rec.time ? ' ' + rec.time : '') + ' · ' + ppl(rec.count) + ' · ' + won(rec.total)) + '</p>' +
      '<p class="success-body">' + esc(L.successBody) + '</p>' +
      '<div class="success-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" data-act="open-voucher" data-id="' + esc(rec.id) + '">' + esc(L.openVoucher) + '</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-act="open-my" data-tab="vouchers">' + esc(t('d.viewMy')) + '</button>' +
      '</div></div>';
  }

  /* ---- voucher overlay (mobile discount voucher card) ---- */
  var voucherId = null;
  function voucherById(code) {
    var raw = lsGet('tvi.voucher.' + code, null);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }
  function voucherWhatsappHref(rec, L) {
    var p = prodById('mudspa');
    var m = p.menu[rec.course] || p.menu[0];
    var msg = String(L.vWaTemplate || '')
      .replace('{code}', rec.id)
      .replace('{course}', L.menuItems[rec.course] + ' (' + durText(m.dur) + ')')
      .replace('{date}', rec.date)
      .replace('{time}', rec.time || '')
      .replace('{n}', String(rec.count))
      .replace('{name}', rec.name);
    return 'https://wa.me/' + p.whatsapp + '?text=' + encodeURIComponent(msg);
  }
  function renderVoucher() {
    var body = $('#voucherBody');
    if (!body) return;
    var rec = voucherId ? voucherById(voucherId) : null;
    if (!rec) { body.innerHTML = ''; return; }
    var p = prodById(rec.product) || prodById('mudspa'), L = pl(p);
    var m = p.menu[rec.course] || p.menu[0];
    var kicker = $('#voucherKicker'), heading = $('#voucherHeading');
    if (kicker) kicker.textContent = L.vKicker;
    if (heading) heading.textContent = L.vHeading;
    var instr = '';
    if (lang !== 'en' && lang !== 'ko') instr += '<p class="vi-cur">' + esc(L.vInstr) + '</p>';
    instr += '<p lang="ko">' + esc(p.instrKo) + '</p><p lang="en">' + esc(p.instrEn) + '</p>';
    var caut;
    if (lang === 'ko') caut = '<p lang="ko">' + esc(p.cautionKo) + '</p><p lang="en" class="vc-alt">' + esc(p.cautionEn) + '</p>';
    else if (lang === 'en') caut = '<p lang="en">' + esc(p.cautionEn) + '</p><p lang="ko" class="vc-alt">' + esc(p.cautionKo) + '</p>';
    else caut = '<p>' + esc(L.vCaution) + '</p><p lang="en" class="vc-alt">' + esc(p.cautionEn) + '</p><p lang="ko" class="vc-alt">' + esc(p.cautionKo) + '</p>';
    body.innerHTML = '<div class="sheet-body-inner v-wrap">' +
      '<article class="v-card" id="voucherCard">' +
        '<header class="v-top">' +
          '<div class="v-brand"><img src="assets/crest.webp" alt="" width="30" height="30"><span class="v-brand-wm">tvi<span>트비</span></span></div>' +
          '<span class="v-badge">' + esc(p.partnerBadge) + '</span>' +
        '</header>' +
        '<div class="v-venue"><p class="v-venue-en">' + esc(p.venueEn) + '</p><p class="v-venue-ko" lang="ko">' + esc(p.venueKo) + '</p></div>' +
        '<div class="v-code-wrap"><span class="v-code-lbl">' + esc(L.vCodeLabel) + '</span>' +
          '<strong class="v-code" id="vCode">' + esc(rec.id) + '</strong>' +
          '<button type="button" class="v-copy" data-act="copy-code">' + esc(L.vCopy) + '</button></div>' +
        '<dl class="v-grid">' +
          '<div><dt>' + esc(L.vCourse) + '</dt><dd>' + esc(L.menuItems[rec.course] + ' · ' + durText(m.dur)) + '</dd></div>' +
          '<div><dt>' + esc(L.vGuests) + '</dt><dd>' + esc(ppl(rec.count)) + '</dd></div>' +
          '<div><dt>' + esc(L.vDate) + '</dt><dd>' + esc(fmtDate(rec.date) + (rec.time ? ' · ' + rec.time : '')) + '</dd></div>' +
          '<div><dt>' + esc(L.vName) + '</dt><dd>' + esc(rec.name) + '</dd></div>' +
          '<div><dt>' + esc(L.vRegular) + '</dt><dd class="v-reg">' + esc(won(rec.listTotal)) + '</dd></div>' +
          '<div><dt>' + esc(L.vDiscount) + '</dt><dd class="v-disc">−' + esc(won(rec.discount)) + '</dd></div>' +
        '</dl>' +
        '<p class="v-timenote">' + esc(L.timeNote || '') + '</p>' +
        '<div class="v-pay"><span>' + esc(L.vTotal) + '</span><strong>' + esc(won(rec.total)) + '</strong></div>' +
        '<div class="v-instr">' + instr + '</div>' +
        '<div class="v-meta"><p>' + esc(p.addressLine) + '</p><p>' + esc(p.hoursLine) + '</p></div>' +
        '<p class="v-save">' + esc(L.vSaveNote) + '</p>' +
      '</article>' +
      '<div class="v-side">' +
        '<div class="v-caution"><strong>' + esc(L.vCautionTitle) + '</strong>' + caut + '</div>' +
        '<div class="v-actions">' +
          '<button type="button" class="btn btn-primary" data-act="copy-code">' + esc(L.vCopy) + '</button>' +
          '<button type="button" class="btn btn-outline" data-act="voucher-print">' + esc(L.vPrint) + '</button>' +
          '<a class="btn btn-outline" href="' + esc(voucherWhatsappHref(rec, L)) + '" target="_blank" rel="noopener">' + esc(L.vWhatsapp) + '</a>' +
          '<button type="button" class="btn btn-ghost" data-act="voucher-close">' + esc(L.vClose) + '</button>' +
        '</div>' +
      '</div>' +
    '</div>';
    body.scrollTop = 0;
  }
  function openVoucher(code) {
    if (!code || !voucherById(code)) return;
    voucherId = code;
    renderVoucher();
    openSheet('voucher');
  }
  function legacyCopy(txt) {
    try {
      var ta = document.createElement('textarea');
      ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.focus(); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      return ok;
    } catch (e2) { return false; }
  }
  function copyCodeText(txt) {
    var p = prodById('mudspa'), L = pl(p);
    function done(ok) { toast(ok ? L.vCopied : L.vCopyFail); }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { done(true); }, function () { done(legacyCopy(txt)); });
      } else { done(legacyCopy(txt)); }
    } catch (e) { done(legacyCopy(txt)); }
  }

  /* ---------------- request delivery: optional endpoint, else email hand-off ---------------- */
  function mailtoHref(subject, body) {
    return 'mailto:' + DESK_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  function productTitle(rec) {
    var p = prodById(rec.product);
    return p ? (pl(p).title || rec.product) : String(rec.product || '');
  }
  function requestSubject(rec) {
    if (rec.kind === 'cs') return 'tvi트비 · ' + rec.title + ' · ' + rec.id;
    return 'tvi트비 · ' + productTitle(rec) + ' · ' + rec.id;
  }
  function requestMessage(rec) {
    var lines = ['tvi트비 · Korea Inbound — ' + rec.id, ''];
    if (rec.kind === 'voucher') {
      var pv = prodById(rec.product) || prodById('mudspa'), Lv = pv ? pl(pv) : null;
      lines.push(t('my.product') + ': ' + (Lv ? Lv.title : rec.product));
      if (Lv && Lv.menuItems && Lv.menuItems[rec.course]) lines.push(t('my.course') + ': ' + Lv.menuItems[rec.course]);
      lines.push(t('my.date') + ': ' + fmtDate(rec.date));
      if (rec.time) lines.push((Lv && Lv.vTime ? Lv.vTime : 'Time') + ': ' + rec.time);
      lines.push(t('my.people') + ': ' + ppl(rec.count));
      lines.push(t('my.total') + ': ' + money(rec.total));
      lines.push(t('my.orderer') + ': ' + rec.name);
      lines.push(t('my.contact') + ': ' + rec.contact);
    } else if (rec.kind === 'booking') {
      var p = prodById(rec.product), L = p ? pl(p) : null;
      lines.push(t('my.product') + ': ' + (L ? L.title : rec.product));
      lines.push(t('my.date') + ': ' + fmtDate(rec.date));
      lines.push(t('my.people') + ': ' + ppl(rec.count));
      lines.push(t('my.total') + ': ' + money(rec.total) + ' (≈ USD $' + (85 * rec.count) + '–' + (90 * rec.count) + ' · ' + t('d.indicative') + ')');
      if (rec.grade !== '' && rec.grade != null && L && L.grades && L.grades[+rec.grade]) lines.push(t('my.grade') + ': ' + L.grades[+rec.grade]);
      lines.push(t('my.orderer') + ': ' + rec.name);
      lines.push(t('my.contact') + ': ' + rec.phone);
      if (rec.email) lines.push(t('my.email') + ': ' + rec.email);
      if (rec.note) lines.push(t('my.requests') + ': ' + rec.note);
    } else if (rec.kind === 'inquiry') {
      var p2 = prodById(rec.product), L2 = p2 ? pl(p2) : null;
      lines.push(t('my.product') + ': ' + (L2 ? L2.title : rec.product));
      lines.push(t('my.wishDate') + ': ' + (rec.wishDate ? fmtDate(rec.wishDate) : t('my.noneDate')));
      lines.push(t('my.people') + ': ' + ppl(rec.count));
      if (L2 && L2.extraOpts && rec.extra !== '' && rec.extra != null && L2.extraOpts[+rec.extra]) {
        lines.push(t(rec.product === 'vip' ? 'my.pay' : 'my.vtype') + ': ' + L2.extraOpts[+rec.extra]);
      }
      if (rec.affil) lines.push(t('my.affil') + ': ' + rec.affil);
      lines.push(t('my.orderer') + ': ' + rec.name);
      lines.push(t('my.contact') + ': ' + rec.contact);
      if (rec.email) lines.push(t('my.email') + ': ' + rec.email);
      if (rec.note) lines.push(t('my.requests') + ': ' + rec.note);
    } else {
      lines.push(t('my.category') + ': ' + t('cs.cat' + (rec.cat != null ? rec.cat : '4')));
      lines.push(t('my.titleL') + ': ' + rec.title);
      lines.push(t('my.contact') + ': ' + rec.contact);
      lines.push(t('my.bodyL') + ': ' + rec.body);
    }
    return lines.join('\n');
  }
  /* Payload for the Apps Script web app (apps-script/Code.gs). `type` picks the spreadsheet tab:
     voucher → 명동머드_바우처, booking / inquiry → 예약_견적신청, cs → 1대1_문의 */
  function requestPayload(rec) {
    var type = rec.kind === 'cs' ? 'cs' : rec.kind;
    var out = { type: type, ref: rec.id, kind: rec.kind, lang: lang, createdAt: rec.createdAt, _subject: requestSubject(rec), message: requestMessage(rec) };
    if (rec.kind === 'voucher') {
      var pv = prodById(rec.product) || prodById('mudspa');
      var env = (pv && pv.i18n && pv.i18n.en) || {};
      var m = (pv && pv.menu && pv.menu[rec.course]) || null;
      var courseName = (env.menuItems && env.menuItems[rec.course]) || String(rec.course);
      if (m && m.dur) courseName += ' · ' + m.dur + ' min';
      out.product = rec.product; out.course = rec.course; out.courseName = courseName;
      out.date = rec.date; out.time = rec.time || ''; out.count = rec.count; out.name = rec.name; out.contact = rec.contact;
      out.listTotal = rec.listTotal; out.discount = rec.discount; out.total = rec.total;
      if (rec.contact && rec.contact.indexOf('@') > -1) out.email = rec.contact;
    } else if (rec.kind === 'booking') {
      var p1 = prodById(rec.product), L1 = p1 ? pl(p1) : null;
      out.product = rec.product; out.productTitle = productTitle(rec); out.date = rec.date; out.count = rec.count; out.total = rec.total;
      out.name = rec.name; out.contact = rec.phone; out.note = rec.note || '';
      if (rec.grade !== '' && rec.grade != null && L1 && L1.grades && L1.grades[+rec.grade]) out.grade = L1.grades[+rec.grade];
      if (rec.email) out.email = rec.email;
    } else if (rec.kind === 'inquiry') {
      var p2 = prodById(rec.product), L2 = p2 ? pl(p2) : null;
      out.product = rec.product; out.productTitle = productTitle(rec); out.wishDate = rec.wishDate || ''; out.count = rec.count;
      if (rec.extra !== '' && rec.extra != null && L2 && L2.extraOpts && L2.extraOpts[+rec.extra]) out.extra = L2.extraOpts[+rec.extra];
      out.affil = rec.affil || ''; out.name = rec.name; out.contact = rec.contact; out.note = rec.note || '';
      if (rec.email) out.email = rec.email; else if (rec.contact && rec.contact.indexOf('@') > -1) out.email = rec.contact;
    } else {
      out.cat = rec.cat != null ? rec.cat : '4'; out.catLabel = t('cs.cat' + out.cat);
      out.title = rec.title; out.contact = rec.contact; out.body = rec.body;
      if (rec.contact && rec.contact.indexOf('@') > -1) out.email = rec.contact;
    }
    if (FORM_TOKEN) out.token = FORM_TOKEN;
    if (FORM_KEY) out.access_key = FORM_KEY;
    return out;
  }
  /* POSTs the request to FORM_ENDPOINT (Google Apps Script web app) when one is configured.
     Content-Type must be text/plain so the browser skips the CORS preflight Apps Script cannot answer;
     the body is still JSON. Resolves true only when the endpoint confirms { ok: true } — i.e. the row was written. */
  function deliverRequest(rec) {
    if (!FORM_ENDPOINT) return Promise.resolve(false);
    try {
      return fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(requestPayload(rec)),
        redirect: 'follow'
      }).then(function (r) {
        if (!r || !r.ok) return false;
        return r.text().then(function (txt) {
          try { return JSON.parse(txt).ok === true; } catch (e) { return false; }
        });
      }).catch(function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }
  function mailBtnHtml(rec) {
    return '<a class="btn btn-primary btn-sm" href="' + esc(mailtoHref(requestSubject(rec), requestMessage(rec))) + '">' + ICO.mail + esc(t('mail.btn')) + '</a>';
  }
  function kakaoBtnHtml() {
    return '<a class="btn btn-kakao btn-sm" href="' + esc(KAKAO_URL) + '" target="_blank" rel="noopener">' + ICO.kakao + esc(t('cs.kakaoQuick')) + '</a>';
  }

  function renderFormResult() {
    var box = $('#formResult');
    if (!box) return;
    if (!detail || !detail.result) { box.innerHTML = ''; return; }
    if (detail.result.kind === 'voucher') { renderVoucherResult(); return; }
    var p = prodById(detail.id), L = pl(p), r = detail.result, rec = r.rec;
    var viaMail = r.delivered === false;
    var title, body, sum;
    if (r.kind === 'book') {
      title = t(viaMail ? 'd.successBookTitleMail' : 'd.successBookTitle');
      body = t(viaMail ? 'd.successBookBodyMail' : 'd.successBookBody');
      sum = L.title + ' · ' + fmtDate(rec.date) + ' · ' + ppl(rec.count) + ' · ' + money(rec.total);
    } else {
      title = t(viaMail ? 'd.successInqTitleMail' : 'd.successInqTitle');
      body = t(viaMail ? 'd.successInqBodyMail' : 'd.successInqBody');
      sum = L.title + ' · ' + (rec.wishDate ? fmtDate(rec.wishDate) : t('my.noneDate')) + ' · ' + ppl(rec.count);
    }
    box.innerHTML = '<div class="success" role="status">' +
      '<span class="badge badge-ok">' + esc(title) + '</span>' +
      '<p class="success-no">' + esc(rec.id) + '</p>' +
      '<p class="success-sum">' + esc(sum) + '</p>' +
      '<p class="success-body">' + esc(body) + '</p>' +
      '<div class="success-actions">' +
        (viaMail ? mailBtnHtml(rec) : '') +
        kakaoBtnHtml() +
        '<button type="button" class="btn ' + (viaMail ? 'btn-ghost' : 'btn-primary') + ' btn-sm" data-act="open-my" data-tab="' + (r.kind === 'book' ? 'bookings' : 'inquiries') + '">' + esc(t('d.viewMy')) + '</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-act="dismiss-success">' + esc(t('d.continue')) + '</button>' +
      '</div></div>';
  }

  /* ---------------- forms ---------------- */
  function digits(s) { return String(s || '').replace(/\D/g, ''); }
  function isEmail(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s || '')); }
  function setErr(form, name, msg) {
    if (!form) return;
    var el = form.querySelector('[data-err="' + name + '"]');
    if (!el) return;
    el.textContent = msg || '';
    var f = el.closest('.field');
    if (f) f.classList.toggle('invalid', !!msg);
  }
  function clearErrs(form) {
    $$('.field-err', form).forEach(function (el) {
      el.textContent = '';
      var f = el.closest('.field');
      if (f) f.classList.remove('invalid');
    });
  }
  function focusFirstInvalid(form) {
    var f = form.querySelector('.field.invalid');
    if (!f) return;
    var inp = f.querySelector('input, select, textarea, button');
    if (inp) { try { inp.focus({ preventScroll: false }); } catch (e) { inp.focus(); } }
  }

  function handleDetailSubmit(e) {
    e.preventDefault();
    if (!detail) return;
    var form = e.target, p = prodById(detail.id), L = pl(p);
    clearErrs(form);
    var name = form.elements['name'].value.trim();
    var phone = form.elements['phone'].value.trim();
    var email = form.elements['email'].value.trim();
    var note = form.elements['note'].value.trim();
    var ok = true;

    if (!name) { setErr(form, 'name', t('d.errName')); ok = false; }
    if (p.type === 'booking') {
      if (digits(phone).length < 8) { setErr(form, 'phone', t('d.errPhone')); ok = false; }
      if (!detail.date) { setErr(form, 'date', t('d.errDate')); ok = false; }
    } else {
      if (!phone) { setErr(form, 'phone', t('d.errContact')); ok = false; }
      else if (phone.indexOf('@') > -1) { if (!isEmail(phone)) { setErr(form, 'phone', t('d.errContact')); ok = false; } }
      else if (digits(phone).length < 8) { setErr(form, 'phone', t('d.errContact')); ok = false; }
      if (!note) { setErr(form, 'note', t('d.errBody')); ok = false; }
    }
    if (email && !isEmail(email)) { setErr(form, 'email', t('d.errEmail')); ok = false; }
    if (!ok) { focusFirstInvalid(form); return; }

    var now = new Date();
    if (p.type === 'booking') {
      var total = PRICE_HARIM * detail.count;
      var id = makeId('TV', detail.date.slice(2).replace(/-/g, ''));
      var rec = {
        id: id, kind: 'booking', product: 'harim', date: detail.date, count: detail.count,
        unit: PRICE_HARIM, total: total, name: name, phone: phone, email: email,
        grade: form.elements['grade'] ? form.elements['grade'].value : '', note: note,
        status: 'received', createdAt: now.toISOString()
      };
      if (!lsSet('tvi.booking.' + id, JSON.stringify(rec))) { toast('저장에 실패했습니다. / Could not save.'); return; }
      detail.result = { kind: 'book', rec: rec, delivered: null };
    } else {
      var id2 = makeId('INQ', yymmdd(now));
      var rec2 = {
        id: id2, kind: 'inquiry', product: detail.id,
        wishDate: form.elements['wishDate'] ? form.elements['wishDate'].value : '',
        count: detail.count,
        extra: form.elements['extra'] ? form.elements['extra'].value : '',
        affil: form.elements['affil'] ? form.elements['affil'].value.trim() : '',
        name: name, contact: phone, email: email, note: note,
        status: 'received', createdAt: now.toISOString()
      };
      if (!lsSet('tvi.inquiry.' + id2, JSON.stringify(rec2))) { toast('저장에 실패했습니다. / Could not save.'); return; }
      detail.result = { kind: 'inq', rec: rec2, delivered: null };
    }

    form.reset();
    renderFormResult();
    updateBadges();
    var res = $('#formResult');
    if (res) { try { res.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err) { res.scrollIntoView(); } }

    var submitted = detail.result.rec;
    deliverRequest(submitted).then(function (ok) {
      if (detail && detail.result && detail.result.rec.id === submitted.id) {
        detail.result.delivered = ok;
        renderFormResult();
      }
    });
  }

  function renderCsRecent() {
    var box = $('#csRecent');
    if (!box) return;
    var list = listRecords('tvi.cs.');
    if (!list.length) {
      box.innerHTML = '<p class="cs-recent-empty">' + esc(t('cs.recentEmpty')) + '</p>';
      return;
    }
    box.innerHTML = list.map(function (r) {
      return '<div class="csrec"><span class="badge badge-ok">' + esc(t('cs.statusReceived')) + '</span>' +
        '<span class="csrec-title">' + esc(r.title) + '</span>' +
        '<span class="csrec-meta">' + esc(r.id) + ' · ' + esc(fmtStamp(r.createdAt)) + '</span></div>';
    }).join('');
  }

  function handleCsSubmit(e) {
    e.preventDefault();
    var form = e.target;
    clearErrs(form);
    var title = form.elements['title'].value.trim();
    var contact = form.elements['contact'].value.trim();
    var body = form.elements['body'].value.trim();
    var ok = true;
    if (!title) { setErr(form, 'title', t('cs.errTitle')); ok = false; }
    if (!contact) { setErr(form, 'contact', t('cs.errContact')); ok = false; }
    if (!body) { setErr(form, 'body', t('cs.errBody')); ok = false; }
    if (!ok) { focusFirstInvalid(form); return; }

    var now = new Date();
    var id = makeId('CS', yymmdd(now));
    var rec = {
      id: id, kind: 'cs', cat: String(form.elements['cat'].value || '4'),
      title: title, contact: contact, body: body, status: 'received', createdAt: now.toISOString()
    };
    if (!lsSet('tvi.cs.' + id, JSON.stringify(rec))) { toast('저장에 실패했습니다. / Could not save.'); return; }
    csState = { rec: rec, delivered: null };
    form.reset();

    renderCsResult();
    var box = $('#csResult');
    if (box) { try { box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (err) {} }
    renderCsRecent();
    updateBadges();

    deliverRequest(rec).then(function (ok) {
      if (csState && csState.rec.id === rec.id) {
        csState.delivered = ok;
        renderCsResult();
      }
    });
  }

  function renderCsResult() {
    var box = $('#csResult');
    if (!box) return;
    if (!csState) { box.innerHTML = ''; return; }
    var rec = csState.rec, viaMail = csState.delivered === false;
    var title = t(viaMail ? 'cs.successTitleMail' : 'cs.successTitle');
    var body = t(viaMail ? 'cs.successBodyMail' : 'cs.successBody');
    box.innerHTML = '<div class="success" role="status">' +
      '<span class="badge badge-ok">' + esc(title) + '</span>' +
      '<p class="success-no">' + esc(rec.id) + '</p>' +
      '<p class="success-body">' + esc(body) + '</p>' +
      '<div class="success-actions">' +
        (viaMail ? mailBtnHtml(rec) : '') +
        kakaoBtnHtml() +
        '<button type="button" class="btn ' + (viaMail ? 'btn-ghost' : 'btn-primary') + ' btn-sm" data-act="open-my-cs">' + esc(t('cs.viewMy')) + '</button>' +
      '</div></div>';
  }

  /* ---------------- my page ---------------- */
  function emptyHtml(key) {
    return '<div class="my-empty"><p>' + esc(t(key)) + '</p>' +
      '<button type="button" class="btn btn-primary btn-sm" data-act="go-programs">' + esc(t('my.go')) + '</button></div>';
  }
  function gridHtml(rows) {
    return '<dl class="rec-grid">' + rows.map(function (r) {
      return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    }).join('') + '</dl>';
  }

  function renderBooking(r) {
    var p = prodById(r.product) || DATA[0], L = pl(p);
    var cancelled = r.status === 'cancelled';
    var badge = cancelled
      ? '<span class="badge badge-muted">' + esc(t('my.statusCancelled')) + '</span>'
      : '<span class="badge badge-ok">' + esc(t('my.statusReceived')) + '</span>';
    var rows = [
      [t('my.date'), fmtDate(r.date)],
      [t('my.people'), ppl(r.count)],
      [t('my.total'), money(r.total)],
      [t('my.orderer'), r.name],
      [t('my.contact'), r.phone]
    ];
    if (r.grade !== '' && r.grade != null && L.grades && L.grades[+r.grade]) rows.push([t('my.grade'), L.grades[+r.grade]]);
    if (r.email) rows.push([t('my.email'), r.email]);
    rows.push([t('my.created'), fmtStamp(r.createdAt)]);

    return '<article class="rec" data-rec="' + esc(r.id) + '">' +
      '<div class="rec-top">' + badge + '<span class="rec-no">' + esc(t('my.noBook')) + ' ' + esc(r.id) + '</span></div>' +
      '<h3 class="rec-title">' + esc(L.title) + '</h3>' +
      gridHtml(rows) +
      (r.note ? '<p class="rec-note">' + esc(t('my.requests')) + ' · ' + esc(r.note) + '</p>' : '') +
      (cancelled ? '' :
        '<div class="rec-actions"><button type="button" class="btn btn-danger btn-sm" data-act="ask-cancel" data-id="' + esc(r.id) + '">' + esc(t('my.cancel')) + '</button></div>' +
        '<div class="confirm" data-confirm="' + esc(r.id) + '" hidden><p>' + esc(t('my.cancelQ')) + '</p>' +
          '<div class="confirm-btns">' +
            '<button type="button" class="btn btn-danger-fill btn-sm" data-act="cancel-yes" data-id="' + esc(r.id) + '">' + esc(t('my.cancelYes')) + '</button>' +
            '<button type="button" class="btn btn-ghost btn-sm" data-act="cancel-no" data-id="' + esc(r.id) + '">' + esc(t('my.cancelNo')) + '</button>' +
          '</div></div>') +
      '</article>';
  }

  function renderInquiry(r) {
    var p = prodById(r.product) || DATA[1], L = pl(p);
    var rows = [
      [t('my.wishDate'), r.wishDate ? fmtDate(r.wishDate) : t('my.noneDate')],
      [t('my.people'), ppl(r.count)]
    ];
    if (r.extra !== '' && r.extra != null && L.extraOpts && L.extraOpts[+r.extra]) {
      rows.push([t(r.product === 'vip' ? 'my.pay' : 'my.vtype'), L.extraOpts[+r.extra]]);
    }
    if (r.affil) rows.push([t('my.affil'), r.affil]);
    rows.push([t('my.orderer'), r.name]);
    rows.push([t('my.contact'), r.contact]);
    if (r.email) rows.push([t('my.email'), r.email]);
    rows.push([t('my.created'), fmtStamp(r.createdAt)]);

    return '<article class="rec">' +
      '<div class="rec-top"><span class="badge badge-ok">' + esc(t('my.statusReceived')) + '</span>' +
      '<span class="rec-no">' + esc(t('my.noInq')) + ' ' + esc(r.id) + '</span></div>' +
      '<h3 class="rec-title">' + esc(L.title) + '</h3>' +
      gridHtml(rows) +
      (r.note ? '<p class="rec-note">' + esc(t('my.requests')) + ' · ' + esc(r.note) + '</p>' : '') +
      '</article>';
  }

  function renderCs(r) {
    var rows = [
      [t('my.category'), t('cs.cat' + (r.cat != null ? r.cat : '4'))],
      [t('my.contact'), r.contact],
      [t('my.created'), fmtStamp(r.createdAt)]
    ];
    return '<article class="rec">' +
      '<div class="rec-top"><span class="badge badge-ok">' + esc(t('my.statusReceived')) + '</span>' +
      '<span class="rec-no">' + esc(t('my.noCs')) + ' ' + esc(r.id) + '</span></div>' +
      '<h3 class="rec-title">' + esc(r.title) + '</h3>' +
      gridHtml(rows) +
      '<p class="rec-note">' + esc(r.body) + '</p>' +
      '</article>';
  }

  function renderVoucherRec(r) {
    var p = prodById(r.product) || prodById('mudspa'), L = pl(p);
    var m = p.menu[r.course] || p.menu[0];
    var rows = [
      [t('my.course'), L.menuItems[r.course] + ' · ' + durText(m.dur)],
      [t('my.visitDate'), fmtDate(r.date)],
      [L.vTime || 'Time', r.time || '—'],
      [t('my.people'), ppl(r.count)],
      [t('my.total'), won(r.total)],
      [t('my.orderer'), r.name],
      [t('my.contact'), r.contact],
      [t('my.created'), fmtStamp(r.createdAt)]
    ];
    return '<article class="rec" data-rec="' + esc(r.id) + '">' +
      '<div class="rec-top"><span class="badge badge-ok">' + esc(t('my.statusIssued')) + '</span>' +
      '<span class="rec-no">' + esc(t('my.noVoucher')) + ' ' + esc(r.id) + '</span></div>' +
      '<h3 class="rec-title">' + esc(L.title) + '</h3>' +
      gridHtml(rows) +
      '<div class="rec-actions"><button type="button" class="btn btn-primary btn-sm" data-act="open-voucher" data-id="' + esc(r.id) + '">' + esc(t('my.viewVoucher')) + '</button></div>' +
      '</article>';
  }

  /* ---------------- My requests — real-time status lookup (public_lookup) ---------------- */
  function lookupStatusLabel(s) {
    var map = {
      '미방문': 'lk.sNotVisited', '방문완료': 'lk.sVisited', '취소': 'lk.sCancelled',
      '신규': 'lk.sNew', '견적발송': 'lk.sQuoteSent', '확정': 'lk.sConfirmed', '완료': 'lk.sDone',
      '보류': 'lk.sHold', '확인중': 'lk.sChecking', '답변완료': 'lk.sDone'
    };
    return map[s] ? t(map[s]) : String(s || '—');
  }
  function lookupBadgeClass(s) {
    if (s === '방문완료' || s === '확정' || s === '완료' || s === '답변완료') return 'badge badge-ok';
    if (s === '취소') return 'badge badge-muted';
    return 'badge badge-gold';
  }
  function lookupResultHtml() {
    if (lookup.loading) return '<p class="lk-loading">' + esc(t('lk.checking')) + '</p>';
    var r = lookup.result;
    if (!r) return '';
    var isV = r.kind === 'voucher';
    var kindText = isV ? t('lk.voucherKind') : t('lk.bookingKind');
    var rows = [[t('lk.ref'), r.ref || '—']];
    if (r.title) rows.push([isV ? t('my.course') : t('my.product'), r.title]);
    rows.push([t('lk.date'), (r.date ? fmtDate(r.date) : t('my.noneDate')) + (r.time ? ' · ' + r.time : '')]);
    if (r.count !== '' && r.count != null) rows.push([t('lk.people'), ppl(+r.count)]);
    var totalTxt = (r.total === '' || r.total == null || isNaN(+r.total)) ? t('lk.pending') : money(r.total);
    rows.push([t('lk.total'), totalTxt]);
    var grid = rows.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('');
    return '<article class="rec lk-rec" data-lk="result">' +
      '<div class="rec-top"><span class="' + lookupBadgeClass(r.status) + '">' + esc(lookupStatusLabel(r.status)) + '</span>' +
      '<span class="rec-no">' + esc(kindText) + '</span></div>' +
      '<h3 class="rec-title">' + esc(r.title || kindText) + '</h3>' +
      '<dl class="rec-grid">' + grid + '</dl>' +
      '</article>';
  }
  function lookupFormHtml() {
    var dis = lookup.loading ? ' disabled' : '';
    return '<section class="lk" aria-labelledby="lkTitle">' +
      '<h3 class="lk-title" id="lkTitle">' + esc(t('lk.title')) + '</h3>' +
      '<p class="lk-sub">' + esc(t('lk.sub')) + '</p>' +
      '<form class="lk-form" id="lkForm" novalidate>' +
        '<div class="lk-row">' +
          '<label class="field"><span class="field-label">' + esc(t('lk.refLabel')) + '</span>' +
            '<input class="input" id="lkRef" name="lkRef" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="' + esc(t('lk.refPh')) + '" value="' + esc(lookup.ref) + '"></label>' +
          '<label class="field"><span class="field-label">' + esc(t('lk.contactLabel')) + '</span>' +
            '<input class="input" id="lkContact" name="lkContact" type="text" autocomplete="off" spellcheck="false" placeholder="' + esc(t('lk.contactPh')) + '" value="' + esc(lookup.contact) + '"></label>' +
        '</div>' +
        '<div class="lk-actions">' +
          '<button type="submit" class="btn btn-primary btn-sm lk-btn" id="lkBtn"' + dis + '>' + esc(t(lookup.loading ? 'lk.checking' : 'lk.btn')) + '</button>' +
        '</div>' +
        '<p class="field-err lk-err" id="lkErr" role="alert">' + (lookup.error ? esc(lookup.error) : '') + '</p>' +
      '</form>' +
      '<div class="lk-result" id="lkResult" aria-live="polite">' + lookupResultHtml() + '</div>' +
    '</section>';
  }
  function postLookup(payload) {
    if (!FORM_ENDPOINT) return Promise.reject(new Error('no endpoint'));
    var body = { type: 'public_lookup', ref: payload.ref, contact: payload.contact };
    if (FORM_TOKEN) body.token = FORM_TOKEN;
    return fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body),
      redirect: 'follow'
    }).then(function (r) {
      if (!r || !r.ok) throw new Error('http');
      return r.text().then(function (txt) { try { return JSON.parse(txt); } catch (e) { throw new Error('bad'); } });
    });
  }
  function refreshLookup() {
    var box = $('#lkResult'), err = $('#lkErr'), btn = $('#lkBtn');
    if (box) box.innerHTML = lookupResultHtml();
    if (err) err.textContent = lookup.error || '';
    if (btn) { btn.disabled = !!lookup.loading; btn.textContent = t(lookup.loading ? 'lk.checking' : 'lk.btn'); }
  }
  function runLookup() {
    if (lookup.loading) return;
    var ref = String(lookup.ref || '').trim();
    var contact = String(lookup.contact || '').trim();
    lookup.error = '';
    lookup.result = null;
    if (!ref) { lookup.error = t('lk.errRef'); refreshLookup(); return; }
    if (!contact) { lookup.error = t('lk.errContact'); refreshLookup(); return; }
    lookup.loading = true;
    refreshLookup();
    postLookup({ ref: ref, contact: contact }).then(function (j) {
      lookup.loading = false;
      if (j && j.ok) { lookup.result = j; lookup.error = ''; }
      else if (j && j.error === 'not_found') { lookup.result = null; lookup.error = t('lk.notFound'); }
      else { lookup.result = null; lookup.error = t('lk.netErr'); }
      refreshLookup();
    }).catch(function () {
      lookup.loading = false; lookup.result = null; lookup.error = t('lk.netErr'); refreshLookup();
    });
  }

  function renderMy() {
    var body = $('#myBody');
    if (!body) return;
    var prevScroll = body.scrollTop;
    var bookings = listRecords('tvi.booking.');
    var inqs = listRecords('tvi.inquiry.');
    var vouchers = listRecords('tvi.voucher.');
    var cs = listRecords('tvi.cs.');
    var counts = { bookings: bookings.length, inquiries: inqs.length, vouchers: vouchers.length, cs: cs.length };
    if (myTab === 'vouchers' && !vouchers.length && !counts.bookings && !counts.inquiries && !counts.cs) { /* keep tab */ }
    var tabs = '<div class="my-tabs" role="tablist">' + [['bookings', 'my.tabBookings'], ['inquiries', 'my.tabInquiries'], ['vouchers', 'my.tabVouchers'], ['cs', 'my.tabCs']].map(function (x) {
      return '<button type="button" class="my-tab" role="tab" data-mytab="' + x[0] + '" aria-selected="' + (myTab === x[0] ? 'true' : 'false') + '">' +
        esc(t(x[1])) + ' <span class="n">' + counts[x[0]] + '</span></button>';
    }).join('') + '</div>';

    var listHtml;
    if (myTab === 'bookings') listHtml = bookings.length ? bookings.map(renderBooking).join('') : emptyHtml('my.emptyBookings');
    else if (myTab === 'inquiries') listHtml = inqs.length ? inqs.map(renderInquiry).join('') : emptyHtml('my.emptyInquiries');
    else if (myTab === 'vouchers') listHtml = vouchers.length ? vouchers.map(renderVoucherRec).join('') : emptyHtml('my.emptyVouchers');
    else listHtml = cs.length ? cs.map(renderCs).join('') : emptyHtml('my.emptyCs');

    body.innerHTML = '<div class="sheet-body-inner">' + lookupFormHtml() + tabs + '<p class="my-note">' + esc(t('my.note')) + '</p>' + listHtml + '</div>';
    body.scrollTop = prevScroll;
  }

  function openMy(tab) {
    if (tab) myTab = tab;
    renderMy();
    openSheet('my');
  }

  function cancelBooking(id) {
    var key = 'tvi.booking.' + id;
    var raw = lsGet(key, null);
    if (!raw) return;
    var rec;
    try { rec = JSON.parse(raw); } catch (e) { return; }
    if (!rec || rec.status !== 'received') return;
    rec.status = 'cancelled';
    rec.cancelledAt = new Date().toISOString();
    lsSet(key, JSON.stringify(rec));
    renderMy();
    updateBadges();
    toast(t('my.cancelToast'));
  }

  function updateBadges() {
    var n = listRecords('tvi.booking.').filter(function (r) { return r.status === 'received'; }).length +
      listRecords('tvi.inquiry.').filter(function (r) { return r.status === 'received'; }).length +
      listRecords('tvi.voucher.').length +
      listRecords('tvi.cs.').length;
    $$('.js-count').forEach(function (el) {
      el.textContent = String(n);
      el.hidden = n === 0;
    });
  }

  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  /* ---------------- overlay ---------------- */
  function openSheet(which) {
    var ov = which === 'detail' ? $('#overlayDetail') : which === 'goods' ? $('#overlayGoods') : which === 'board' ? $('#overlayBoard') : which === 'image' ? $('#overlayImage') : which === 'voucher' ? $('#overlayVoucher') : $('#overlayMy');
    if (openOverlay && openOverlay !== ov) {
      openOverlay.classList.remove('open');
      openOverlay.setAttribute('aria-hidden', 'true');
    } else if (!openOverlay) {
      lastFocus = document.activeElement;
    }
    ov.classList.add('open');
    ov.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    openOverlay = ov;
    var sheet = ov.querySelector('.sheet') || ov.querySelector('.lb-wrap');
    window.setTimeout(function () {
      try { sheet.focus({ preventScroll: true }); } catch (e) {}
    }, 60);
  }
  function closeSheet(ov) {
    ov = ov || openOverlay;
    if (!ov) return;
    ov.classList.remove('open');
    ov.setAttribute('aria-hidden', 'true');
    if (openOverlay === ov) openOverlay = null;
    if (!openOverlay) {
      document.body.classList.remove('locked');
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
      lastFocus = null;
    }
  }
  function anySheetOpen() { return !!openOverlay; }

  /* ---------------- init ---------------- */
  function init() {
    var savedLang = lsGet('tvi.lang', DEFAULT_LANG);
    if (STR[savedLang]) lang = savedLang;
    var savedTab = ssGet('tvi.tab', 'all');
    if (['all', 'kfood', 'myeongin', 'vip', 'wellness'].indexOf(savedTab) > -1) filter = savedTab;

    applyI18n();
    setFilter(filter);
    setBoardFilter('all');
    renderGoods();
    renderFaq();
    renderPartners();
    renderCsRecent();
    updateBadges();
    initHeroSound();
    initSnsFloat();
    initVideos();

    /* Instagram: link straight to the official profile when the URL constant is set */
    var instaBtn = $('[data-channel="instagram"]');
    if (instaBtn && INSTAGRAM_URL) {
      var instaA = document.createElement('a');
      instaA.className = 'ch-item';
      instaA.href = INSTAGRAM_URL;
      instaA.target = '_blank';
      instaA.rel = 'noopener';
      instaA.setAttribute('data-channel', 'instagram');
      instaA.innerHTML = instaBtn.innerHTML.replace(/<span class="ch-soon"[^>]*>.*?<\/span>/, '');
      instaBtn.parentNode.replaceChild(instaA, instaBtn);
    }

    /* email links: wired at runtime so the hosted site opens the visitor's mail app */
    $$('a[data-mail-link]').forEach(function (a) {
      var addr = a.getAttribute('data-mail-link');
      var subj = a.getAttribute('data-mail-subject') || 'tvi트비 · Korea Inbound inquiry';
      a.setAttribute('href', 'mailto:' + addr + '?subject=' + encodeURIComponent(subj));
    });

    /* header scroll state */
    var header = $('#siteHeader');
    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (header) header.classList.toggle('scrolled', y > 8);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* language toggle */
    $$('[data-lang-btn]').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang-btn')); });
    });

    /* filter tabs */
    $$('.tab[data-filter]').forEach(function (b) {
      b.addEventListener('click', function () { setFilter(b.getAttribute('data-filter')); });
    });

    /* board tabs + rows */
    $$('[data-btab]').forEach(function (b) {
      b.addEventListener('click', function () { setBoardFilter(b.getAttribute('data-btab')); });
    });
    var boardList = $('#boardList');
    if (boardList) {
      boardList.addEventListener('click', function (e) {
        var row = e.target.closest('[data-post]');
        if (row) openBoard(row.getAttribute('data-post'));
      });
    }
    var boardBody = $('#boardBody');
    if (boardBody) {
      boardBody.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act="board-inquire"]');
        if (act) scrollToInquiry();
      });
    }
    var partnerGrid = $('#partnerGrid');
    if (partnerGrid) {
      partnerGrid.addEventListener('click', function (e) {
        var card = e.target.closest('[data-partner]');
        if (card) openLightbox(card.getAttribute('data-partner'));
      });
    }

    /* desktop nav category shortcuts */
    $$('.nav a[data-nav]').forEach(function (a) {
      a.addEventListener('click', function () { setFilter(a.getAttribute('data-nav')); });
    });

    /* cards */
    var cards = $('#cards');
    if (cards) {
      cards.addEventListener('click', function (e) {
        var c = e.target.closest('[data-product]');
        if (c) openDetail(c.getAttribute('data-product'));
      });
    }

    /* official goods cards */
    var goodsGrid = $('#goodsGrid');
    if (goodsGrid) {
      goodsGrid.addEventListener('click', function (e) {
        var g = e.target.closest('[data-goods]');
        if (g) openGoods(g.getAttribute('data-goods'));
      });
    }

    /* FAQ toggle */
    var faqList = $('#faqList');
    if (faqList) {
      faqList.addEventListener('click', function (e) {
        var btn = e.target.closest('.faq-q');
        if (!btn) return;
        var item = btn.closest('.faq-item');
        var i = item.getAttribute('data-faq');
        var isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        if (isOpen) openFaq[i] = true; else delete openFaq[i];
      });
    }

    /* open-my triggers (header / dock / cs result) */
    document.addEventListener('click', function (e) {
      var om = e.target.closest ? e.target.closest('[data-action="open-my"]') : null;
      if (om) { openMy('bookings'); return; }
      var ocs = e.target.closest ? e.target.closest('[data-act="open-my-cs"]') : null;
      if (ocs) { openMy('cs'); return; }
      var wi = e.target.closest ? e.target.closest('[data-action="write-inquiry"]') : null;
      if (wi) { scrollToInquiry(); return; }
      var isoon = e.target.closest ? e.target.closest('[data-action="insta-soon"]') : null;
      if (isoon) { toast(t('channels.instaSoon')); return; }
      var tt = e.target.closest ? e.target.closest('[data-action="to-top"]') : null;
      if (tt) { e.preventDefault(); try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) { window.scrollTo(0, 0); } return; }
      var cl = e.target.closest ? e.target.closest('[data-close]') : null;
      if (cl && openOverlay) closeSheet();
    });

    /* detail body interactions */
    var detailBody = $('#detailBody');
    if (detailBody) {
      detailBody.addEventListener('click', function (e) {
        if (!detail) return;
        var th = e.target.closest('[data-gidx]');
        if (th) { detail.gIdx = +th.getAttribute('data-gidx'); updateGallery(); return; }

        var chip = e.target.closest('[data-date]');
        if (chip) {
          detail.date = chip.getAttribute('data-date');
          $$('.date-chip', detailBody).forEach(function (c) {
            c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
          });
          setErr($('#dForm'), 'date', '');
          updateTotal(true);
          return;
        }

        var step = e.target.closest('[data-step]');
        if (step) {
          var p = prodById(detail.id);
          var min = p.type === 'booking' ? HARIM_MIN : 1;
          var max = p.type === 'booking' ? HARIM_MAX : (p.type === 'voucher' ? 10 : INQ_MAX);
          var d = +step.getAttribute('data-step');
          detail.count = Math.max(min, Math.min(max, detail.count + d));
          var out = $('#dCount');
          if (out) out.textContent = detail.count;
          $$('.stepper button', detailBody).forEach(function (b) {
            var dd = +b.getAttribute('data-step');
            b.disabled = (dd < 0 && detail.count <= min) || (dd > 0 && detail.count >= max);
          });
          updateTotal(true);
          return;
        }

        var act = e.target.closest('[data-act]');
        if (!act) return;
        var a = act.getAttribute('data-act');
        if (a === 'open-my') {
          var tab = act.getAttribute('data-tab') || 'bookings';
          closeSheet($('#overlayDetail'));
          window.setTimeout(function () { openMy(tab); }, 40);
        } else if (a === 'open-voucher') {
          openVoucher(act.getAttribute('data-id'));
        } else if (a === 'dismiss-success') {
          detail.result = null;
          renderFormResult();
          var sec = $('#dFormSec');
          if (sec) { try { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err) {} }
        }
      });

      detailBody.addEventListener('submit', function (e) {
        if (e.target && e.target.id === 'dForm') handleDetailSubmit(e);
        else if (e.target && e.target.id === 'vForm') handleVoucherSubmit(e);
      });
      detailBody.addEventListener('change', function (e) {
        if (!detail) return;
        if (e.target && e.target.id === 'vCourse') {
          detail.course = Math.max(0, Math.min(8, parseInt(e.target.value, 10) || 0));
          updateVoucherTotal(true);
        } else if (e.target && e.target.name === 'vdate') {
          detail.date = e.target.value || '';
          updateVoucherDateText();
        } else if (e.target && e.target.name === 'vtime') {
          detail.time = e.target.value || '';
        }
      });
      detailBody.addEventListener('input', function (e) {
        if (!detail) return;
        if (e.target && e.target.name === 'vdate') { detail.date = e.target.value || ''; updateVoucherDateText(); }
      });
      /* clicking the custom date field opens the native calendar picker */
      detailBody.addEventListener('click', function (e) {
        if (e.target && e.target.id === 'vDate') {
          try { if (e.target.showPicker) e.target.showPicker(); } catch (err) {}
        }
      });

      function clearFieldErr(e) {
        var f = e.target.closest ? e.target.closest('.field') : null;
        if (f && f.classList.contains('invalid')) {
          f.classList.remove('invalid');
          var er = f.querySelector('.field-err');
          if (er) er.textContent = '';
        }
      }
      detailBody.addEventListener('input', clearFieldErr);
      detailBody.addEventListener('change', clearFieldErr);
    }

    /* my body interactions */
    var myBody = $('#myBody');
    if (myBody) {
      myBody.addEventListener('submit', function (e) {
        if (e.target && e.target.id === 'lkForm') { e.preventDefault(); runLookup(); }
      });
      myBody.addEventListener('input', function (e) {
        var id = e.target && e.target.id;
        if (id === 'lkRef') lookup.ref = e.target.value;
        else if (id === 'lkContact') lookup.contact = e.target.value;
      });
      myBody.addEventListener('click', function (e) {
        var tab = e.target.closest('[data-mytab]');
        if (tab) { myTab = tab.getAttribute('data-mytab'); renderMy(); return; }
        var act = e.target.closest('[data-act]');
        if (!act) return;
        var a = act.getAttribute('data-act');
        if (a === 'ask-cancel') {
          var rec = act.closest('.rec');
          if (!rec) return;
          var conf = rec.querySelector('.confirm');
          var acts = rec.querySelector('.rec-actions');
          if (conf) conf.hidden = false;
          if (acts) acts.hidden = true;
          if (conf) { var y = conf.querySelector('[data-act="cancel-yes"]'); if (y) y.focus(); }
        } else if (a === 'cancel-no') {
          var rec2 = act.closest('.rec');
          if (!rec2) return;
          var conf2 = rec2.querySelector('.confirm');
          var acts2 = rec2.querySelector('.rec-actions');
          if (conf2) conf2.hidden = true;
          if (acts2) acts2.hidden = false;
          var ask = rec2.querySelector('[data-act="ask-cancel"]');
          if (ask) ask.focus();
        } else if (a === 'cancel-yes') {
          cancelBooking(act.getAttribute('data-id'));
        } else if (a === 'open-voucher') {
          openVoucher(act.getAttribute('data-id'));
        } else if (a === 'go-programs') {
          closeSheet();
          window.setTimeout(function () {
            var el = document.getElementById('programs');
            if (el) { try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err) { el.scrollIntoView(); } }
          }, 100);
        }
      });
    }

    /* voucher sheet actions */
    var voucherBody = $('#voucherBody');
    if (voucherBody) {
      voucherBody.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (!act) return;
        var a = act.getAttribute('data-act');
        if (a === 'copy-code') { if (voucherId) copyCodeText(voucherId); }
        else if (a === 'voucher-print') { try { window.print(); } catch (err) {} }
        else if (a === 'voucher-close') { closeSheet(); }
      });
    }

    /* CS form */
    var csForm = $('#csForm');
    if (csForm) {
      csForm.addEventListener('submit', handleCsSubmit);
      function clearFieldErr2(e) {
        var f = e.target.closest ? e.target.closest('.field') : null;
        if (f && f.classList.contains('invalid')) {
          f.classList.remove('invalid');
          var er = f.querySelector('.field-err');
          if (er) er.textContent = '';
        }
      }
      csForm.addEventListener('input', clearFieldErr2);
      csForm.addEventListener('change', clearFieldErr2);
    }

    /* keyboard: Esc close, Tab focus trap */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Esc') {
        if (anySheetOpen()) { e.preventDefault(); closeSheet(); }
        return;
      }
      if (e.key === 'Tab' && openOverlay) {
        var sheet = openOverlay.querySelector('.sheet');
        var f = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', sheet)
          .filter(function (el) { return el.offsetParent !== null; });
        if (!f.length) { e.preventDefault(); sheet.focus(); return; }
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === sheet)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
