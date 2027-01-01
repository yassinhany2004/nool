/* nool site — no framework, no dependencies */
(function () {
  "use strict";

  var I18N = {
    en: {
      "a11y.skip": "Skip to content", "a11y.copy": "Copy",
      "nav.features": "Features", "nav.install": "Install", "nav.personas": "Personas",
      "nav.providers": "Providers", "nav.faq": "FAQ", "nav.get": "Get nool",
      "hero.eyebrow": "single file · python 3.8+ · no server",
      "hero.title": "The coding agent that lives in your terminal.",
      "hero.sub": "nool reads your files, edits them, runs commands and keeps going until the job is done. Bring any OpenAI-compatible provider, pick one of 67 personas, and never click <em>approve</em> again.",
      "hero.cta1": "Install it", "hero.cta2": "See a real run",
      "hero.note": "Windows, macOS and Linux. Keys stay on your machine in <code>~/.nool/keys.json</code>.",
      "stat.personas": "personas", "stat.providers": "providers", "stat.models": "models", "stat.tools": "tools",
      "feat.title": "It does the work, not just the talking",
      "feat.sub": "A small agent loop with real tools and no permission theatre. Same shape as the big terminals, one file you can read in an afternoon.",
      "f1.title": "Real tools",
      "f1.body": "read, write, edit, ls, glob, grep, bash and todo. Every call returns real output the model has to look at before it continues.",
      "f2.title": "No approval prompts",
      "f2.body": "It edits and runs without stopping to ask. Nothing is sandboxed and nothing is hidden: you see each tool call and its output as it happens.",
      "f3.title": "Any OpenAI-compatible endpoint",
      "f3.body": "A base URL, a key, a model id. Chat Completions or the newer Responses API, chosen per provider in the data file.",
      "f4.title": "Your 67 personas",
      "f4.body": "Straight from your studio export: 16 built-in and 51 of your own, each with its system prompt and temperature. Switch with <code>/persona</code>.",
      "f5.title": "Sessions that survive",
      "f5.body": "Every turn is saved to <code>~/.nool/sessions</code>. Come back with <code>nool -c</code>, or pick one from <code>/sessions</code> and keep going.",
      "f6.title": "One file, no dependencies",
      "f6.body": "Python standard library only. No venv, no node, no build step. Copy <code>nool.py</code> anywhere and run it.",
      "inst.title": "Install",
      "inst.sub": "Two files matter: <code>nool.py</code> and <code>data/</code>. The installer just puts them somewhere tidy and adds a <code>nool</code> command to your PATH.",
      "inst.w1.t": "Unzip the download",
      "inst.w1.b": "Put the folder at <code>%USERPROFILE%\\nool</code>. You should see <code>nool.py</code>, <code>nool.cmd</code>, <code>install.ps1</code> and <code>data\\</code>.",
      "inst.w2.t": "Run the installer once",
      "inst.w2.b": "In PowerShell, inside that folder:",
      "inst.w3.t": "Add your key",
      "inst.w3.b": "One key per provider, typed once, input hidden:",
      "inst.w4.t": "Open a project and talk",
      "inst.u1.t": "Unzip it", "inst.u2.t": "Install the command",
      "inst.u3.t": "Add your key", "inst.u4.t": "Run it in a project",
      "inst.req.t": "What it needs",
      "inst.req.1": "Python 3.8 or newer. On Windows, install from python.org and tick “Add python.exe to PATH”.",
      "inst.req.2": "One API key from any provider in your list. Nothing else, no account with us.",
      "inst.req.3": "Optional: Git Bash on Windows, so the <code>bash</code> tool runs real bash instead of <code>cmd</code>.",
      "run.title": "A real run, not a mock-up",
      "run.sub": "This is the actual terminal output from the build: a scripted provider replaying a full task, and a live model on a free endpoint doing a smaller one (that endpoint allows one request at a time, so it was cut short). Nothing was edited by hand.",
      "run.tab1": "Scripted provider · full task", "run.tab2": "Live model · cut short by the free endpoint", "run.tab3": "Responses API",
      "per.title": "The personas you already have",
      "per.sub": "Loaded from <code>data/personas.json</code>, not baked into the code. 16 built-in, 51 yours, each with its own system prompt and temperature.",
      "per.count": "personas", "per.search": "Search by name or id",
      "per.f.all": "All", "per.f.builtin": "Built-in", "per.f.mine": "Mine", "per.f.ar": "Arabic", "per.f.en": "English",
      "per.empty": "Nothing matches that search.", "per.show": "show prompt", "per.hide": "hide prompt",
      "prov.title": "Your providers, your keys",
      "prov.sub": "{providers} providers and {models} models, read from <code>data/providers.json</code>. Keys live in <code>~/.nool/keys.json</code> and are keyed per provider id, so two accounts on the same base URL stay separate.",
      "prov.models": "models", "prov.default": "default", "prov.addkey": "add key:",
      "prov.note.t": "Two things that trip up other clients",
      "prov.note.b": "Jarvis and XingChi speak the Responses API, not Chat Completions; nool reads the protocol from the provider entry and switches wire format. CoArena and مجانا share a base URL with different keys, so the tool never keys anything by URL alone.",
      "how.title": "How a turn works",
      "how.1.t": "You type", "how.1.b": "Plain words in the directory you care about. <code>/persona</code> and <code>/model</code> switch behaviour mid-session.",
      "how.2.t": "It calls tools", "how.2.b": "The model asks for a file read or a command; nool runs it and feeds back the real output, streaming as it goes.",
      "how.3.t": "It loops until done", "how.3.b": "Edit, run, read the error, fix it. The session is saved every turn, so a crash costs you nothing.",
      "faq.title": "Questions",
      "q1.q": "Does it really never ask for permission?",
      "q1.a": "Correct. There is no approval layer at all: no “allow this edit?”, no “run this command?”. It writes and executes, and shows you every call. Only run it on code you are willing to let an agent touch.",
      "q2.q": "Where are my keys?",
      "q2.a": "In <code>~/.nool/keys.json</code>, one entry per provider id, written with owner-only permissions. They are never sent anywhere except to the provider you selected.",
      "q3.q": "What if my provider is not in the list?",
      "q3.a": "Add an entry to <code>data/providers.json</code> (or <code>~/.nool/providers.json</code>): name, protocol, base URL, models. Anything that speaks OpenAI Chat Completions or the Responses API works.",
      "q4.q": "Does it work on Windows?",
      "q4.a": "Yes, in cmd, PowerShell or Windows Terminal. The <code>bash</code> tool uses Git Bash when it is installed and falls back to <code>cmd</code>.",
      "q5.q": "How is this different from OpenCode?",
      "q5.a": "Same shape, smaller: one Python file instead of a TypeScript app, your persona library built in, no permission prompts, and a provider list that already knows about the Responses API.",
      "q6.q": "Can it break my project?",
      "q6.a": "It can, and it runs as you, with your permissions. Keep projects in git and commit before a big session. The agent is told to read before it edits and to run tests after.",
      "foot.note": "One file, your providers, your personas. Built for the terminal."
    },
    ar: {
      "a11y.skip": "تخطَّ إلى المحتوى", "a11y.copy": "نسخ",
      "nav.features": "المزايا", "nav.install": "التثبيت", "nav.personas": "الشخصيات",
      "nav.providers": "المزودون", "nav.faq": "أسئلة", "nav.get": "حمّل nool",
      "hero.eyebrow": "ملف واحد · بايثون 3.8+ · بدون سيرفر",
      "hero.title": "وكيل البرمجة اللي عايش جوه الترمنال بتاعك.",
      "hero.sub": "nool بيقرأ ملفاتك، بيعدّل فيها، بيشغّل الأوامر، وبيكمّل لحد ما الشغل يخلص. اربط أي مزود متوافق مع OpenAI، اختار شخصية من 67، وبلاش زرار <em>موافقة</em> تاني.",
      "hero.cta1": "ثبّته", "hero.cta2": "شوف جلسة حقيقية",
      "hero.note": "ويندوز وماك ولينكس. المفاتيح بتفضل على جهازك في <code>~/.nool/keys.json</code>.",
      "stat.personas": "شخصية", "stat.providers": "مزودين", "stat.models": "موديل", "stat.tools": "أدوات",
      "feat.title": "بيشتغل، مش بس بيتكلم",
      "feat.sub": "حلقة وكيل صغيرة بأدوات حقيقية وبدون مسرح موافقات. نفس شكل الترمنالات الكبيرة، لكن ملف واحد تقدر تقرأه في نص يوم.",
      "f1.title": "أدوات حقيقية",
      "f1.body": "read وwrite وedit وls وglob وgrep وbash وtodo. كل نداء بيرجّع مخرجات حقيقية والموديل لازم يبصّلها قبل ما يكمّل.",
      "f2.title": "بدون طلبات موافقة",
      "f2.body": "بيعدّل ويشغّل من غير ما يقف يسأل. مفيش صندوق رمل ومفيش حاجة مخفية: بتشوف كل نداء أداة ونتيجته وقت حدوثها.",
      "f3.title": "أي مزود متوافق مع OpenAI",
      "f3.body": "عنوان، مفتاح، اسم موديل. Chat Completions أو Responses API الأحدث، بيتحدد لكل مزود في ملف البيانات.",
      "f4.title": "شخصياتك الـ67",
      "f4.body": "من تصدير الاستوديو بتاعك زي ما هو: 16 جاهزة و51 بتوعك، لكل واحدة برومبت سيستم ودرجة حرارة. بدّل بـ<code>/persona</code>.",
      "f5.title": "جلسات بتفضل محفوظة",
      "f5.body": "كل دور بيتحفظ في <code>~/.nool/sessions</code>. ارجع بـ<code>nool -c</code>، أو اختار جلسة من <code>/sessions</code> وكمّل.",
      "f6.title": "ملف واحد، بدون مكتبات",
      "f6.body": "مكتبة بايثون القياسية بس. لا venv ولا node ولا خطوة بناء. انسخ <code>nool.py</code> في أي مكان وشغّله.",
      "inst.title": "التثبيت",
      "inst.sub": "ملفين هما المهمين: <code>nool.py</code> و<code>data/</code>. المُثبِّت بيحطهم في مكان مرتب وبيضيف أمر <code>nool</code> للـPATH.",
      "inst.w1.t": "فك ضغط الملف",
      "inst.w1.b": "حط الفولدر في <code>%USERPROFILE%\\nool</code>. المفروض تشوف <code>nool.py</code> و<code>nool.cmd</code> و<code>install.ps1</code> و<code>data\\</code>.",
      "inst.w2.t": "شغّل المُثبِّت مرة واحدة",
      "inst.w2.b": "في PowerShell، من جوه الفولدر ده:",
      "inst.w3.t": "ضيف المفتاح",
      "inst.w3.b": "مفتاح لكل مزود، بيتكتب مرة واحدة والكتابة مخفية:",
      "inst.w4.t": "افتح مشروع وابدأ",
      "inst.u1.t": "فك الضغط", "inst.u2.t": "ثبّت الأمر",
      "inst.u3.t": "ضيف المفتاح", "inst.u4.t": "شغّله في مشروع",
      "inst.req.t": "محتاج إيه",
      "inst.req.1": "بايثون 3.8 أو أحدث. على ويندوز ثبّته من python.org وفعّل “Add python.exe to PATH”.",
      "inst.req.2": "مفتاح API من أي مزود في قائمتك. مش محتاج حساب عندنا ولا أي حاجة تانية.",
      "inst.req.3": "اختياري: Git Bash على ويندوز، عشان أداة <code>bash</code> تشغّل bash حقيقي بدل <code>cmd</code>.",
      "run.title": "جلسة حقيقية، مش تصميم",
      "run.sub": "ده خرج الترمنال الفعلي من البناء: مزود مبرمج بي replay لمهمة كاملة، وموديل حقيقي على نقطة مجانية بيعمل مهمة أصغر (النقطة دي بتسمح بطلب واحد في نفس الوقت، فاتقطع). مفيش حاجة اتعدّلت بإيدي.",
      "run.tab1": "مزود مبرمج · مهمة كاملة", "run.tab2": "موديل حقيقي · اتقطع بسبب النقطة المجانية", "run.tab3": "Responses API",
      "per.title": "الشخصيات اللي عندك بالفعل",
      "per.sub": "بتتحمّل من <code>data/personas.json</code>، مش مكتوبة جوه الكود. 16 جاهزة و51 بتوعك، لكل واحدة برومبت ودرجة حرارة.",
      "per.count": "شخصية", "per.search": "ابحث بالاسم أو بالـid",
      "per.f.all": "الكل", "per.f.builtin": "جاهزة", "per.f.mine": "بتوعي", "per.f.ar": "عربي", "per.f.en": "إنجليزي",
      "per.empty": "مفيش حاجة مطابقة للبحث.", "per.show": "شوف البرومبت", "per.hide": "اقفل البرومبت",
      "prov.title": "مزودوك، مفاتيحك",
      "prov.sub": "{providers} مزودين و{models} موديل، بتتقري من <code>data/providers.json</code>. المفاتيح في <code>~/.nool/keys.json</code> ومربوطة بمعرّف المزود، فحسابين على نفس العنوان بيفضلوا منفصلين.",
      "prov.models": "موديل", "prov.default": "الافتراضي", "prov.addkey": "ضيف المفتاح:",
      "prov.note.t": "حاجتين بيوقعوا أي عميل تاني",
      "prov.note.b": "Jarvis وXingChi بيتكلموا Responses API مش Chat Completions؛ nool بيقرأ البروتوكول من بيانات المزود وبيبدّل صيغة الاتصال. وCoArena و«مجانا» ليهم نفس العنوان بمفاتيح مختلفة، فالأداة عمرها ما بتربط المفتاح بالعنوان لوحده.",
      "how.title": "إزاي الدور بيمشي",
      "how.1.t": "انت بتكتب", "how.1.b": "كلام عادي في الفولدر اللي يهمك. <code>/persona</code> و<code>/model</code> بيغيّروا السلوك في نص الجلسة.",
      "how.2.t": "بينادي الأدوات", "how.2.b": "الموديل بيطلب قراءة ملف أو أمر؛ nool بينفّذه ويرجّعله الخرج الحقيقي، مع بثّ مباشر.",
      "how.3.t": "بيكرر لحد ما يخلص", "how.3.b": "عدّل، شغّل، اقرأ الخطأ، صلّح. الجلسة بتتحفظ كل دور، فأي كراش مش بيضيّع حاجة.",
      "faq.title": "أسئلة",
      "q1.q": "بجد ما بيطلبش إذن أبداً؟",
      "q1.a": "صح. مفيش طبقة موافقات خالص: لا «أعدّل الملف ده؟» ولا «أشغّل الأمر ده؟». بيكتب وينفّذ، وبيعرضلك كل نداء. شغّله على كود انت مستعد إن وكيل يلمسه.",
      "q2.q": "مفاتيحي فين؟",
      "q2.a": "في <code>~/.nool/keys.json</code>، مدخل لكل مزود، بصلاحيات المالك بس. مش بتتبعت لأي مكان غير المزود اللي انت اختارته.",
      "q3.q": "لو المزود بتاعي مش في القائمة؟",
      "q3.a": "ضيف مدخل في <code>data/providers.json</code> أو <code>~/.nool/providers.json</code>: اسم، بروتوكول، عنوان، موديلات. أي حاجة بتتكلم OpenAI Chat Completions أو Responses API هتشتغل.",
      "q4.q": "بيشتغل على ويندوز؟",
      "q4.a": "أيوه، في cmd وPowerShell وWindows Terminal. أداة <code>bash</code> بتستخدم Git Bash لو موجود وترجع لـ<code>cmd</code> لو مش موجود.",
      "q5.q": "إيه الفرق عن OpenCode؟",
      "q5.a": "نفس الشكل بس أصغر: ملف بايثون واحد بدل تطبيق TypeScript، ومكتبة شخصياتك جواه، وبدون طلبات موافقة، وقائمة مزودين عارفة Responses API من الأول.",
      "q6.q": "ممكن يخرّب المشروع؟",
      "q6.a": "ممكن، وبيشتغل بصلاحياتك. خلّي المشاريع على git واعمل commit قبل أي جلسة كبيرة. الوكيل متقاله يقرأ قبل ما يعدّل ويشغّل الاختبارات بعد كده.",
      "foot.note": "ملف واحد، مزودوك، شخصياتك. مبني للترمنال."
    }
  };

  var lang = "en";
  try { lang = localStorage.getItem("nool-lang") || "en"; } catch (e) {}
  if (!document.documentElement.hasAttribute("data-lang")) { lang = "en"; }

  function applyLang(next) {
    lang = next === "ar" ? "ar" : "en";
    try { localStorage.setItem("nool-lang", lang); } catch (e) {}
    var dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] === undefined) return;
      var txt = dict[k];
      var c = (window.NOOL_DATA && window.NOOL_DATA.counts) || {};
      if (txt.indexOf("{providers}") !== -1 || txt.indexOf("{models}") !== -1) {
        txt = txt.replace("{providers}", c.providers || "").replace("{models}", c.models || "");
      }
      el.innerHTML = txt;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (dict[k] !== undefined) el.setAttribute("placeholder", dict[k]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (dict[k] !== undefined) el.setAttribute("aria-label", dict[k]);
    });
    var lb = document.getElementById("langBtn");
    if (lb) { lb.textContent = lang === "ar" ? "EN" : "ع"; lb.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل للعربية"); }
    renderPersonas();
    renderProviders();
  }

  /* tables: label every cell from its column head so narrow screens can stack them */
  function decorateTables() {
    document.querySelectorAll(".prose table").forEach(function (t) {
      var heads = [];
      t.querySelectorAll("thead th").forEach(function (th) { heads.push(th.textContent.trim()); });
      if (!heads.length) return;
      t.querySelectorAll("tbody tr").forEach(function (tr) {
        Array.prototype.forEach.call(tr.children, function (td, i) {
          if (heads[i]) td.setAttribute("data-label", heads[i]);
        });
      });
    });
  }
  decorateTables();

  /* docs sidebar (mobile) */
  var side = document.querySelector(".docs-side");
  var sideBtn = document.querySelector(".side-toggle");
  if (side && sideBtn) {
    sideBtn.addEventListener("click", function () {
      var open = side.classList.toggle("open");
      sideBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* nav */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
    });
  }
  var langBtn = document.getElementById("langBtn");
  if (langBtn) langBtn.addEventListener("click", function () { applyLang(lang === "ar" ? "en" : "ar"); });

  /* tabs */
  document.querySelectorAll(".tabs").forEach(function (group) {
    group.addEventListener("click", function (e) {
      var tab = e.target.closest(".tab");
      if (!tab) return;
      var name = tab.getAttribute("data-tab");
      group.querySelectorAll(".tab").forEach(function (t) {
        t.classList.toggle("is-on", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      var parent = group.parentNode;
      parent.querySelectorAll(".panel").forEach(function (p) {
        p.classList.toggle("is-on", p.id === "tab-" + name);
      });
    });
  });

  /* copy */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sel = btn.getAttribute("data-copy");
      var el = document.querySelector(sel);
      if (!el) return;
      var text = el.textContent;
      var done = function () {
        var old = btn.textContent;
        btn.textContent = "copied";
        btn.classList.add("done");
        setTimeout(function () { btn.textContent = old; btn.classList.remove("done"); }, 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta); done();
      }
    });
  });

  /* data */
  var DATA = window.NOOL_DATA || { personas: [], providers: [], counts: {} };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  /* stats */
  document.querySelectorAll("[data-count]").forEach(function (node) {
    var k = node.getAttribute("data-count");
    var v = (DATA.counts || {})[k];
    if (typeof v === "number") node.textContent = v;
  });

  /* personas */
  var grid = document.getElementById("personaGrid");
  var empty = document.getElementById("personaEmpty");
  var search = document.getElementById("personaSearch");
  var chips = document.getElementById("personaChips");
  var filter = "all";
  var q = "";

  function personaCard(p) {
    var card = el("article", "persona");
    var head = el("div", "p-head");
    head.appendChild(el("div", "avatar", p.avatar));
    var meta = el("div");
    meta.style.minWidth = "0";
    meta.appendChild(el("div", "p-name", p.name));
    meta.appendChild(el("div", "p-id", p.id));
    head.appendChild(meta);
    card.appendChild(head);

    var badges = el("div", "badges");
    badges.appendChild(el("span", "badge " + (p.builtin ? "b-builtin" : "b-mine"), p.builtin ? "built-in" : "mine"));
    badges.appendChild(el("span", "badge", p.language));
    badges.appendChild(el("span", "badge", "t " + (p.temperature === null || p.temperature === undefined ? "—" : p.temperature)));
    if (p.skills && p.skills.length) badges.appendChild(el("span", "badge", p.skills.length + " skills"));
    card.appendChild(badges);

    if (p.description) card.appendChild(el("p", "p-desc", p.description));

    var prompt = el("div", "prompt", p.preview || "");
    var more = el("button", "p-more", I18N[lang]["per.show"]);
    more.type = "button";
    more.addEventListener("click", function () {
      var open = card.classList.toggle("open");
      more.textContent = I18N[lang][open ? "per.hide" : "per.show"];
    });
    card.appendChild(more);
    card.appendChild(prompt);
    return card;
  }

  function renderPersonas() {
    if (!grid) return;
    var items = DATA.personas.filter(function (p) {
      if (filter === "builtin" && !p.builtin) return false;
      if (filter === "mine" && p.builtin) return false;
      if (filter === "ar" && p.language !== "ar") return false;
      if (filter === "en" && p.language !== "en") return false;
      if (!q) return true;
      var hay = (p.name + " " + p.id + " " + (p.description || "")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    grid.innerHTML = "";
    var frag = document.createDocumentFragment();
    items.forEach(function (p) { frag.appendChild(personaCard(p)); });
    grid.appendChild(frag);
    if (empty) empty.hidden = items.length !== 0;
    var pc = document.getElementById("personaCount");
    if (pc) pc.textContent = items.length;
  }

  if (search) {
    search.addEventListener("input", function () {
      q = search.value.trim().toLowerCase();
      renderPersonas();
    });
  }
  if (chips) {
    chips.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      chips.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("is-on", c === chip); });
      filter = chip.getAttribute("data-filter");
      renderPersonas();
    });
  }

  /* providers */
  var provGrid = document.getElementById("provGrid");
  function fmt(n) {
    if (!n) return "—";
    if (n >= 1000000) return (Math.round(n / 100000) / 10) + "M";
    if (n >= 1000) return Math.round(n / 1000) + "k";
    return String(n);
  }
  function renderProviders() {
    if (!provGrid) return;
    provGrid.innerHTML = "";
    DATA.providers.forEach(function (p) {
      var card = el("article", "prov");
      var head = el("div", "prov-head");
      head.appendChild(el("h3", null, p.name));
      var api = el("span", "prov-api " + (p.protocol === "openai-responses" ? "api-resp" : "api-chat"), p.api);
      head.appendChild(api);
      card.appendChild(head);
      card.appendChild(el("div", "prov-url", p.base_url));
      var meta = el("div", "prov-meta");
      var m1 = el("span");
      m1.innerHTML = "<b>" + p.models.length + "</b> " + I18N[lang]["prov.models"];
      var m2 = el("span");
      m2.innerHTML = "<b>" + (p.default_model || "—") + "</b> " + I18N[lang]["prov.default"];
      meta.appendChild(m1); meta.appendChild(m2);
      card.appendChild(meta);
      var list = el("div", "model-list");
      p.models.forEach(function (m) {
        var chip = el("span", "model-chip" + (m.id === p.default_model ? " def" : ""), m.id);
        chip.title = (m.name || m.id) + " · " + fmt(m.ctx) + " ctx · " + fmt(m.out) + " out"
          + (m.note ? " · " + m.note : "") + (m.endpoint ? " · " + m.endpoint : "");
        list.appendChild(chip);
      });
      card.appendChild(list);
      if (p.notes && p.notes.length) {
        var notes = el("ul", "ref-notes");
        p.notes.forEach(function (n) { notes.appendChild(el("li", null, n)); });
        card.appendChild(notes);
      }
      var key = el("div", "prov-key");
      key.innerHTML = I18N[lang]["prov.addkey"] + " <b>nool key set " + p.name + "</b>";
      card.appendChild(key);
      provGrid.appendChild(card);
    });
  }

  /* run logs */
  var RUNS = window.NOOL_RUNS || {};
  ["log1", "log2", "log3"].forEach(function (id, i) {
    var node = document.getElementById(id);
    if (!node) return;
    var txt = RUNS["run" + (i + 1)];
    node.textContent = txt || "run log not bundled";
  });

  /* deep links: make sure a #section lands after the cards render */
  function hashScroll() {
    if (!location.hash) return;
    var t = document.querySelector(location.hash);
    if (t) t.scrollIntoView();
  }
  window.addEventListener("load", function () { setTimeout(hashScroll, 80); });
  hashScroll();

  applyLang(lang);
})();
