/* Edu Design Academy — site renderer.
   Content lives in /content/*.json so the admin panel (Decap CMS) can edit it. */
(function () {
  "use strict";

  var DATA = {};
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var $ = function (sel, root) { return (root || document).querySelector(sel); };

  var ICONS = {
    teacher: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M7 9.5V15c0 1.7 2.2 3 5 3s5-1.3 5-3V9.5"/><path d="M21 7v5"/></svg>',
    child: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="3.2"/><path d="M5 21v-2.2A4.8 4.8 0 0 1 9.8 14h4.4A4.8 4.8 0 0 1 19 18.8V21"/><path d="M9.6 5.2 8 3.6M14.4 5.2 16 3.6"/></svg>',
    diploma: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v12H4z"/><path d="M8 20h8"/><path d="M12 16v4"/><path d="M8.5 8.5h7M8.5 12h4.5"/></svg>',
    business: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h18v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>',
    practice: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3l7 7-9 9H5v-7z"/><path d="M12 5l7 7"/></svg>',
    nocode: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l-5-6 5-6"/><path d="M15 6l5 6-5 6"/><path d="M13 4l-2 16"/></svg>',
    arabic: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h9a4 4 0 0 1 4 4v2a3 3 0 0 0 3 3"/><path d="M4 6v8a4 4 0 0 0 4 4h1"/><path d="M20 13.5v.01"/></svg>',
    people: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 20v-1.5A4.5 4.5 0 0 1 7.5 14h3A4.5 4.5 0 0 1 15 18.5V20"/><path d="M16 5.2a3 3 0 0 1 0 5.6"/><path d="M18 14a4.5 4.5 0 0 1 3 4.3V20"/></svg>',
    play: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>',
    youtube: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23 12s0-3.6-.46-5.33a2.78 2.78 0 0 0-1.95-1.96C18.86 4.25 12 4.25 12 4.25s-6.86 0-8.59.46A2.78 2.78 0 0 0 1.46 6.7C1 8.4 1 12 1 12s0 3.6.46 5.33a2.78 2.78 0 0 0 1.95 1.96c1.73.46 8.59.46 8.59.46s6.86 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96C23 15.6 23 12 23 12zM9.75 15.5v-7l6 3.5z"/></svg>',
    facebook: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V5.5h-3c-2.2 0-4 1.8-4 4V12H7v3.5h3V22h3.5v-6.5H17L17.5 12H13.5v-2c0-.6.4-1 1-1z"/></svg>',
    linkedin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9.5 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.5c0-1.3-.03-3-1.9-3-1.9 0-2.2 1.42-2.2 2.9V21h-4z"/></svg>',
    instagram: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>',
    whatsapp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.7-.1a11 11 0 0 1-5.6-4.9c-.4-.7-.9-1.6-.9-2.4 0-.9.5-1.4.7-1.6.2-.2.4-.3.6-.3h.5c.2 0 .4 0 .6.5l.7 1.7c.1.2 0 .4-.1.5l-.4.5c-.1.1-.2.3-.1.5.4.7.9 1.3 1.5 1.8.6.5 1.2.8 1.4.9.2.1.4.1.5-.1l.6-.7c.1-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.2.1.7-.1 1.1z"/></svg>'
  };

  /* ---------- data ---------- */
  function getJSON(path) {
    return fetch(path, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(path + " " + r.status);
      return r.json();
    });
  }
  function loadAll() {
    return Promise.all([
      getJSON("content/settings.json"),
      getJSON("content/programs.json"),
      getJSON("content/testimonials.json"),
      getJSON("content/videos.json"),
      getJSON("content/channels.json"),
      getJSON("content/news.json")
    ]).then(function (r) {
      DATA.settings = r[0];
      DATA.programs = (r[1].programs || []);
      DATA.testimonials = (r[2].testimonials || []);
      DATA.videos = (r[3].videos || []);
      DATA.channels = (r[4].channels || []);
      DATA.news = (r[5].news || []);
    });
  }

  function waLink(settings, text) {
    var num = String((settings.academy && settings.academy.whatsapp) || "").replace(/\D/g, "");
    return "https://wa.me/" + num + (text ? "?text=" + encodeURIComponent(text) : "");
  }
  function visible(list) {
    return (list || []).filter(function (i) { return i.visible !== false; });
  }
  function isDemo(item) { return item.demo === true && DATA.settings.previewMode === true; }
  function shown(list) {
    var preview = DATA.settings.previewMode === true;
    return (list || []).filter(function (i) { return i.demo !== true || preview; });
  }
  function demoBadge() {
    return '<span class="demo-badge">نموذج مؤقت</span>';
  }
  function sectionHead(key, fallbackTitle) {
    var s = (DATA.settings.sections || {})[key] || {};
    var h = '<div class="section-head reveal">';
    if (s.eyebrow) h += '<span class="eyebrow">' + esc(s.eyebrow) + "</span>";
    h += "<h2>" + esc(s.title || fallbackTitle) + "</h2>";
    if (s.subtitle) h += "<p>" + esc(s.subtitle) + "</p>";
    return h + "</div>";
  }
  function section(id, inner, cls) {
    return '<section id="' + id + '" class="section ' + (cls || "") + '"><div class="container">' + inner + "</div></section>";
  }

  /* ---------- hero ---------- */
  function renderHero() {
    var h = DATA.settings.hero || {};
    var a = DATA.settings.academy || {};
    var chips = (h.chips || []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("");
    var html =
      '<section class="hero" id="top"><div class="container"><div class="hero-panel"><div class="hero-grid">' +
      '<div class="hero-copy reveal">' +
      (h.eyebrow ? '<span class="hero-eyebrow">' + esc(h.eyebrow) + "</span>" : "") +
      "<h1>" + (h.title ? '<span class="t">' + esc(h.title) + "</span>" : "") + (h.accent ? '<span class="accent">' + esc(h.accent) + "</span>" : "") +
      (h.tail ? '<span class="tail">' + esc(h.tail) + "</span>" : "") + "</h1>" +
      (h.subtitle ? '<p class="hero-sub">' + esc(h.subtitle) + "</p>" : "") +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary" href="' + esc((h.ctaPrimary || {}).href || "#register") + '">' + esc((h.ctaPrimary || {}).label || "سجّلوا الآن") + "</a>" +
      '<a class="btn btn-ghost" href="' + esc((h.ctaSecondary || {}).href || "#programs") + '">' + esc((h.ctaSecondary || {}).label || "البرامج") + "</a>" +
      "</div>" +
      (chips ? '<ul class="hero-chips">' + chips + "</ul>" : "") +
      (h.note ? '<p class="hero-note">' + esc(h.note) + "</p>" : "") +
      "</div>" +
      '<div class="hero-visual reveal"><div class="logo-card"><img src="assets/img/logo.png" alt="شعار ' + esc(a.nameEn || "Edu Design Academy") + '" width="256" height="256">' +
      '<span class="badge">' + esc(a.tagline || "") + "</span></div></div>" +
      "</div></div></div></section>";
    return html;
  }

  /* ---------- features ---------- */
  function renderFeatures() {
    var items = DATA.settings.features || [];
    if (!items.length) return "";
    var inner = '<div class="features-grid">' + items.map(function (f) {
      return '<div class="feature reveal"><div class="ico">' + (ICONS[f.icon] || ICONS.practice) + "</div>" +
        "<h3>" + esc(f.title) + "</h3><p>" + esc(f.text) + "</p></div>";
    }).join("") + "</div>";
    return '<div class="container features">' + inner + "</div>";
  }

  /* ---------- programs ---------- */
  function renderPrograms() {
    var items = visible(DATA.programs);
    if (!items.length) return "";
    var cards = items.map(function (p) {
      var pts = (p.points || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
      var msg = "مرحبًا، أرغب في الاستفسار عن برنامج: " + (p.title || "");
      return '<article class="program reveal">' +
        '<div class="p-ico">' + (ICONS[p.icon] || ICONS.diploma) + "</div>" +
        (p.audience ? '<span class="audience">' + esc(p.audience) + "</span>" : "") +
        "<h3>" + esc(p.title) + "</h3>" +
        (p.description ? '<p class="p-desc">' + esc(p.description) + "</p>" : "") +
        (pts ? "<ul>" + pts + "</ul>" : "") +
        '<a class="p-link" href="' + esc(waLink(DATA.settings, msg)) + '" target="_blank" rel="noopener">التفاصيل والتسجيل' + ICONS.arrow + "</a>" +
        "</article>";
    }).join("");
    return section("programs", sectionHead("programs", "برامج الأكاديمية") + '<div class="programs-grid">' + cards + "</div>");
  }

  /* ---------- about ---------- */
  function renderAbout() {
    var a = DATA.settings.about || {};
    var f = a.founder || {};
    var paras = (a.paragraphs || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    var inner = sectionHead("about", a.title || "عن الأكاديمية") +
      '<div class="about-grid"><div class="about-copy reveal">' + paras + "</div>" +
      '<div class="founder-card reveal"><div class="founder-avatar">' + esc(f.initials || "هـ") + "</div>" +
      "<h3>" + esc(f.name || "") + "</h3>" +
      (f.role ? '<div class="role">' + esc(f.role) + "</div>" : "") +
      (f.bio ? '<p class="bio">' + esc(f.bio) + "</p>" : "") +
      "</div></div>";
    return section("about", inner);
  }

  /* ---------- testimonials ---------- */
  function renderTestimonials() {
    var items = shown(DATA.testimonials);
    if (!items.length) return "";
    var cards = items.map(function (t) {
      var initials = (t.name || "?").trim().charAt(0);
      return '<article class="quote reveal">' + (isDemo(t) ? demoBadge() : "") +
        '<span class="mark">”</span><p>' + esc(t.text) + "</p>" +
        '<footer><div class="avatar">' + esc(initials) + '</div><div class="who"><strong>' + esc(t.name) + "</strong><span>" +
        esc([t.role, t.program].filter(Boolean).join(" · ")) + "</span></div></footer></article>";
    }).join("");
    return section("testimonials", sectionHead("testimonials", "آراء المتدربين") + '<div class="cards-3">' + cards + "</div>");
  }

  /* ---------- videos ---------- */
  function ytId(url) {
    if (!url) return "";
    var m = String(url).match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : (/^[A-Za-z0-9_-]{6,}$/.test(String(url).trim()) ? String(url).trim() : "");
  }
  function videoCard(v, vertical) {
    var id = ytId(v.youtube);
    if (!id) {
      return '<div class="video-card placeholder ' + (vertical ? "vertical" : "") + '"><div class="ph">' +
        (isDemo(v) ? '<span class="demo-badge">نموذج مؤقت</span><br>' : "") +
        esc(v.title || "مكان الفيديو") + "</div></div>";
    }
    var thumb = "https://i.ytimg.com/vi/" + id + "/" + (vertical ? "oardefault" : "hqdefault") + ".jpg";
    return '<div class="video-card ' + (vertical ? "vertical" : "") + '" data-yt="' + esc(id) + '" role="button" tabindex="0" aria-label="تشغيل ' + esc(v.title) + '">' +
      '<img loading="lazy" src="' + thumb + '" alt="' + esc(v.title) + '">' +
      '<div class="play"><span>' + ICONS.play + "</span></div>" +
      '<div class="caption"><strong>' + esc(v.title) + "</strong>" + (v.author ? "<small>" + esc(v.author) + "</small>" : "") + "</div></div>";
  }
  function renderWork() {
    var trainee = shown(DATA.videos).filter(function (v) { return (v.category || "trainee") === "trainee"; });
    if (!trainee.length) return "";
    return section("work", sectionHead("videos", "مشاريع المتدربين") +
      '<div class="videos-grid">' + trainee.map(function (v) { return videoCard(v, false); }).join("") + "</div>");
  }
  function channelCta() {
    var a = DATA.settings.academy || {};
    var url = a.youtubeUrl || ((a.socials || []).filter(function (s) { return s.key === "youtube"; })[0] || {}).url;
    if (!url) return "";
    return '<a class="yt-cta reveal" href="' + esc(url) + '" target="_blank" rel="noopener">' +
      '<span class="yt-ico">' + ICONS.youtube + "</span>" +
      "<span class=\"yt-txt\"><strong>" + esc(a.youtubeName || "قناة الأكاديمية على يوتيوب") + "</strong>" +
      "<small>شاهدوا كل الفيديوهات والريلز على القناة</small></span>" +
      '<span class="yt-go">زيارة القناة' + ICONS.arrow + "</span></a>";
  }
  function renderReels() {
    var reels = shown(DATA.videos).filter(function (v) { return v.category === "reel"; });
    var cta = channelCta();
    if (!reels.length && !cta) return "";
    var grid = reels.length ? '<div class="videos-grid">' + reels.map(function (v) { return videoCard(v, true); }).join("") + "</div>" : "";
    return section("reels", sectionHead("reels", "ريلز") + grid + cta);
  }

  /* ---------- channels ---------- */
  function renderChannels() {
    var items = shown(DATA.channels).filter(function (c) { return c.url || isDemo(c); });
    if (!items.length) return "";
    var cards = items.map(function (c) {
      var inner = '<div class="c-ico">' + ICONS.youtube + "</div><div>" +
        "<strong>" + esc(c.trainee || c.channel) + "</strong><span>" + esc(c.note || c.channel) + "</span></div>";
      if (c.url) {
        return '<a class="channel-card reveal" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + inner +
          '<span class="go">زيارة القناة</span></a>';
      }
      return '<div class="channel-card reveal">' + inner + '<span class="go">قريبًا</span></div>';
    }).join("");
    return section("channels", sectionHead("channels", "قنوات المتدربين") + '<div class="channels-grid">' + cards + "</div>");
  }

  /* ---------- news ---------- */
  function fmtDate(d) {
    try {
      var dt = new Date(d + "T00:00:00");
      if (isNaN(dt)) return d || "";
      return new Intl.DateTimeFormat("ar-EG", { day: "numeric", month: "long", year: "numeric" }).format(dt);
    } catch (e) { return d || ""; }
  }
  function renderNews() {
    var items = (DATA.news || []).slice().sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); });
    if (!items.length) return "";
    var cards = items.map(function (n) {
      return '<article class="news-card reveal"><div class="n-top"><span class="news-date">' + esc(fmtDate(n.date)) + "</span>" +
        (n.sourceName ? '<span class="news-src">المصدر: ' + esc(n.sourceName) + "</span>" : "") + "</div>" +
        "<h3>" + esc(n.title) + "</h3><p>" + esc(n.summary) + "</p>" +
        (n.sourceUrl ? '<a class="read" href="' + esc(n.sourceUrl) + '" target="_blank" rel="noopener">قراءة الخبر من المصدر' + ICONS.arrow + "</a>" : "") +
        "</article>";
    }).join("");
    return section("news", sectionHead("news", "أهم الأخبار") + '<div class="news-grid">' + cards + "</div>");
  }

  /* ---------- faq ---------- */
  function renderFaq() {
    var items = DATA.settings.faq || [];
    if (!items.length) return "";
    var list = items.map(function (f) {
      return '<details class="faq-item reveal"><summary>' + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
    }).join("");
    return section("faq", sectionHead("faq", "أسئلة متكررة") + '<div class="faq-list">' + list + "</div>");
  }

  /* ---------- register ---------- */
  function renderRegister() {
    var r = DATA.settings.register || {};
    var opts = visible(DATA.programs).map(function (p) {
      return '<option value="' + esc(p.title) + '">' + esc(p.title) + "</option>";
    }).join("");
    var inner =
      '<div class="register-grid"><div class="register-copy reveal">' +
      '<span class="eyebrow">' + esc(r.eyebrow || "التسجيل") + "</span>" +
      "<h2>" + esc(r.title || "سجّلوا الآن") + "</h2>" +
      "<p>" + esc(r.intro || "") + "</p>" +
      '<a class="direct" href="' + esc(waLink(DATA.settings, "مرحبًا، أرغب في الاستفسار عن برامج الأكاديمية.")) + '" target="_blank" rel="noopener">' +
      ICONS.whatsapp + " " + esc(r.directLabel || "راسلونا على واتساب") + "</a>" +
      "</div>" +
      '<form class="form reveal" id="regForm" novalidate>' +
      '<div class="field" id="f-name"><label for="r-name">' + esc(r.nameLabel || "الاسم") + "</label>" +
      '<input id="r-name" name="name" type="text" autocomplete="name" placeholder="' + esc(r.namePlaceholder || "") + '" required>' +
      '<span class="err">اكتبوا الاسم من فضلكم</span></div>' +
      '<div class="field" id="f-phone"><label for="r-phone">' + esc(r.phoneLabel || "رقم الواتساب") + "</label>" +
      '<input id="r-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="' + esc(r.phonePlaceholder || "") + '" required>' +
      '<span class="err">اكتبوا رقم واتساب صحيح</span></div>' +
      '<div class="field" id="f-program"><label for="r-program">' + esc(r.programLabel || "البرنامج") + "</label>" +
      '<select id="r-program" name="program"><option value="">' + esc(r.programPlaceholder || "اختاروا البرنامج") + "</option>" + opts + "</select></div>" +
      '<div class="field"><label for="r-msg">' + esc(r.messageLabel || "ملاحظة") + "</label>" +
      '<textarea id="r-msg" name="message" placeholder="' + esc(r.messagePlaceholder || "") + '"></textarea></div>' +
      '<button class="btn btn-primary btn-block" type="submit">' + esc(r.button || "أرسلوا الطلب على واتساب") + "</button>" +
      '<p class="note">' + esc(r.note || "") + "</p>" +
      '<p class="form-status" id="formStatus">تم تجهيز الرسالة، وأكملوا الإرسال من واتساب.</p>' +
      "</form></div>";
    return '<section id="register" class="section"><div class="container"><div class="register-wrap">' + inner + "</div></div></section>";
  }

  /* ---------- footer ---------- */
  function renderFooter() {
    var s = DATA.settings, a = s.academy || {}, f = s.footer || {};
    var socials = (a.socials || []).map(function (so) {
      return '<a href="' + esc(so.url) + '" target="_blank" rel="noopener" aria-label="' + esc(so.name) + '">' + (ICONS[so.key] || "") + "</a>";
    }).join("");
    var nav = [["#programs", "البرامج"], ["#testimonials", "آراء المتدربين"], ["#work", "أعمال المتدربين"], ["#reels", "ريلز"], ["#news", "أخبار AI"], ["#about", "عن الأكاديمية"], ["#register", "التسجيل"]]
      .map(function (l) { return '<a href="' + l[0] + '">' + l[1] + "</a>"; }).join("");
    return '<div class="container"><div class="footer-grid">' +
      '<div class="footer-brand"><img src="assets/img/logo.png" alt="' + esc(a.nameEn) + '"><div><strong>' + esc(a.nameEn) + "</strong><p>" + esc(f.note || a.tagline) + "</p>" +
      '<div class="socials">' + socials + "</div></div></div>" +
      '<div class="footer-col"><h4>روابط</h4>' + nav + "</div>" +
      '<div class="footer-col"><h4>تواصلوا معنا</h4>' +
      '<a href="' + esc(waLink(s, "مرحبًا، أرغب في الاستفسار عن برامج الأكاديمية.")) + '" target="_blank" rel="noopener">واتساب: ' + esc(a.whatsappDisplay || "") + "</a>" +
      (a.email ? '<a href="mailto:' + esc(a.email) + '">' + esc(a.email) + "</a>" : "") +
      (a.location ? "<span>" + esc(a.location) + "</span>" : "") +
      (a.youtubeUrl ? '<a href="' + esc(a.youtubeUrl) + '" target="_blank" rel="noopener">قناة الأكاديمية على يوتيوب</a>' : "") +
      "</div></div>" +
      '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + " " + esc(a.nameEn) + " · " + esc(f.rights || "") + "</span>" +
      "<span>" + esc(a.nameAr || "") + "</span></div></div>";
  }

  /* ---------- behavior ---------- */
  function wire() {
    var header = $("#siteHeader");
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      var bar = $("#mobileBar");
      if (bar) {
        var show = window.scrollY > 420;
        bar.classList.toggle("show", show);
        document.body.classList.toggle("has-mobile-bar", show);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var toggle = $("#navToggle"), nav = $("#siteNav");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }
    });

    // hide nav links whose section has no content yet
    document.querySelectorAll('.site-nav a[href^="#"]').forEach(function (a) {
      var h = a.getAttribute("href");
      if (h !== "#register" && !document.querySelector(h)) a.parentNode.removeChild(a);
    });

    var mob = $("#mobileWhats");
    if (mob) mob.href = waLink(DATA.settings, "مرحبًا، أرغب في الاستفسار عن برامج الأكاديمية.");

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
      document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
    } else {
      document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
    }

    document.addEventListener("click", function (e) {
      var card = e.target.closest(".video-card[data-yt]");
      if (!card) return;
      var id = card.getAttribute("data-yt");
      card.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var card = document.activeElement && document.activeElement.classList.contains("video-card") ? document.activeElement : null;
      if (card && card.getAttribute("data-yt")) { e.preventDefault(); card.click(); }
    });

    var form = $("#regForm");
    if (form) form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim(), phone = form.phone.value.trim(), program = form.program.value, msg = form.message.value.trim();
      var okPhone = phone.replace(/\D/g, "").length >= 8;
      $("#f-name").classList.toggle("invalid", !name);
      $("#f-phone").classList.toggle("invalid", !okPhone);
      if (!name || !okPhone) { (!name ? $("#f-name") : $("#f-phone")).querySelector("input").focus(); return; }
      var r = DATA.settings.register || {};
      var tpl = program ? (r.whatsappTemplate || "") : (r.whatsappTemplateNoProgram || r.whatsappTemplate || "");
      var text = tpl.replace("{program}", program).replace("{name}", name).replace("{phone}", phone).replace("{message}", msg || "—");
      $("#formStatus").classList.add("show");
      window.open(waLink(DATA.settings, text), "_blank", "noopener");
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    loadAll().then(function () {
      var s = DATA.settings;
      document.title = (s.site && s.site.title) || document.title;
      var md = document.querySelector('meta[name="description"]');
      if (md && s.site && s.site.description) md.setAttribute("content", s.site.description);
      $("#main").innerHTML = renderHero() + renderFeatures() + renderPrograms() + renderTestimonials() +
        renderWork() + renderReels() + renderChannels() + renderNews() + renderAbout() + renderFaq() + renderRegister();
      $("#siteFooter").innerHTML = renderFooter();
      wire();
    }).catch(function (err) {
      console.error(err);
      $("#main").innerHTML = '<section class="section"><div class="container"><h1>Edu Design Academy</h1>' +
        "<p>تعذّر تحميل محتوى الموقع. إذا كنتم تفتحون الملف مباشرة من الجهاز، شغّلوه من خلال رابط الموقع أو سيرفر محلي.</p>" +
        '<p><a href="https://wa.me/201120728387">واتساب الأكاديمية</a></p></div></section>';
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
