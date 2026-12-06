/* Boshra Tech dashboard — decrypts window.DASHBOARD_LOCK (AES-GCM-256) and renders it. */
(function () {
  "use strict";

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
    confirmForget: false
  };
  if (qFilter && ["all", "waiting", "active", "held", "done"].indexOf(qFilter) !== -1) state.filter = qFilter;

  var LS = { key: "bt-key", salt: "bt-salt", data: "bt-data", lang: "bt-lang" };
  var LOCK = window.DASHBOARD_LOCK || null;

  var ICON = {
    lock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    warn: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2.5 20.5h19L12 3z"/><path d="M12 9.5v4.5"/><path d="M12 17.5h.01"/></svg>',
    ok: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    chart: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><rect x="3" y="12" width="4" height="8" rx="1"/><rect x="10" y="7" width="4" height="13" rx="1"/><rect x="17" y="3" width="4" height="17" rx="1"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4.4-4.4"/></svg>'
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
    return /[\u0600-\u06FF]/.test(String(txt || "")) ? "rtl" : "ltr";
  }
  function updLabel(n) { return state.lang === "en" && n === 1 ? "update" : t().upd; }
  function dayLabel(n) { return state.lang === "en" && n === 1 ? "day in" : t().day; }
  function nextStepText(p) {
    if (!p.next_step) return "";
    if (p.next_step.kind === "look") return t().nextLook + " " + fmtDay(p.next_step.date);
    return "";
  }
  function cardText(p) {
    return [p.title, p.title_ar, p.title_en, p.last_update_text, p.waiting_text,
            nextStepText(p), (p.linked_tasks || []).join(" "), p.progress + "%"].join(" ");
  }
  function projectTitle(p) {
    var k = state.lang === "ar" ? "title_ar" : "title_en";
    return p[k] || p.title;
  }
  function badge(p) {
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

  function showFatal(msg) {
    var app = document.getElementById("app");
    document.documentElement.lang = state.lang;
    document.documentElement.dir = t().dir;
    app.innerHTML = "";
    var w = el("div", "lock");
    w.innerHTML = '<img class="lock-ic" src="icons/icon-192.png" alt="">' +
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
    head.innerHTML = '<img class="lock-ic" src="icons/icon-192.png" alt="">' +
      "<h1>" + esc(t().appName) + "</h1>" +
      '<p class="lock-sub">' + esc(t().appSub) + "</p>";
    w.appendChild(head);

(function () {
  "use strict";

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
    confirmForget: false
  };
  if (qFilter && ["all", "waiting", "active", "held", "done"].indexOf(qFilter) !== -1) state.filter = qFilter;

  var LS = { key: "bt-key", salt: "bt-salt", data: "bt-data", lang: "bt-lang" };
  var LOCK = window.DASHBOARD_LOCK || null;

  var ICON = {
    lock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    warn: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2.5 20.5h19L12 3z"/><path d="M12 9.5v4.5"/><path d="M12 17.5h.01"/></svg>',
    ok: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    chart: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><rect x="3" y="12" width="4" height="8" rx="1"/><rect x="10" y="7" width="4" height="13" rx="1"/><rect x="17" y="3" width="4" height="17" rx="1"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4.4-4.4"/></svg>',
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

  function showFatal(msg) {
    var app = document.getElementById("app");
    document.documentElement.lang = state.lang;
    document.documentElement.dir = t().dir;
    app.innerHTML = "";
    var w = el("div", "lock");
    w.innerHTML = '<img class="lock-ic" src="icons/icon-192.png" alt="">' +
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
    head.innerHTML = '<img class="lock-ic" src="icons/icon-192.png" alt="">' +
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
    w.appendChild(langButton());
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
      '<img src="icons/icon-192.png" alt="">' +
      '<div class="t"><h1>' + esc(t().appName) + "</h1>" +
      '<p class="sub">' + esc(t().appSub) + " · " + esc(todayLabel()) + "</p></div>";
    h.appendChild(langButton());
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

  function waLink(p) {
    var title = p.title_ar || p.title || "";
    var msg = "عايز نكمل مشروع: " + title;
    var a = el("a", "wa-btn", ICON.chat + " " + esc(t().continueChat));
    a.href = "https://wa.me/16508702892?text=" + encodeURIComponent(msg);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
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

    c.appendChild(waLink(p));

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
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
  boot();
  probe();
  setInterval(probe, 60000);
})();
