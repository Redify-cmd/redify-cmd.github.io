/* Builds the page from content.js. You normally do not need to edit this file. */
(function () {
  'use strict';

  var P = window.PORTFOLIO;
  var ALL_LANGS = ['en', 'th', 'zh'];
  // Languages offered to visitors: set `languages` in content.js (Thai text stays in the file).
  var LANGS = ALL_LANGS.filter(function (l) { return !P.languages || P.languages.indexOf(l) > -1; });
  if (!LANGS.length) LANGS = ['en'];
  var LANG_NAME = { en: 'English', th: '\u0e44\u0e17\u0e22', zh: '\u4e2d\u6587' };
  var REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var SMOOTH = REDUCED ? 'auto' : 'smooth';
  var HTML_LANG = { en: 'en', th: 'th', zh: 'zh-CN' };
  var LANG_LABEL = { en: 'EN', th: 'ไทย', zh: '中文' };
  var STORE_KEY = 'portfolio-lang';
  var TAB_NAMES = ['projects', 'skills', 'experience', 'contact'];

  // ---------- Small helpers ----------
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function $(sel) { return document.querySelector(sel); }
  function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function fill(sel, html) { $all(sel).forEach(function (el) { el.innerHTML = html; }); }
  function cssUrl(path) { return 'url("' + String(path).replace(/["\\]/g, '\\$&') + '")'; }

  // ---------- Language ----------
  function readStored() { try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; } }
  function store(l) { try { localStorage.setItem(STORE_KEY, l); } catch (e) { /* private mode */ } }
  function valid(l) { return LANGS.indexOf(l) > -1 ? l : ''; }
  var urlLang = valid(new URLSearchParams(location.search).get('lang'));
  // Saved choice, then browser language (only a listed one, e.g. zh), then the default (English).
  function browserLang() {
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i] || '').toLowerCase().split('-')[0];
      if (valid(code)) return code;
    }
    return '';
  }
  var lang = urlLang || valid(readStored()) || browserLang() || valid(P.defaultLang) || LANGS[0];
  if (urlLang) store(urlLang);

  // A text field is { en, th, zh }. Empty th/zh falls back to English.
  function t(v) {
    if (v == null) return '';
    if (typeof v !== 'object') return String(v);
    return v[lang] || v.en || '';
  }
  function ui(key) {
    var words = (P.ui && P.ui[lang]) || {};
    return words[key] || (P.ui && P.ui.en && P.ui.en[key]) || key;
  }
  // Like ui(), but an empty word stays empty (used for parts that can be hidden).
  function uiOptional(key) {
    var words = (P.ui && P.ui[lang]) || {};
    return String(words[key] || (P.ui && P.ui.en && P.ui.en[key]) || '').trim();
  }
  function filled(v) { return t(v).trim() !== ''; }
  // Only items with a title are shown; empty template blocks stay hidden.
  function realProjects() { return (P.projects || []).filter(function (p) { return p && filled(p.title); }); }
  function realUpdates() { return (P.updates || []).filter(function (u) { return u && filled(u.title); }); }

  // "Example skill 1" -> "#ExampleSkill1"
  function hashtag(skill) {
    return '#' + String(skill).split(/\s+/).filter(Boolean).map(function (w) {
      return w.charAt(0).toUpperCase() + w.slice(1);
    }).join('');
  }
  function initials(name) {
    return String(name).split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) {
      return w.charAt(0).toUpperCase();
    }).join('');
  }
  // A link to "#skills", "#experience" or "#contact" opens that tab instead of jumping.
  function tabFromUrl(url) {
    var name = String(url || '').replace(/^#/, '');
    return /^#/.test(url || '') && name !== 'projects' && TAB_NAMES.indexOf(name) > -1 ? name : '';
  }

  // ---------- Icons (defined once, reused everywhere) ----------
  var ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5M9.5 21v-7h5v7"/>',
    projects: '<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18M8 5V3m8 2V3"/>',
    skills: '<path d="m12 3 2.4 5 5.5.8-4 3.9.9 5.5-4.8-2.6-4.8 2.6.9-5.5-4-3.9 5.5-.8z"/>',
    experience: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/>',
    contact: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    // Contact channels: simple generic shapes, not brand logos
    github: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    linkedin: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M14.5 10h3.5M14.5 13.5h3.5"/>',
    wechat: '<path d="M10 14.6c-.6.1-1.2.1-1.8 0L5.6 16l.6-2.2C4.2 12.8 3 11.1 3 9.3 3 6.4 5.9 4 9.5 4c3.2 0 5.9 1.9 6.4 4.4"/><path d="M15 9.5c3.3 0 6 2.1 6 4.7 0 1.4-.7 2.6-1.9 3.5l.5 1.9-2.2-1.1c-.8.2-1.6.4-2.4.4-3.3 0-6-2.1-6-4.7s2.7-4.7 6-4.7z"/>',
    facebook: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.7-3 2.8-4.8 5.5-4.8s4.8 1.8 5.5 4.8"/><circle cx="17" cy="9" r="2.3"/><path d="M16 14.3c2.3.1 4 1.6 4.5 4.2"/>'
  };
  function icon(id) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[id] || '') + '</svg>';
  }
  var NAV = ['home', 'projects', 'skills', 'experience', 'contact'];

  // ---------- Contact channels ----------
  function channels() {
    return (P.contacts || []).filter(function (c) { return c && ICONS[c.type] && String(c.value || '').trim(); });
  }
  function channelRow(c) {
    var label = '<span class="ch-icon">' + icon(c.type) + '</span><strong>' + esc(ui(c.type)) + '</strong>';
    if (c.type === 'wechat') {
      return '<div class="channel">' + label + '<span class="ch-value">' + esc(c.value) + '</span>' +
        '<button class="copy-btn" type="button" data-copy="' + esc(c.value) + '">' + esc(ui('copy')) + '</button></div>';
    }
    var url = c.type === 'email' ? 'mailto:' + c.value : (c.url || '#');
    return '<a class="channel" href="' + esc(url) + '">' + label + '<span class="ch-value">' + esc(c.value) + '</span></a>';
  }

  // Fade a background image in once it has loaded (nothing happens if it is already cached).
  function fadeIn(el, url) {
    var img = new Image();
    var done = function () { el.classList.remove('is-loading'); };
    img.onload = done;
    img.onerror = done;
    img.src = url;
    if (!img.complete) {
      el.classList.add('is-loading');
      setTimeout(done, 4000);
    }
  }

  // Cards below the fold fade in one by one. Without JS or IntersectionObserver they are simply visible.
  function setupReveal() {
    if (REDUCED || !('IntersectionObserver' in window)) return;
    var items = $all('.post, .side-card');
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        el.style.transitionDelay = Math.min(n++, 4) * 70 + 'ms';
        el.classList.add('in');
        setTimeout(function () { el.style.transitionDelay = ''; el.classList.remove('reveal', 'in'); }, 900);
      });
    }, { threshold: 0.05 });
    items.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
    // Safety: never leave anything hidden
    setTimeout(function () {
      items.forEach(function (el) { el.classList.add('in'); });
      io.disconnect();
    }, 2500);
  }

  // ---------- Draw the whole page in the current language ----------
  var currentTab = 'projects';

  function render() {
    document.documentElement.lang = HTML_LANG[lang];
    var name = t(P.name);
    document.title = ui('pageTitle') + ' | ' + name;

    // Fixed words in index.html
    $all('[data-ui]').forEach(function (el) { el.textContent = ui(el.dataset.ui); });
    $('#project-search').placeholder = ui('searchPlaceholder');
    var footer = $('footer');
    footer.textContent = uiOptional('footer');
    footer.hidden = !footer.textContent;

    // Projects: with none filled in, hide the Projects tab, menu items and search box.
    // Activities (Experience tab), newest first. Empty-title entries are hidden.
    var activities = (P.activities || []).filter(function (x) { return x && filled(x.title); })
      .map(function (x, i) { return { x: x, i: i }; })
      .sort(function (p, q) { return activitySortKey(q.x).localeCompare(activitySortKey(p.x)) || p.i - q.i; })
      .map(function (p) { return p.x; });
    function activitySortKey(x) { return String(x.sortDate || ''); }

    var projects = realProjects();
    var hasProjects = projects.length > 0;
    $('#tab-projects').hidden = !hasProjects;
    $('.search-label').hidden = !hasProjects;
    $('#project-search').hidden = !hasProjects;
    if (!hasProjects && currentTab === 'projects') currentTab = 'skills';

    // Language switches
    fill('[data-lang-switch]', '<div class="lang-dd">' +
      '<button type="button" class="lang-btn" data-lang-toggle aria-haspopup="listbox" aria-expanded="false" aria-label="Language: ' + esc(LANG_NAME[lang]) + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z"/></svg>' +
      '<span lang="' + HTML_LANG[lang] + '">' + esc(LANG_LABEL[lang]) + '</span>' +
      '<svg class="lang-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
      '<div class="lang-menu" role="listbox" aria-label="Language">' + LANGS.map(function (l) {
        return '<button type="button" role="option" data-lang="' + l + '" lang="' + HTML_LANG[l] + '" aria-selected="' + (l === lang) + '" tabindex="-1">' + esc(LANG_NAME[l]) + '</button>';
      }).join('') + '</div></div>');

    // Menus (left and bottom share the same icons)
    var navHtml = NAV.filter(function (id) { return hasProjects || id !== 'projects'; }).map(function (id) {
      var data = id === 'home' ? 'data-home' : 'data-nav="' + id + '"';
      return '<button type="button" ' + data + ' aria-label="' + esc(ui(id)) + '" title="' + esc(ui(id)) + '">' +
        icon(id) + '<span>' + esc(ui(id)) + '</span></button>';
    }).join('');
    $('#side-nav').innerHTML = navHtml;
    $('#bottom-nav').innerHTML = navHtml;

    // Profile
    fill('[data-name]', esc(name));
    fill('[data-handle]', esc(P.handle));
    var logo = $('#logo');
    logo.textContent = P.initials || initials(P.name && P.name.en ? P.name.en : name);
    logo.setAttribute('aria-label', name);
    var resumeUrl = String(P.resumeUrl || '').trim();
    $('#resume').href = resumeUrl || '#';
    $('#resume').hidden = !resumeUrl || resumeUrl === '#';
    $('#bio').textContent = t(P.bio);

    var banner = $('#banner');
    banner.dataset.label = ui('coverPlaceholder');
    if (P.banner) {
      banner.style.backgroundImage = cssUrl(P.banner);
      banner.classList.add('has-image');
      fadeIn(banner, P.banner);
    }
    var avatar = $('#avatar');
    avatar.setAttribute('aria-label', name);
    if (P.avatar) {
      avatar.style.backgroundImage = cssUrl(P.avatar);
      avatar.textContent = '';
      fadeIn(avatar, P.avatar);
    } else {
      avatar.textContent = ui('avatarPlaceholder');
    }

    // Location, link and "joined" line: empty parts are left out
    var link = P.link || {};
    var linkUrl = String(link.url || '').trim();
    var linkTab = tabFromUrl(linkUrl);
    var meta = $('#meta');
    meta.innerHTML =
      (filled(P.location) ? '<span>&#9678; ' + esc(t(P.location)) + '</span>' : '') +
      (filled(link.label) && linkUrl
        ? '<span>&#8599; <a href="' + esc(linkUrl) + '"' + (linkTab ? ' data-open="' + linkTab + '"' : '') + '>' + esc(t(link.label)) + '</a></span>'
        : '') +
      (filled(P.joined) ? '<span>&#9633; ' + esc(t(P.joined)) + '</span>' : '');
    meta.hidden = !meta.innerHTML;

    // Counts are worked out automatically
    var countsText = hasProjects ? ui('counts') : ui('countsSkillsOnly');
    if (lang === 'en' && projects.length === 1) countsText = countsText.replace('Projects', 'Project');
    if (activities.length) countsText += ' \u00b7 ' + (activities.length === 1 && lang === 'en' ? ui('countsAOne') : ui('countsA'));
    $('#counts').innerHTML = esc(countsText)
      .replace('{p}', '<strong>' + projects.length + '</strong>')
      .replace('{s}', '<strong>' + P.skills.length + '</strong>')
      .replace('{a}', '<strong>' + activities.length + '</strong>');

    // Status card (right panel + phone copy)
    var showStatus = !P.openTo || P.openTo.show !== false;
    $all('[data-open-to]').forEach(function (el) {
      el.hidden = !showStatus;
      el.innerHTML = showStatus
        ? '<h2>' + esc(t(P.openTo.title)) + '</h2><p>' + esc(t(P.openTo.text)) + '</p>' +
          '<button class="small-contact" type="button" data-open="contact">' + esc(ui('contactMe')) + '</button>'
        : '';
    });

    fill('[data-top-skills]',
      '<h2>' + esc(ui('topSkills')) + '</h2><div class="skill-tags">' +
      P.skills.slice(0, P.topSkillsCount || P.skills.length).map(function (s) {
        return '<span>' + esc(hashtag(t(s))) + '</span>';
      }).join('') + '</div>');

    var updates = realUpdates();
    $('#updates').hidden = !updates.length;
    $('#updates').innerHTML = '<h2>' + esc(ui('latestUpdates')) + '</h2>' + updates.map(function (u) {
      var when = filled(u.date) ? esc(t(u.date)) + ' · ' : '';
      return '<div><strong>' + esc(t(u.title)) + '</strong><small>' + when + esc(ui('updateWord')) + '</small></div>';
    }).join('');

    var rows = channels().map(channelRow).join('');
    var find = $('#find');
    find.hidden = !rows;
    find.innerHTML = '<h2>' + esc(ui('findMeOn')) + '</h2>' + rows;

    // Projects
    function actionLink(url, label) {
      return url ? '<a href="' + esc(url) + '">' + label + '</a>' : '';
    }
    $('#project-list').innerHTML = projects.map(function (p) {
      var title = t(p.title);
      var preview = p.image
        ? '<div class="preview"><img src="' + esc(p.image) + '" alt="' + esc(title) + '" loading="lazy"></div>'
        : '<div class="preview">' + esc(ui('imagePlaceholder')) + '</div>';
      var miniAvatar = P.avatar ? ' style="background-image:' + esc(cssUrl(P.avatar)) + '"' : '';
      return '<article class="post">' +
        (p.pinned ? '<div class="pin"><span class="pin-mark" aria-hidden="true">&#9670;</span> &nbsp; ' + esc(ui('pinned')) + '</div>' : '') +
        '<div class="post-body"><div class="mini-avatar" aria-hidden="true"' + miniAvatar + '></div><div>' +
        '<div class="byline"><strong>' + esc(name) + '</strong><span>' + esc(P.handle) + (filled(p.date) ? ' &middot; ' + esc(t(p.date)) : '') + '</span></div>' +
        '<div class="copy"><strong>' + esc(title) + '</strong><p>' + esc(t(p.text)) + '</p></div>' +
        preview +
        '<div class="actions">' + actionLink(p.demo, esc(ui('demo')) + ' &#8599;') + actionLink(p.code, esc(ui('code')) + ' &#8599;') +
        actionLink(p.details, esc(ui('details')) + ' &#8594;') + '</div>' +
        '</div></div></article>';
    }).join('');

    $all('.preview img').forEach(function (img) {
      if (img.complete) return;
      img.classList.add('is-loading');
      var done = function () { img.classList.remove('is-loading'); };
      img.addEventListener('load', done);
      img.addEventListener('error', done);
      setTimeout(done, 4000);
    });

    // Other tab pages
    function intro(v) { return filled(v) ? '<p>' + esc(t(v)) + '</p>' : ''; }
    function gallery(list) {
      var imgs = (list || []).filter(function (src) { return String(src || '').trim(); }).slice(0, 4);
      if (!imgs.length) return '';
      return '<div class="gallery g' + imgs.length + '">' + imgs.map(function (src) {
        return '<img src="' + esc(src) + '" alt="" loading="lazy" data-zoom>';
      }).join('') + '</div>';
    }
    function activityCard(act) {
      var title = t(act.title);
      var meta = [act.date, act.place, act.role].filter(filled).map(function (v) { return esc(t(v)); }).join(' &middot; ');
      var tags = (act.tags || []).filter(filled).map(function (g) { return '<span class="tag">' + esc(t(g)) + '</span>'; }).join('');
      var links = (act.links || []).filter(function (l) { return l && l.url && filled(l.label); }).map(function (l) {
        return actionLink(l.url, esc(t(l.label)) + ' &#8599;');
      }).join('');
      var miniAvatar = P.avatar ? ' style="background-image:' + esc(cssUrl(P.avatar)) + '"' : '';
      return '<article class="post activity">' +
        '<div class="post-body"><div class="mini-avatar" aria-hidden="true"' + miniAvatar + '></div><div>' +
        '<div class="byline"><strong>' + esc(name) + '</strong><span>' + esc(P.handle) + '</span></div>' +
        (meta ? '<div class="activity-meta">' + meta + '</div>' : '') +
        '<div class="copy"><strong>' + esc(title) + '</strong>' + (filled(act.text) ? '<p>' + esc(t(act.text)) + '</p>' : '') + '</div>' +
        gallery(act.images) +
        (tags ? '<div class="activity-tags">' + tags + '</div>' : '') +
        (links ? '<div class="actions">' + links + '</div>' : '') +
        '</div></div></article>';
    }
    $('#skills').innerHTML = '<h2>' + esc(ui('skills')) + '</h2>' + intro(P.skillsIntro) +
      P.skills.map(function (s) { return '<span class="tag">' + esc(t(s)) + '</span>'; }).join('');

    var edu = (P.experience || []).map(function (e) {
      var where = [t(e.place), t(e.dates)].filter(function (s) { return String(s).trim(); }).map(esc).join(' &middot; ');
      return '<div class="entry"><strong>' + esc(t(e.role)) + '</strong><small>' + where + '</small><p>' + esc(t(e.text)) + '</p></div>';
    }).join('');
    $('#experience').innerHTML = '<div class="exp-head"><h2>' + esc(ui('experience')) + '</h2>' + intro(P.experienceIntro) +
      (edu ? '<section class="edu-card"><h3>' + esc(ui('education')) + '</h3>' + edu + '</section>' : '') + '</div>' +
      (activities.length ? '<div class="activity-list">' + activities.map(activityCard).join('') + '</div>' : '');

    var hasWechat = channels().some(function (c) { return c.type === 'wechat'; });
    $('#contact').innerHTML = '<h2>' + esc(ui('contact')) + '</h2>' + intro(P.contactIntro) +
      '<div class="contact-list">' + rows + '</div>' +
      (P.wechatQr && hasWechat
        ? '<figure class="wechat-qr"><img src="' + esc(P.wechatQr) + '" alt="' + esc(ui('wechatQr')) + '" width="160" height="160"><figcaption>' + esc(ui('wechatQr')) + '</figcaption></figure>'
        : '');

    selectTab(currentTab);
    applySearch();
  }

  // ---------- Tabs, menu, search, copy ----------
  function selectTab(name, focus) {
    currentTab = name;
    $all('[role=tab]').forEach(function (tab) {
      var selected = tab.dataset.tab === name;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      var panel = document.getElementById(tab.dataset.tab);
      var wasHidden = panel.hidden;
      panel.hidden = !selected;
      if (selected && wasHidden && !REDUCED) {
        panel.classList.remove('panel-in');
        void panel.offsetWidth;
        panel.classList.add('panel-in');
      }
      if (selected && focus) tab.focus();
    });
    // Highlight the matching menu item (left menu and phone bottom bar)
    $all('[data-nav]').forEach(function (b) {
      if (b.dataset.nav === name) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
  }
  function showTab(name) {
    selectTab(name);
    $('.tabs').scrollIntoView({ behavior: SMOOTH, block: 'start' });
  }

  var search = $('#project-search');
  function applySearch() {
    var q = search.value.trim().toLocaleLowerCase();
    var posts = $all('#projects .post');
    posts.forEach(function (post) {
      post.hidden = post.querySelector('.copy strong').textContent.toLocaleLowerCase().indexOf(q) === -1;
    });
    $('.empty-search').hidden = posts.some(function (post) { return !post.hidden; });
    return q;
  }
  search.addEventListener('input', function () {
    if (applySearch()) selectTab('projects');
  });

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var box = document.createElement('textarea');
      box.value = text;
      box.setAttribute('readonly', '');
      box.style.position = 'fixed';
      box.style.opacity = '0';
      document.body.appendChild(box);
      box.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      box.remove();
      if (ok) resolve(); else reject(new Error('copy failed'));
    });
  }

  function setLang(l) {
    if (!valid(l) || l === lang) return;
    lang = l;
    store(l);
    var params = new URLSearchParams(location.search);
    if (params.has('lang')) {
      params.set('lang', l);
      history.replaceState(null, '', location.pathname + '?' + params.toString() + location.hash);
    }
    render();
    var page = $('.page');
    if (!REDUCED && page) {
      page.classList.remove('lang-in');
      void page.offsetWidth;
      page.classList.add('lang-in');
    }
  }

  // Language dropdown
  function closeMenus(except) {
    $all('.lang-dd.open').forEach(function (dd) {
      if (dd === except) return;
      dd.classList.remove('open');
      dd.querySelector('[data-lang-toggle]').setAttribute('aria-expanded', 'false');
      dd.querySelectorAll('[data-lang]').forEach(function (o) { o.tabIndex = -1; });
    });
  }
  function toggleMenu(dd) {
    var open = !dd.classList.contains('open');
    closeMenus(open ? dd : null);
    dd.classList.toggle('open', open);
    dd.querySelector('[data-lang-toggle]').setAttribute('aria-expanded', String(open));
    var opts = dd.querySelectorAll('[data-lang]');
    for (var i = 0; i < opts.length; i++) opts[i].tabIndex = open ? 0 : -1;
    if (open) { var cur = dd.querySelector('[aria-selected=true]') || opts[0]; if (cur) cur.focus(); }
  }

  // Tap a picture of an activity to see it larger
  function zoom(src) {
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<img src="' + esc(src) + '" alt="">';
    function close() {
      document.removeEventListener('keydown', onKey, true);
      box.classList.remove('show');
      setTimeout(function () { box.remove(); }, REDUCED ? 0 : 200);
    }
    function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); close(); } }
    box.addEventListener('click', close);
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(box);
    void box.offsetWidth;
    box.classList.add('show');
  }

  // One click handler for everything, so buttons keep working after the language changes.
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.lang-dd')) closeMenus(null);
    if (e.target.matches && e.target.matches('img[data-zoom]')) { zoom(e.target.currentSrc || e.target.src); return; }
    var el = e.target.closest('[data-lang-toggle],[data-lang],[data-open],[data-nav],[data-home],[data-tab],[data-copy]');
    if (!el) return;
    if (el.hasAttribute('data-lang-toggle')) { toggleMenu(el.closest('.lang-dd')); return; }
    if (el.dataset.lang) {
      var idx = $all('[data-lang-toggle]').indexOf(el.closest('.lang-dd').querySelector('[data-lang-toggle]'));
      closeMenus(null);
      setLang(el.dataset.lang);
      var back = $all('[data-lang-toggle]')[idx];
      if (back) back.focus();
      return;
    }
    if (el.dataset.open) { e.preventDefault(); showTab(el.dataset.open); return; }
    if (el.dataset.nav) { showTab(el.dataset.nav); return; }
    if (el.hasAttribute('data-home')) { window.scrollTo({ top: 0, behavior: SMOOTH }); return; }
    if (el.dataset.tab) {
      selectTab(el.dataset.tab);
      // On a phone the new page can be shorter: bring its top back into view.
      if ($('.tabs').getBoundingClientRect().top < 0) $('.tabs').scrollIntoView({ behavior: SMOOTH, block: 'start' });
      return;
    }
    if (el.hasAttribute('data-copy')) {
      copyText(el.dataset.copy).then(function () {
        $all('[data-copy]').forEach(function (b) { b.textContent = ui('copied'); b.classList.add('is-copied'); });
        clearTimeout(copyText.timer);
        copyText.timer = setTimeout(function () {
          $all('[data-copy]').forEach(function (b) { b.textContent = ui('copy'); b.classList.remove('is-copied'); });
        }, 1500);
      }, function () { /* copying is blocked: the ID stays visible to copy by hand */ });
    }
  });
  document.addEventListener('keydown', function (e) {
    var dd = e.target.closest && e.target.closest('.lang-dd');
    if (dd) {
      if (e.key === 'Escape' && dd.classList.contains('open')) {
        e.preventDefault();
        closeMenus(null);
        dd.querySelector('[data-lang-toggle]').focus();
        return;
      }
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && e.target.closest('.lang-menu')) {
        e.preventDefault();
        var opts = Array.prototype.slice.call(dd.querySelectorAll('[data-lang]'));
        var k = opts.indexOf(e.target);
        opts[(k + (e.key === 'ArrowDown' ? 1 : opts.length - 1)) % opts.length].focus();
        return;
      }
    }
    var tab = e.target.closest && e.target.closest('[role=tab]');
    if (!tab || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    e.preventDefault();
    var tabs = $all('[role=tab]').filter(function (b) { return !b.hidden; });
    var i = tabs.indexOf(tab);
    var next = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    selectTab(tabs[next].dataset.tab, true);
  });

  render();
  setupReveal();
  // Leaving the dropdown with Tab closes it
  document.addEventListener('focusin', function (e) { if (!e.target.closest('.lang-dd')) closeMenus(null); });
})();
