/* Builds the page from content.js. You normally do not need to edit this file. */
(function () {
  'use strict';

  var P = window.PORTFOLIO;
  var LANGS = ['en', 'th', 'zh'];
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
  var lang = urlLang || valid(readStored()) || valid(P.defaultLang) || 'en';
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
    var projects = realProjects();
    var hasProjects = projects.length > 0;
    $('#tab-projects').hidden = !hasProjects;
    $('.search-label').hidden = !hasProjects;
    $('#project-search').hidden = !hasProjects;
    if (!hasProjects && currentTab === 'projects') currentTab = 'skills';

    // Language switches
    fill('[data-lang-switch]', LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l + '" lang="' + HTML_LANG[l] + '" aria-pressed="' + (l === lang) + '">' +
        LANG_LABEL[l] + '</button>';
    }).join('<span aria-hidden="true">·</span>'));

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
    }
    var avatar = $('#avatar');
    avatar.setAttribute('aria-label', name);
    if (P.avatar) {
      avatar.style.backgroundImage = cssUrl(P.avatar);
      avatar.textContent = '';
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
    $('#counts').innerHTML = esc(countsText)
      .replace('{p}', '<strong>' + projects.length + '</strong>')
      .replace('{s}', '<strong>' + P.skills.length + '</strong>');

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

    // Other tab pages
    function intro(v) { return filled(v) ? '<p>' + esc(t(v)) + '</p>' : ''; }
    $('#skills').innerHTML = '<h2>' + esc(ui('skills')) + '</h2>' + intro(P.skillsIntro) +
      P.skills.map(function (s) { return '<span class="tag">' + esc(t(s)) + '</span>'; }).join('');

    $('#experience').innerHTML = '<h2>' + esc(ui('experience')) + '</h2>' + intro(P.experienceIntro) +
      P.experience.map(function (e) {
        var where = [t(e.place), t(e.dates)].filter(function (s) { return String(s).trim(); }).map(esc).join(' &middot; ');
        return '<div class="entry"><strong>' + esc(t(e.role)) + '</strong><small>' + where + '</small><p>' + esc(t(e.text)) + '</p></div>';
      }).join('');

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
      document.getElementById(tab.dataset.tab).hidden = !selected;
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
    $('.tabs').scrollIntoView({ behavior: 'smooth', block: 'start' });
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
  }

  // One click handler for everything, so buttons keep working after the language changes.
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-lang],[data-open],[data-nav],[data-home],[data-tab],[data-copy]');
    if (!el) return;
    if (el.dataset.lang) { setLang(el.dataset.lang); return; }
    if (el.dataset.open) { e.preventDefault(); showTab(el.dataset.open); return; }
    if (el.dataset.nav) { showTab(el.dataset.nav); return; }
    if (el.hasAttribute('data-home')) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (el.dataset.tab) { selectTab(el.dataset.tab); return; }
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
    var tab = e.target.closest && e.target.closest('[role=tab]');
    if (!tab || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    e.preventDefault();
    var tabs = $all('[role=tab]').filter(function (b) { return !b.hidden; });
    var i = tabs.indexOf(tab);
    var next = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    selectTab(tabs[next].dataset.tab, true);
  });

  render();
})();
