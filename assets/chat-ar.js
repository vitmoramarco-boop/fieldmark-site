/* Fieldmark site assistant - scripted FAQ chat, no external services, no data stored. */
(function () {
  "use strict";
  var A = {
    services: {
      q: "ماذا تقدمون؟",
      a: "نساعد منتجي الأغذية على النمو في الخارج:<br><b>استراتيجية دخول الأسواق</b> - أين تبيعون أولًا، والمنافسون، والقنوات، وتسجيلات الاستيراد.<br><b>المستوردون والموزعون</b> - قوائم مستهدفة وعروض واجتماعات ومتابعة حتى أول طلبية.<br><b>العلامات الخاصة</b> - قوائم أسعار وعروض لسلاسل التجزئة وأصحاب العلامات.<br><b>تسعير التصدير</b> - نماذج التكلفة حتى الوجهة وهياكل الأسعار من المصنع إلى الرف.<br><b>المعارض</b> - استهداف المشترين والاجتماعات والمتابعة.<br><b>مواد البيع</b> - عروض تصدير وكتالوجات ومواصفات المنتجات.<br><b>الامتثال</b> - إقرارات مسببات الحساسية و«الخالي من»، والملصقات، والاستعداد للشهادات.<br>كل ملف ملككم.",
      k: ["خدم", "تقدم", "تفعل", "مساعد", "عرض", "موقع", "أتمتة", "إكسل", "هامش", "تكلفة"]
    },
    pricing: {
      q: "كم التكلفة؟",
      a: "كل مشروع بأتعاب ثابتة، تُحدد بعد استشارة مجانية مدتها 20 دقيقة. تحصلون على عرض مخصص خلال 48 ساعة وتوافقون على النطاق والسعر قبل بدء أي عمل. لا أجر بالساعة ولا مفاجآت.",
      k: ["تكلف", "سعر", "أسعار", "كم", "أتعاب", "ميزانية", "غالي"]
    },
    who: {
      q: "مع من تعملون؟",
      a: "مع منتجي الأغذية والمكونات الذين يبيعون في الخارج. نحن متخصصون في مسببات الحساسية، من الخالي من الغلوتين إلى جميع مسببات الحساسية الرئيسية. نعمل مع عملاء حول العالم، بالإنجليزية والإيطالية، وفي أي منطقة زمنية.",
      k: ["من ", "قطاع", "حجم", "صغير", "عميل", "عملاء", "بعد", "أين", "دولي", "توقيت"]
    },
    savings: {
      q: "هل تضمنون المبيعات؟",
      a: "لا يمكن لأي مستشار نزيه ضمان المبيعات. نلتزم بمخرجات وجودة ومواعيد واضحة. وتعتمد النتائج على منتجكم وسعركم والسوق.",
      k: ["ضمان", "تضمن", "نتائج", "وعد", "عائد"]
    },
    process: {
      q: "كيف تعملون؟",
      a: "أربع مراحل: <b>التقييم</b> (مراجعة لمدة 20 دقيقة، دون تكلفة)، و<b>العرض</b> (أتعاب ثابتة خلال 48 ساعة)، و<b>التنفيذ</b> (المستندات والملصقات والأسعار)، و<b>دخول السوق</b> (عملاء مستهدفون وتواصل وعينات). لا شيء يتم دون موافقتكم.",
      k: ["كيف", "مراحل", "مرحلة", "خطوات", "بدء", "مدة", "أسابيع"]
    },
    export: {
      q: "هل يمكنكم مساعدتنا في التصدير؟",
      a: "نعم. نجهزكم للتصدير (بيانات المنتجات، قائمة الأسعار، العروض، الخدمات اللوجستية)، ونراجع قواعد كل سوق للملصقات وإقرارات مسببات الحساسية و«الخالي من» (الغلوتين، المكسرات، الألبان وغيرها)، ونبحث عن المستوردين والموزعين ونتواصل معهم في الاتحاد الأوروبي والمملكة المتحدة وأمريكا الشمالية والشرق الأوسط وآسيا وأستراليا ونيوزيلندا وأسواق أخرى.",
      k: ["تصدير", "موزع", "مستورد", "سوق", "أسواق", "الخارج", "غلوتين", "حساسية", "ملصق", "حلال", "ألبان"]
    },
    advice: {
      q: "هل تقدمون استشارات ضريبية أو قانونية؟",
      a: "لا. لا نقدم استشارات قانونية أو ضريبية أو بشأن المنتجات المالية. نعمل إلى جانب محاسبكم أو محاميكم أو غيرهم من المستشارين المرخصين عند الحاجة.",
      k: ["ضريب", "قانون", "محام", "محاسب", "مالية"]
    },
    contact: {
      q: "احجزوا استشارة مجانية",
      a: "ممتاز. استخدموا النموذج أدناه أو راسلونا على <a href=\"mailto:hello@fieldmarkconsultancy.com\">hello@fieldmarkconsultancy.com</a>. نرد خلال يوم عمل واحد لتحديد مكالمة مجانية مدتها 20 دقيقة.",
      k: ["حجز", "احجز", "مكالمة", "تواصل", "بريد", "تحدث", "اجتماع", "استشارة", "هاتف"],
      go: true
    }
  };
  var ORDER = ["services", "pricing", "who", "process", "export", "contact"];

  var css = "" +
    ".fmc-btn{position:fixed;right:20px;bottom:20px;z-index:60;display:flex;align-items:center;gap:8px;padding:13px 18px;border-radius:999px;border:1px solid rgba(201,164,92,.7);background:#0F1E2B;color:#F7F4EE;font:500 15px 'Source Sans 3',system-ui,sans-serif;cursor:pointer;box-shadow:0 14px 34px -14px rgba(15,30,43,.6)}" +
    ".fmc-btn:hover{background:#1C3346}.fmc-btn:focus-visible,.fmc-panel button:focus-visible,.fmc-panel input:focus-visible{outline:2px solid #C9A45C;outline-offset:3px}" +
    ".fmc-btn svg{width:18px;height:18px}" +
    ".fmc-panel{direction:rtl;position:fixed;right:20px;bottom:84px;z-index:61;width:360px;max-width:calc(100vw - 24px);height:520px;max-height:calc(100vh - 110px);display:none;flex-direction:column;background:#F7F4EE;border:1px solid #DDD6C8;border-radius:14px;overflow:hidden;box-shadow:0 30px 70px -30px rgba(15,30,43,.65);font:15px/1.5 'Source Sans 3',system-ui,sans-serif;color:#0F1E2B}" +
    ".fmc-panel.open{display:flex}" +
    ".fmc-head{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:#0F1E2B;color:#F7F4EE}" +
    ".fmc-head b{display:block;font:600 17px Fraunces,Georgia,serif}.fmc-head small{display:block;font-size:12px;color:#AEB9C1}" +
    ".fmc-x{background:none;border:0;color:#F7F4EE;font-size:24px;line-height:1;cursor:pointer;padding:4px 8px}" +
    ".fmc-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px}" +
    ".fmc-m{max-width:88%;padding:10px 13px;border-radius:12px;font-size:14.5px}" +
    ".fmc-m.bot{align-self:flex-start;background:#fff;border:1px solid #DDD6C8}" +
    ".fmc-m.me{align-self:flex-end;background:#0F1E2B;color:#F7F4EE}" +
    ".fmc-m a{color:#9A7735}" +
    ".fmc-chips{display:flex;flex-wrap:wrap;gap:6px}" +
    ".fmc-chips button{border:1px solid #C9A45C;background:#fff;color:#0F1E2B;border-radius:999px;padding:6px 11px;font:500 13px 'Source Sans 3',system-ui,sans-serif;cursor:pointer}" +
    ".fmc-chips button:hover{background:#F1EADA}" +
    ".fmc-form{display:flex;gap:8px;padding:12px;border-top:1px solid #DDD6C8;background:#fff}" +
    ".fmc-form input{flex:1;min-width:0;border:1px solid #DDD6C8;border-radius:8px;padding:10px 12px;font:15px 'Source Sans 3',system-ui,sans-serif;color:#0F1E2B;background:#fff}" +
    ".fmc-form button{border:0;border-radius:8px;background:#C9A45C;color:#0F1E2B;font:600 14px 'Source Sans 3',system-ui,sans-serif;padding:0 14px;cursor:pointer}" +
    ".fmc-note{padding:0 12px 10px;background:#fff;font-size:11.5px;color:#7A858D}" +
    "@media(max-width:560px){.fmc-btn{right:14px;bottom:84px;padding:12px 15px}.fmc-btn span{display:none}.fmc-panel{right:12px;left:12px;width:auto;bottom:76px;height:calc(100vh - 100px)}}";

  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var btn = document.createElement("button");
  btn.className = "fmc-btn"; btn.type = "button";
  btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "fmc-panel");
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/></svg><span>أسئلة؟</span>';
  btn.setAttribute("aria-label", "افتح محادثة أسئلة Fieldmark");

  var panel = document.createElement("div");
  panel.className = "fmc-panel"; panel.id = "fmc-panel";
  panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "أسئلة Fieldmark");
  panel.innerHTML = '<div class="fmc-head"><div><b>Fieldmark</b><small>إجابات سريعة. لغير ذلك نرد عادة خلال يوم عمل واحد.</small></div><button class="fmc-x" type="button" aria-label="إغلاق المحادثة">&times;</button></div>' +
    '<div class="fmc-log" aria-live="polite"></div>' +
    '<form class="fmc-form"><label class="hp" for="fmc-in" style="position:absolute;right:-9999px">سؤالكم</label><input id="fmc-in" autocomplete="off" placeholder="اكتبوا سؤالًا..." maxlength="300"><button type="submit">اسأل</button></form>' +
    '<div class="fmc-note">إجابات آلية فقط. لا يُحفظ أي شيء تكتبونه هنا.</div>';
  document.body.appendChild(btn); document.body.appendChild(panel);

  var log = panel.querySelector(".fmc-log"), input = panel.querySelector("input"), started = false;

  function esc(s) { return s.replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]; }); }
  function say(html, who) {
    var d = document.createElement("div"); d.className = "fmc-m " + (who || "bot"); d.innerHTML = html;
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }
  function chips(keys) {
    var w = document.createElement("div"); w.className = "fmc-chips";
    keys.forEach(function (k) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = A[k].q;
      b.addEventListener("click", function () { answer(k, A[k].q); });
      w.appendChild(b);
    });
    log.appendChild(w); log.scrollTop = log.scrollHeight;
  }
  function goContact(prefill) {
    var c = document.getElementById("contact"); if (!c) { location.href = (window.FM_CONTACT || "/contact/") + (prefill ? "?q=" + encodeURIComponent(prefill) : ""); return; }
    var ta = c.querySelector("textarea[name=message]");
    if (prefill && ta && !ta.value) ta.value = prefill;
    c.scrollIntoView({ behavior: "smooth" });
  }
  function answer(k, asked) {
    say(esc(asked), "me");
    say(A[k].a);
    if (A[k].go) { goContact(""); chips(["services", "pricing"]); }
    else chips(ORDER.filter(function (x) { return x !== k; }).slice(0, 4));
  }
  function match(text) {
    var t = " " + text.toLowerCase() + " ", best = null, score = 0;
    Object.keys(A).forEach(function (k) {
      var s = 0; A[k].k.forEach(function (w) { if (t.indexOf(w) > -1) s += w.length; });
      if (s > score) { score = s; best = k; }
    });
    return best;
  }
  function freeText(text) {
    var k = match(text);
    if (k) { answer(k, text); return; }
    say(esc(text), "me");
    var d = say("سؤال جيد، والأفضل أن يجيب عنه شخص. نسخته في نموذج الاستفسار أدناه لترسلوه بنقرة واحدة، أو راسلونا على <a href=\"mailto:hello@fieldmarkconsultancy.com\">hello@fieldmarkconsultancy.com</a>.");
    goContact(text);
    chips(["services", "pricing", "contact"]);
  }
  function open() {
    panel.classList.add("open"); btn.setAttribute("aria-expanded", "true");
    if (!started) {
      started = true;
      say("مرحبًا. يمكنني الإجابة عن الأسئلة الشائعة حول Fieldmark. اختاروا سؤالًا أدناه أو اكتبوا سؤالكم.");
      chips(ORDER);
    }
    setTimeout(function () { input.focus(); }, 50);
  }
  function close() { panel.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.focus(); }

  btn.addEventListener("click", function () { panel.classList.contains("open") ? close() : open(); });
  panel.querySelector(".fmc-x").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("open")) close(); });
  panel.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault(); var v = input.value.trim(); if (!v) return; input.value = ""; freeText(v);
  });
})();
