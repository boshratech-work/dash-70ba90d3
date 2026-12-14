/* Boshra Tech dashboard — decrypts window.DASHBOARD_LOCK (AES-GCM-256) and renders it. */
(function () {
  "use strict";

  window.BT_BUILD = "2026-12-06T20:10+02:00";

  /* app icon: embedded PNG (same data URI as manifest.webmanifest), so no icon file is fetched */
  var LOGO = "data:image/png;base64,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";

  var S = {
    ar: {
      dir: "rtl", loc: "ar-EG",
      appName: "بشرى تك", appSub: "لوحة المشاريع",
      updated: "آخر تحديث", updatedNow: "دلوقتي",
      fresh: "البيانات محدّثة", staleTitle: "دي نسخة قديمة من البيانات",
      staleOffline: "مفيش نت، فالصفحة شغالة من النسخة المحفوظة على الموبايل.",
      staleOld: "آخر تحديث للبيانات كان قبل",
      weekTitle: "حصيلة الأسبوع", weekCap: "ملخص من يوم الأحد",
      showWeek: "حصيلة الأسبوع",
      t1: "مشاريع مفتوحة", t2: "اتحركت الأسبوع ده", t3: "مستني ردك", t4: "واقف مؤقتاً",
      weekFoot: "أكتر مشروع اتحرك: ",
      fAll: "الكل", fWait: "مستني ردك", fActive: "شغال", fHeld: "واقف", fDone: "اتسلّم",
      progress: "نسبة الإنجاز", lastUpdate: "آخر تحديث", next: "الخطوة الجاية", waiting: "المستني منك",
      nextLook: "مراجعة تانية", waitGeneric: "ردك على آخر سؤال بعتهولك",
      day: "يوم شغل", startedToday: "بدأ النهاردة", upd: "تحديث", child: "مهمة فرعية",
      show: "اعرض التفاصيل", hide: "اقفل التفاصيل",
      why: "النسبة دي تقدير محسوب من سجل تحديثات المشروع، مش رقم أدخله حد بيده.",
      bWait: "مستني ردك", bHeld: "واقف مؤقتاً", bDone: "اتسلّم", bActive: "شغال",
      empty: "مفيش مشاريع في الفلتر ده.",
      searchPh: "دوّر على مشروع أو كلمة", clearSearch: "امسح البحث", results: "نتيجة",
      noMatch: "مفيش مشروع مطابق للبحث.",
      foot1: "البيانات من سجل مشاريعك عندي، وبتتحدد لما أشغّل التحديث.",
      foot2: "من غير نت، الصفحة بتفتح من النسخة المحفوظة.",
      linked: "مهام مرتبطة",
      continueChat: "كمّل في المحادثة", summary: "ملخص",
      tg: "تليجرام", tgAria: "افتح محادتنا على تليجرام",
      tgScope: "تليجرام هيفتح على:", tgClear: "امسح المشروع من الزر",
      tgNote: "الرسالة اتنسخت — الصقها في شات تليجرام",
      tgCopy: "انسخ", tgMsg: "الرسالة جاهزة للصق:",
      origNote: "الملاحظة الأصلية",
      fromMemory: "من ملف المشروع في الذاكرة",
      memNote: "المشروع ده من ملفات الذاكرة عندي، مش من سجل مشاريع متابع، فمفيش نسبة إنجاز محسوبة.",
      bMemActive: "شغال", bMemSomeday: "مؤجل", bMemDone: "خلص",
      /* lock */
      lockTitle: "البيانات مشفّرة",
      lockSub: "اكتب كلمة السر مرة واحدة على الجهاز ده، وبعد كده هيفتح بضغطة.",
      lockPh: "كلمة السر", lockHint: "xxxxx-xxxxx-xxxxx-xxxxx", unlock: "افتح", unlocking: "بفك التشفير…",
      wrong: "كلمة السر غلط. جرّب تاني.",
      wrongSub: "مفيش حاجة اتمسحت، والبيانات لسه زي ما هي.",
      askAgain: "محتاج كلمة السر تاني على الجهاز ده.",
      wherePass: "كلمة السر محفوظة عندك في الـvault. لو مش لاقيها، اطلب مني واحدة جديدة.",
      noCrypto: "التشفير بيشتغل لما تفتح التطبيق من اللينك بتاعه، مش من ملف محفوظ.",
      noData: "ملف البيانات مش موجود. محتاج تحديث.",
      forget: "انسى الجهاز ده",
      forgetQ: "هتمسح كلمة السر من الجهاز. متأكد؟",
      yes: "أيوه", no: "لأ", cleared: "اتمسحت من الجهاز. اكتب كلمة السر عشان تفتح تاني.",
      loading: "لحظة…"
    },
    en: {
      dir: "ltr", loc: "en-GB",
      appName: "Boshra Tech", appSub: "Projects dashboard",
      updated: "Last updated", updatedNow: "just now",
      fresh: "Data is current", staleTitle: "This is an old copy of the data",
      staleOffline: "No internet, so the app is running from the copy saved on the phone.",
      staleOld: "The data was last updated",
      weekTitle: "This week", weekCap: "Sunday summary",
      showWeek: "This week",
      t1: "open projects", t2: "moved this week", t3: "waiting on you", t4: "on hold",
      weekFoot: "Most active: ",
      fAll: "All", fWait: "Waiting on you", fActive: "Active", fHeld: "On hold", fDone: "Delivered",
      progress: "Progress", lastUpdate: "Last update", next: "Next step", waiting: "Waiting on you",
      nextLook: "Next look at", waitGeneric: "your reply to my last question",
      day: "days in", startedToday: "started today", upd: "updates", child: "sub-tasks",
      show: "Show details", hide: "Hide details",
      why: "This percentage is estimated from the project's update log, not typed in by hand.",
      bWait: "Waiting on you", bHeld: "On hold", bDone: "Delivered", bActive: "Active",
      empty: "Nothing in this filter.",
      searchPh: "Search projects or text", clearSearch: "Clear search", results: "results",
      noMatch: "No project matches that search.",
      foot1: "Data comes from your project log and refreshes when I run the update.",
      foot2: "Offline, the app opens from the saved copy.",
      linked: "Linked work",
      continueChat: "Continue in chat", summary: "Summary",
      tg: "Telegram", tgAria: "Open our Telegram chat",
      tgScope: "Telegram will open on:", tgClear: "Clear the project from the button",
      tgNote: "Message copied - paste it into the Telegram chat",
      tgCopy: "Copy", tgMsg: "Message ready to paste:",
      origNote: "Original note",
      fromMemory: "from the project file in memory",
      memNote: "This project comes from my memory files, not a tracked project, so there is no progress figure.",
      bMemActive: "Active", bMemSomeday: "Someday", bMemDone: "Completed",
      /* lock */
      lockTitle: "The data is encrypted",
      lockSub: "Type the passphrase once on this device. After that it opens with one tap.",
      lockPh: "Passphrase", lockHint: "xxxxx-xxxxx-xxxxx-xxxxx", unlock: "Open", unlocking: "Decrypting…",
      wrong: "That passphrase is wrong. Try again.",
      wrongSub: "Nothing was erased. Your data is untouched.",
      askAgain: "This device needs the passphrase again.",
      wherePass: "The passphrase is saved in your vault. If you cannot find it, ask me for a new one.",
      noCrypto: "Decryption only works when the app is opened from its link, not from a saved file.",
      noData: "The data file is missing. It needs a refresh.",
      forget: "Forget this device",
      forgetQ: "This erases the passphrase from this device. Sure?",
      yes: "Yes", no: "No", cleared: "Cleared from this device. Enter the passphrase to open it again.",
      loading: "One moment…"
    }
  };

  var qs = new URLSearchParams(location.search);
  var forcedStale = qs.get("demo") === "stale";
  var qFilter = qs.get("f");
  var state = {
    offline: false,
    lang: (qs.get("lang") || localStorage.getItem("bt-lang") || "ar") === "en" ? "en" : "ar",
    filter: "all",
    query: (qs.get("q") || ""),
    open: {},
    showWeek: false,
    confirmForget: false,
    current: null,
    currentLoaded: false
  };
  if (qFilter && ["all", "waiting", "active", "held", "done"].indexOf(qFilter) !== -1) state.filter = qFilter;

  var LS = { key: "bt-key", salt: "bt-salt", data: "bt-data", lang: "bt-lang", current: "bt-current" };
  var LOCK = window.DASHBOARD_LOCK || null;

  var ICON = {
    lock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    warn: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2.5 20.5h19L12 3z"/><path d="M12 9.5v4.5"/><path d="M12 17.5h.01"/></svg>',
    ok: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    chart: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><rect x="3" y="12" width="4" height="8" rx="1"/><rect x="10" y="7" width="4" height="13" rx="1"/><rect x="17" y="3" width="4" height="17" rx="1"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4.4-4.4"/></svg>',
    wa: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.7z"/><path d="M9 8.6c.6-.2 1 .1 1.2.7l.5 1.3c.1.3 0 .6-.2.8l-.5.5c.5 1 1.4 1.9 2.4 2.4l.5-.5c.2-.2.5-.3.8-.2l1.3.5c.6.2.9.6.7 1.2-.2.7-.9 1.2-1.7 1.2-2.9 0-5.6-2.7-5.6-5.6 0-.8.5-1.5 1.2-1.7z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.7 7.4L3 21l2.2-5.2A8.5 8.5 0 1 1 21 11.5z"/></svg>'
  };

  function t() { return S[state.lang]; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function rel(iso) {
    if (!iso) return "";
    var d = new Date(iso), ms = Date.now() - d.getTime(), L = t().loc;
    var rtf;
    try { rtf = new Intl.RelativeTimeFormat(L, { numeric: "auto" }); } catch (e) { rtf = null; }
    var mins = Math.round(ms / 60000);
    if (!rtf) return new Date(iso).toLocaleDateString(L);
    if (Math.abs(mins) < 60) return rtf.format(-mins, "minute");
    var hrs = Math.round(mins / 60);
    if (Math.abs(hrs) < 24) return rtf.format(-hrs, "hour");
    return rtf.format(-Math.round(hrs / 24), "day");
  }
  function abs(iso) {
    if (!iso) return "";
    try {
      return new Intl.DateTimeFormat(t().loc, { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(new Date(iso));
    } catch (e) { return iso; }
  }
  function todayLabel() {
    try {
      return new Intl.DateTimeFormat(t().loc, { weekday: "long", day: "numeric", month: "long" }).format(new Date());
    } catch (e) { return ""; }
  }
  function fmtDay(d) {
    try {
      return new Intl.DateTimeFormat(t().loc, { weekday: "short", day: "numeric", month: "short" }).format(new Date(d + "T00:00:00"));
    } catch (e) { return d; }
  }
  function normalize(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
      .replace(/\u0649/g, "\u064A")
      .replace(/\u0629/g, "\u0647")
      .replace(/\s+/g, " ")
      .trim();
  }
  function dirOf(txt) {
    var s = String(txt || "");
    var ar = (s.match(/[\u0600-\u06FF]/g) || []).length;
    var la = (s.match(/[A-Za-z]/g) || []).length;
    return ar > la ? "rtl" : "ltr";
  }
  function updLabel(n) { return state.lang === "en" && n === 1 ? "update" : t().upd; }
  function dayLabel(n) { return state.lang === "en" && n === 1 ? "day in" : t().day; }
  function langDir() { return state.lang === "ar" ? "rtl" : "ltr"; }
  /* the card face reads in the page language: short written lines, not the raw log */
  function faceOf(p) {
    var f = (p.face && p.face[state.lang]) || {};
    return {
      summary: f.summary || "",
      next: f.next || "",
      waiting: f.waiting || ""
    };
  }
  function cardText(p) {
    var f = faceOf(p);
    return [p.title, p.title_ar, p.title_en, p.last_update_text, p.waiting_text, p.summary,
            p.memory_summary, f.summary, f.next, f.waiting,
            (p.linked_tasks || []).join(" "), p.progress + "%"].join(" ");
  }
  function projectTitle(p) {
    var k = state.lang === "ar" ? "title_ar" : "title_en";
    return p[k] || p.title;
  }
  function badge(p) {
    if (p.source === "memory") {
      var mk = { active: "bMemActive", someday: "bMemSomeday", completed: "bMemDone" }[p.memory_status || p.status] || "bMemActive";
      return '<span class="badge b-mem">' + esc(t()[mk]) + "</span>";
    }
    var m = { waiting: ["b-wait", "bWait"], held: ["b-held", "bHeld"], done: ["b-done", "bDone"], active: ["b-active", "bActive"] };
    var v = m[p.bucket] || m.active;
    return '<span class="badge ' + v[0] + '">' + esc(t()[v[1]]) + "</span>";
  }

  /* ------------------------------------------------------------------ crypto */
  function b64ToBytes(b64) {
    var bin = atob(b64), a = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
    return a;
  }
  function bytesToB64(bytes) {
    var a = new Uint8Array(bytes), s = "";
    for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
    return btoa(s);
  }
  function normPass(p) { return String(p || "").replace(/[\s\-]/g, "").toLowerCase(); }

  function deriveKey(pass) {
    var raw = new TextEncoder().encode(normPass(pass));
    return crypto.subtle.importKey("raw", raw, "PBKDF2", false, ["deriveKey"]).then(function (base) {
      return crypto.subtle.deriveKey(
        { name: "PBKDF2", salt: b64ToBytes(LOCK.kdf.salt), iterations: LOCK.kdf.iterations, hash: "SHA-256" },
        base, { name: "AES-GCM", length: 256 }, true, ["decrypt"]);
    });
  }
  function decryptWith(key) {
    return crypto.subtle.decrypt(
      { name: "AES-GCM", iv: b64ToBytes(LOCK.cipher.iv), tagLength: 128 },
      key, b64ToBytes(LOCK.payload)
    ).then(function (buf) {
      return JSON.parse(new TextDecoder("utf-8").decode(buf));
    });
  }
  function accept(data) {
    window.DASHBOARD_DATA = data;
    try { localStorage.setItem(LS.data, JSON.stringify(data)); } catch (e) {}
    if (!state.currentLoaded) {
      state.currentLoaded = true;
      var saved = null;
      try { saved = localStorage.getItem(LS.current); } catch (e) {}
      state.current = saved && data.projects.some(function (p) { return p.id === saved; }) ? saved : null;
    }
    render();
  }

  /* -------------------------------------------------------------- lock screen */
  function langButton() {
    var b = el("button", "langbtn", state.lang === "ar" ? "EN" : "ع");
    b.setAttribute("aria-label", "language");
    b.onclick = function () {
      state.lang = state.lang === "ar" ? "en" : "ar";
      localStorage.setItem(LS.lang, state.lang);
      if (window.DASHBOARD_DATA) render(); else showLock(state.lockMsg || "");
    };
    return b;
  }

  /* the project the header button will carry: last one he opened or searched into */
  function currentProject() {
    var d = window.DASHBOARD_DATA;
    if (!state.current || !d || !d.projects) return null;
    for (var i = 0; i < d.projects.length; i++) if (d.projects[i].id === state.current) return d.projects[i];
    return null;
  }
  var TG_URL = "https://t.me/instinct_telegram_bot";
  function tgHref(p) {
    var m = tgMessage(p);
    return p ? TG_URL + "?text=" + encodeURIComponent(m) : TG_URL;
  }
  function tgMessage(p) {
    return "عايز نكمل مشروع: " + ((p && (p.title_ar || p.title)) || "");
  }
  /* Telegram cannot carry a prefilled message into a bot chat, so the text is
     copied to the clipboard and the user pastes it. */
  function tgCopy(txt) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt)["catch"](function () { tgCopyFallback(txt); });
        return;
      }
    } catch (e) {}
    tgCopyFallback(txt);
  }
  function tgCopyFallback(txt) {
    try {
      var ta = document.createElement("textarea");
      ta.value = txt;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (e) {}
  }
  function tgToast(msg) {
    var old = document.getElementById("tgToast");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var d = el("div", "tg-toast", esc(msg));
    d.id = "tgToast";
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 8000);
  }
  function tgHandoff(p) {
    var pj = p || currentProject();
    if (!pj) return;
    tgCopy(tgMessage(pj));
    tgToast(t().tgNote);
  }
  function setCurrent(id) {
    if (state.current === id) return;
    state.current = id;
    try {
      if (id) localStorage.setItem(LS.current, id); else localStorage.removeItem(LS.current);
    } catch (e) {}
    refreshTgScope();
  }
  function refreshTgScope() {
    var p = currentProject();
    var a = document.querySelector(".hdr .wabtn");
    if (a) a.href = tgHref(p);
    var box = document.getElementById("tgScope");
    if (box) box.parentNode.replaceChild(tgScopeRow(p), box);
  }
  function tgScopeRow(p) {
    var row = el("div", "wascope");
    row.id = "tgScope";
    if (!p) { row.style.display = "none"; return row; }
    row.innerHTML = '<span class="ic">' + ICON.wa + "</span><span>" + esc(t().tgScope) + "</span><b>" +
      esc(projectTitle(p)) + "</b>";
    var x = el("button", "wa-x", "✕");
    x.setAttribute("aria-label", t().tgClear);
    x.onclick = function () { setCurrent(null); };
    row.appendChild(x);
    return row;
  }

  /* always-there way back into the Telegram conversation */
  function tgButton() {
    var a = el("a", "wabtn");
    a.href = tgHref(currentProject());
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", t().tgAria);
    a.innerHTML = ICON.wa + "<span>" + esc(t().tg) + "</span>";
    a.onclick = function () { tgHandoff(currentProject()); };
    return a;
  }

  function showFatal(msg) {
    var app = document.getElementById("app");
    document.documentElement.lang = state.lang;
    document.documentElement.dir = t().dir;
    app.innerHTML = "";
    var w = el("div", "lock");
    w.innerHTML = '<img class="lock-ic" src="' + LOGO + '" alt="">' +
      "<h1>" + esc(t().appName) + "</h1><p class=\"lock-sub\">" + esc(t().appSub) + "</p>" +
      '<div class="lock-card"><p class="err">' + esc(msg) + "</p></div>";
    w.appendChild(langButton());
    app.appendChild(w);
  }

  function showLock(msg) {
    state.lockMsg = msg || "";
    var app = document.getElementById("app");
    document.documentElement.lang = state.lang;
    document.documentElement.dir = t().dir;
    app.innerHTML = "";

    var w = el("div", "lock");
    var head = el("div", "lock-head");
    head.innerHTML = '<img class="lock-ic" src="' + LOGO + '" alt="">' +
      "<h1>" + esc(t().appName) + "</h1>" +
      '<p class="lock-sub">' + esc(t().appSub) + "</p>";
    w.appendChild(head);

    var card = el("div", "lock-card");
    card.innerHTML = "<h2>" + ICON.lock + " " + esc(t().lockTitle) + "</h2><p class=\"lock-txt\">" + esc(t().lockSub) + "</p>";

    var lbl = el("label", "lock-label", esc(t().lockPh));
    lbl.setAttribute("for", "lock-pass");
    card.appendChild(lbl);

    var input = el("input", "lock-input");
    input.type = "password";
    input.id = "lock-pass";
    input.placeholder = t().lockHint;
    input.setAttribute("aria-label", t().lockPh);
    input.setAttribute("autocomplete", "current-password");
    input.setAttribute("autocapitalize", "off");
    input.setAttribute("autocorrect", "off");
    input.setAttribute("spellcheck", "false");
    input.setAttribute("dir", "ltr");
    card.appendChild(input);

    var btn = el("button", "unlock-btn", esc(t().unlock));
    card.appendChild(btn);

    var err = el("div", "err");
    if (msg) err.innerHTML = "<b>" + esc(msg) + "</b>" + (msg === t().wrong ? "<br>" + esc(t().wrongSub) : "");
    card.appendChild(err);

    function submit() {
      var pass = input.value;
      if (!pass) { input.focus(); return; }
      btn.disabled = true;
      input.disabled = true;
      btn.innerHTML = esc(t().unlocking);
      err.innerHTML = "";
      deriveKey(pass).then(function (key) {
        return decryptWith(key).then(function (data) {
          return crypto.subtle.exportKey("raw", key).then(function (raw) {
            try {
              localStorage.setItem(LS.key, bytesToB64(raw));
              localStorage.setItem(LS.salt, LOCK.kdf.salt);
            } catch (e) {}
            state.lockMsg = "";
            accept(data);
          });
        });
      }).catch(function () {
        btn.disabled = false;
        input.disabled = false;
        btn.innerHTML = esc(t().unlock);
        err.innerHTML = "<b>" + esc(t().wrong) + "</b><br>" + esc(t().wrongSub);
        input.select();
      });
    }
    btn.onclick = submit;
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); submit(); }
    });

    w.appendChild(card);
    var note = el("p", "lock-note", esc(t().wherePass));
    w.appendChild(note);
    var lrow = el("div", "lock-actions");
    lrow.appendChild(tgButton());
    lrow.appendChild(langButton());
    w.appendChild(lrow);
    app.appendChild(w);
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 120);
  }

  function unlockWithStoredKey(b64) {
    return crypto.subtle.importKey("raw", b64ToBytes(b64), { name: "AES-GCM" }, true, ["decrypt"]).then(function (key) {
      return decryptWith(key).then(function (data) { accept(data); });
    }).catch(function () {
      if (navigator.onLine === false) {
        var cached = null;
        try { cached = localStorage.getItem(LS.data); } catch (e) {}
        if (cached) { accept(JSON.parse(cached)); return; }
      }
      showLock(t().askAgain);
    });
  }

  function forgetDevice() {
    [LS.key, LS.salt, LS.data].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
    window.DASHBOARD_DATA = null;
    state.confirmForget = false;
    showLock(t().cleared);
  }

  /* ------------------------------------------------------------------ dashboard */
  function header(d) {
    var h = el("div", "hdr");
    h.innerHTML =
      '<img src="' + LOGO + '" alt="">' +
      '<div class="t"><h1>' + esc(t().appName) + "</h1>" +
      '<p class="sub">' + esc(t().appSub) + " · " + esc(todayLabel()) + "</p></div>";
    var btns = el("div", "hdr-btns");
    btns.appendChild(tgButton());
    btns.appendChild(langButton());
    h.appendChild(btns);
    return h;
  }

  function statusBanner(d) {
    var ageH = (Date.now() - new Date(d.generated_at).getTime()) / 3600000;
    var offline = state.offline || navigator.onLine === false;
    var stale = offline || forcedStale || ageH > 20;
    var b = el("div", "banner" + (stale ? "" : " ok"));
    if (stale) {
      var why = offline || forcedStale ? t().staleOffline : (t().staleOld + " " + rel(d.generated_at) + ".");
      b.innerHTML = '<span class="ic">' + ICON.warn + '</span><div><b>' + esc(t().staleTitle) + "</b><br>" +
        esc(why) + " " + esc(t().updated) + ": " + esc(abs(d.generated_at)) + "</div>";
    } else {
      b.innerHTML = '<span class="ic">' + ICON.ok + '</span><div><b>' + esc(t().fresh) + "</b> · " +
        esc(t().updated) + " " + esc(rel(d.generated_at)) + "</div>";
    }
    return b;
  }

  function tile(n, label) {
    return '<div class="tile"><div class="n">' + esc(n == null ? 0 : n) + '</div><div class="l">' + esc(label) + "</div></div>";
  }
  function weekCard(d) {
    var w = d.weekly || {}, c = el("div", "week");
    var mover = w.top_mover ? (state.lang === "ar" ? w.top_mover.ar : w.top_mover.en) : "";
    c.innerHTML =
      "<h2>" + ICON.chart + " " + esc(t().weekTitle) + "</h2>" +
      '<p class="cap">' + esc(t().weekCap) + "</p>" +
      '<div class="tiles">' +
      tile(w.open, t().t1) + tile(w.moved, t().t2) + tile(w.waiting, t().t3) + tile(w.held, t().t4) +
      "</div>" +
      (mover ? '<p class="foot">' + esc(t().weekFoot) + esc(mover) + "</p>" : "");
    return c;
  }

  function searchBar() {
    var wrap = el("div", "search");
    var input = el("input", "search-input");
    input.type = "search";
    input.value = state.query || "";
    input.placeholder = t().searchPh;
    input.setAttribute("aria-label", t().searchPh);
    input.setAttribute("autocomplete", "off");
    input.setAttribute("autocorrect", "off");
    input.setAttribute("spellcheck", "false");
    input.setAttribute("enterkeyhint", "search");
    input.setAttribute("dir", "auto");
    var clear = el("button", "search-clear", "\u00D7");
    clear.setAttribute("aria-label", t().clearSearch);
    clear.style.display = input.value ? "flex" : "none";
    input.oninput = function () {
      state.query = input.value;
      clear.style.display = input.value ? "flex" : "none";
      fillList();
    };
    clear.onclick = function () {
      state.query = "";
      input.value = "";
      clear.style.display = "none";
      fillList();
      input.focus();
    };
    wrap.appendChild(el("span", "search-ic", ICON.search));
    wrap.appendChild(input);
    wrap.appendChild(clear);
    return wrap;
  }

  function fillList() {
    var d = window.DASHBOARD_DATA;
    var box = document.getElementById("list");
    if (!box || !d || !d.projects) return;
    box.innerHTML = "";
    var q = normalize(state.query);
    var tokens = q ? q.split(" ").filter(Boolean) : [];
    var list = d.projects.filter(function (p) {
      if (state.filter !== "all" && p.bucket !== state.filter) return false;
      if (!tokens.length) return true;
      var hay = normalize(cardText(p));
      return tokens.every(function (tok) { return hay.indexOf(tok) !== -1; });
    }).sort(function (a, b) {
      var order = { waiting: 0, active: 1, held: 2, done: 3 };
      var oa = order[a.bucket] == null ? 1 : order[a.bucket], ob = order[b.bucket] == null ? 1 : order[b.bucket];
      if (oa !== ob) return oa - ob;
      return new Date(b.last_update_at || 0) - new Date(a.last_update_at || 0);
    });
    if (qs.get("open") === "1" && !state.openedFirst && list.length) { state.open[list[0].id] = true; state.openedFirst = true; }
    if (!list.length) {
      box.appendChild(el("div", "empty", esc(tokens.length ? t().noMatch : t().empty)));
      return;
    }
    if (tokens.length) box.appendChild(el("div", "count", list.length + " " + esc(t().results)));
    list.forEach(function (p) { box.appendChild(card(p)); });
    if (tokens.length && list.length === 1 && state.current !== list[0].id) setCurrent(list[0].id);
  }

  function filters(d) {
    var counts = d.counts || {};
    var defs = [["all", t().fAll, counts.open], ["waiting", t().fWait, counts.waiting], ["active", t().fActive, counts.active], ["held", t().fHeld, counts.held], ["done", t().fDone, counts.done]];
    var row = el("div", "filters");
    defs.forEach(function (f) {
      if (f[0] !== "all" && !f[2]) return;
      var b = el("button", "chip", esc(f[1]) + (f[2] != null ? '<span class="c">' + esc(f[2]) + "</span>" : ""));
      b.setAttribute("aria-pressed", state.filter === f[0] ? "true" : "false");
      b.onclick = function () { state.filter = f[0]; render(); };
      row.appendChild(b);
    });
    return row;
  }

  function tgLink(p) {
    var a = el("a", "wa-btn", ICON.chat + " " + esc(t().continueChat));
    a.href = tgHref(p);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.onclick = function () { tgHandoff(p); };
    return a;
  }

  /* the exact line is always on screen, so a blocked clipboard still leaves him
     something he can long-press and copy by hand */
  function tgMsgRow(p) {
    var wrap = el("div", "tg-msg");
    var lab = el("div", "tg-lab", esc(t().tgMsg));
    var row = el("div", "tg-row");
    var txt = el("div", "tg-text", esc(tgMessage(p)));
    txt.setAttribute("dir", "rtl");
    var b = el("button", "tg-copy", esc(t().tgCopy));
    b.type = "button";
    b.setAttribute("aria-label", t().tgCopy);
    b.onclick = function (ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      tgCopy(tgMessage(p));
      tgToast(t().tgNote);
    };
    row.appendChild(txt);
    row.appendChild(b);
    wrap.appendChild(lab);
    wrap.appendChild(row);
    return wrap;
  }

  function card(p) {
    var c = el("div", "card bucket-" + (p.bucket || "active"));
    var isMem = p.source === "memory";
    var pct = p.progress == null ? null : p.progress;
    var fc = faceOf(p);
    var nums = [];
    if (!isMem) {
      if (p.days_active === 0) nums.push(esc(t().startedToday));
      else if (p.days_active != null) nums.push("<b>" + esc(p.days_active) + "</b> " + esc(dayLabel(p.days_active)));
      if (p.updates_count != null) nums.push("<b>" + esc(p.updates_count) + "</b> " + esc(updLabel(p.updates_count)));
      if (p.children_open) nums.push("<b>" + esc(p.children_open) + "</b> " + esc(t().child));
    }

    var html =
      '<div class="top"><h3>' + esc(projectTitle(p)) + "</h3>" + badge(p) + "</div>" +
      '<div class="prog"><div class="row"><span>' + esc(t().progress) + "</span><span class=\"pct\">" +
      (pct == null ? "—" : esc(pct) + "%") + "</span></div>" +
      '<div class="bar' + (pct == null ? " bar-na" : "") + '"><i style="width:' + (pct == null ? 0 : pct) + '%"></i></div></div>' +
      '<div class="meta">' +
      '<div><span class="k">' + esc(t().lastUpdate) + "</span><span class=\"v\" dir=\"" + dirOf(rel(p.last_update_at)) + "\">" + esc(rel(p.last_update_at)) + " · " + esc(abs(p.last_update_at)) + "</span></div>" +
      (fc.summary ? '<div><span class="k">' + esc(t().summary) + '</span><span class="v" dir="' + langDir() + '">' + esc(fc.summary) + "</span></div>" : "") +
      (fc.waiting ? '<div><span class="k">' + esc(t().waiting) + '</span><span class="v q" dir="' + langDir() + '">' + esc(fc.waiting) + "</span></div>" : "") +
      (fc.next ? '<div><span class="k">' + esc(t().next) + '</span><span class="v" dir="' + langDir() + '">' + esc(fc.next) + "</span></div>" : "") +
      "</div>" +
      (nums.length ? '<div class="nums">' + nums.join(" · ") + "</div>" : "");
    c.innerHTML = html;

    c.onclick = function (ev) {
      setCurrent(p.id);
    };
    c.appendChild(tgLink(p));
    c.appendChild(tgMsgRow(p));

    var hasDetails = (p.updates && p.updates.length) || isMem;
    if (hasDetails) {
      var btn = el("button", "more", esc(state.open[p.id] ? t().hide : t().show));
      btn.onclick = function () { state.open[p.id] = !state.open[p.id]; fillList(); };
      c.appendChild(btn);
    }
    if (state.open[p.id]) {
      var det = el("div", "details");
      if (isMem) {
        if (p.summary) {
          det.appendChild(el("div", "k-orig", esc(t().origNote)));
          var sm = el("div", "upd", esc(p.summary));
          sm.setAttribute("dir", dirOf(p.summary));
          det.appendChild(sm);
        }
        det.appendChild(el("div", "why", esc(t().memNote)));
      } else {
        if (p.updates && p.updates.length) det.appendChild(el("div", "k-orig", esc(t().origNote)));
        (p.updates || []).slice(0, 4).forEach(function (u) {
          var uu = el("div", "upd", "<b>" + esc(abs(u.at)) + "</b>" + esc(u.text));
          uu.setAttribute("dir", dirOf(u.text));
          det.appendChild(uu);
        });
        if (p.memory_summary) {
          det.appendChild(el("div", "why", esc(t().fromMemory) + ": " + esc(p.memory_summary)));
        }
        if (p.linked_tasks && p.linked_tasks.length) {
          det.appendChild(el("div", "why", esc(t().linked) + ": " + esc(p.linked_tasks.join(" · "))));
        }
        det.appendChild(el("div", "why", esc(t().why)));
      }
      c.appendChild(det);
    }
    return c;
  }

  function forgetRow() {
    var w = el("div", "forget");
    if (state.confirmForget) {
      w.appendChild(el("span", "forget-q", esc(t().forgetQ)));
      var yes = el("button", "fg fg-yes", esc(t().yes));
      yes.onclick = forgetDevice;
      var no = el("button", "fg", esc(t().no));
      no.onclick = function () { state.confirmForget = false; render(); };
      w.appendChild(yes);
      w.appendChild(no);
    } else {
      var b = el("button", "fg", esc(t().forget));
      b.onclick = function () { state.confirmForget = true; render(); };
      w.appendChild(b);
    }
    return w;
  }

  function render() {
    var d = window.DASHBOARD_DATA;
    if (!d || !d.projects) { showLock(state.lockMsg || ""); return; }
    var app = document.getElementById("app");
    var L = t();
    document.documentElement.lang = state.lang;
    document.documentElement.dir = L.dir;
    app.innerHTML = "";

    app.appendChild(header(d));
    app.appendChild(tgScopeRow(currentProject()));
    app.appendChild(statusBanner(d));

    var isSunday = new Date().getDay() === 0;
    if (isSunday || state.showWeek) {
      app.appendChild(weekCard(d));
    } else {
      var wb = el("button", "langbtn", ICON.chart + " " + esc(L.showWeek));
      wb.style.marginBottom = "12px";
      wb.onclick = function () { state.showWeek = true; render(); };
      app.appendChild(wb);
    }

    app.appendChild(searchBar());
    app.appendChild(filters(d));
    var box = el("div");
    box.id = "list";
    app.appendChild(box);
    fillList();

    var f = el("div", "foot",
      esc(L.foot1) + "<br>" + esc(L.foot2) + '<span class="dot">·</span>' + esc(L.updated) + " " + esc(abs(d.generated_at)));
    app.appendChild(f);
    app.appendChild(forgetRow());
  }

  /* ---------------------------------------------------------------- boot */
  function probe() {
    fetch("ping.txt?probe=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return !!r && r.ok; })
      .catch(function () { return false; })
      .then(function (ok) {
        var off = !ok;
        if (off !== state.offline) { state.offline = off; if (window.DASHBOARD_DATA) render(); }
      });
  }

  function boot() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = t().dir;
    if (!window.crypto || !crypto.subtle || !crypto.subtle.deriveKey) { showFatal(t().noCrypto); return; }
    if (!LOCK || !LOCK.payload) { showFatal(t().noData); return; }

    var savedKey = null, savedSalt = null;
    try { savedKey = localStorage.getItem(LS.key); savedSalt = localStorage.getItem(LS.salt); } catch (e) {}

    if (savedKey && savedSalt === LOCK.kdf.salt) { unlockWithStoredKey(savedKey); }
    else {
      if (savedKey && savedSalt !== LOCK.kdf.salt) { try { localStorage.removeItem(LS.key); } catch (e) {} }
      showLock(state.lockMsg || "");
    }
  }

  window.addEventListener("online", function () { probe(); });
  window.addEventListener("offline", function () { state.offline = true; if (window.DASHBOARD_DATA) render(); });
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
        .then(function (reg) { if (reg && reg.update) return reg.update().catch(function () {}); })
        .catch(function () {});
    });
  }
  boot();
  probe();
  setInterval(probe, 60000);
})();
