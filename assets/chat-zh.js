/* Fieldmark site assistant - scripted FAQ chat, no external services, no data stored. */
(function () {
  "use strict";
  var A = {
    services: {
      q: "你们提供哪些服务？",
      a: "我们帮助食品生产商拓展海外市场：<br><b>市场进入策略</b> - 先在哪里销售、竞争对手、渠道和进口注册。<br><b>进口商和分销商</b> - 目标名单、推介材料、会谈和跟进，直至首笔订单。<br><b>自有品牌</b> - 面向零售商和品牌方的价格表和报价。<br><b>出口定价</b> - 到岸成本测算以及从出厂价到货架价的价格结构。<br><b>展会</b> - 锁定买家、预约会谈和展后跟进。<br><b>销售资料</b> - 出口推介资料、产品目录和规格书。<br><b>合规</b> - 过敏原及“不含”声明、标签和认证准备。<br>所有文件归您所有。",
      k: ["服务", "做什么", "提供", "帮助", "资料", "网站", "自动化", "表格", "利润", "成本"]
    },
    pricing: {
      q: "费用是多少？",
      a: "每个项目均为固定费用，在 20 分钟免费咨询后报价。您会在 48 小时内收到定制方案，并在开始工作前确认范围和价格。不按小时计费，没有意外费用。",
      k: ["费用", "价格", "多少钱", "报价", "收费", "预算", "贵"]
    },
    who: {
      q: "你们和哪些客户合作？",
      a: "与在海外销售的食品和配料生产商合作。我们是过敏原专家，从无麸质到所有主要过敏原。我们服务全球客户，工作语言为英语和意大利语，可适应任何时区。",
      k: ["客户", "行业", "规模", "小企业", "远程", "哪里", "国际", "时区", "合作"]
    },
    savings: {
      q: "你们保证销量吗？",
      a: "负责任的顾问都不会保证销量。我们承诺明确的交付成果、质量和时间节点。最终结果取决于您的产品、价格和市场。",
      k: ["保证", "结果", "承诺", "回报"]
    },
    process: {
      q: "合作流程是怎样的？",
      a: "四个阶段：<b>评估</b>（20 分钟，免费）、<b>方案</b>（48 小时内提供固定费用方案）、<b>执行</b>（文件、标签和定价）和<b>进入市场</b>（目标客户、联络和样品）。未经您批准不推进任何事项。",
      k: ["流程", "步骤", "阶段", "开始", "多久", "时间", "周"]
    },
    export: {
      q: "你们能帮我们出口吗？",
      a: "可以。我们帮您做好出口准备（产品资料表、价格表、方案、物流），核查各市场关于标签以及过敏原和“不含”声明的规则（麸质、坚果、乳制品等），并在欧盟、英国、北美、中东、亚洲、澳大利亚和新西兰等市场寻找并联系进口商和分销商。",
      k: ["出口", "分销", "进口", "市场", "海外", "麸质", "过敏", "标签", "清真", "乳"]
    },
    advice: {
      q: "你们提供税务或法律建议吗？",
      a: "不提供。我们不提供法律、税务或金融产品方面的建议。必要时，我们会与您的会计师、律师或其他持牌顾问协同工作。",
      k: ["税", "法律", "律师", "会计", "金融"]
    },
    contact: {
      q: "预约免费咨询",
      a: "好的。请使用下方表单，或发邮件至 <a href=\"mailto:hello@fieldmarkconsultancy.com\">hello@fieldmarkconsultancy.com</a>。我们会在一个工作日内回复，安排一次 20 分钟的免费通话。",
      k: ["预约", "通话", "联系", "邮件", "邮箱", "沟通", "会面", "咨询", "电话"],
      go: true
    }
  };
  var ORDER = ["services", "pricing", "who", "process", "export", "contact"];

  var css = "" +
    ".fmc-btn{position:fixed;right:20px;bottom:20px;z-index:60;display:flex;align-items:center;gap:8px;padding:13px 18px;border-radius:999px;border:1px solid rgba(201,164,92,.7);background:#0F1E2B;color:#F7F4EE;font:500 15px 'Source Sans 3',system-ui,sans-serif;cursor:pointer;box-shadow:0 14px 34px -14px rgba(15,30,43,.6)}" +
    ".fmc-btn:hover{background:#1C3346}.fmc-btn:focus-visible,.fmc-panel button:focus-visible,.fmc-panel input:focus-visible{outline:2px solid #C9A45C;outline-offset:3px}" +
    ".fmc-btn svg{width:18px;height:18px}" +
    ".fmc-panel{position:fixed;right:20px;bottom:84px;z-index:61;width:360px;max-width:calc(100vw - 24px);height:520px;max-height:calc(100vh - 110px);display:none;flex-direction:column;background:#F7F4EE;border:1px solid #DDD6C8;border-radius:14px;overflow:hidden;box-shadow:0 30px 70px -30px rgba(15,30,43,.65);font:15px/1.5 'Source Sans 3',system-ui,sans-serif;color:#0F1E2B}" +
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
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/></svg><span>有问题？</span>';
  btn.setAttribute("aria-label", "打开 Fieldmark 问答窗口");

  var panel = document.createElement("div");
  panel.className = "fmc-panel"; panel.id = "fmc-panel";
  panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Fieldmark 问答");
  panel.innerHTML = '<div class="fmc-head"><div><b>Fieldmark</b><small>快速解答。其他问题我们通常在一个工作日内回复。</small></div><button class="fmc-x" type="button" aria-label="关闭问答">&times;</button></div>' +
    '<div class="fmc-log" aria-live="polite"></div>' +
    '<form class="fmc-form"><label class="hp" for="fmc-in" style="position:absolute;left:-9999px">您的问题</label><input id="fmc-in" autocomplete="off" placeholder="请输入问题..." maxlength="300"><button type="submit">提问</button></form>' +
    '<div class="fmc-note">仅为自动回复，您输入的内容不会被保存。</div>';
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
    var d = say("好问题，这个最好由人工来回答。我已把它复制到下方的询盘表单中，您可一键发送，或发邮件至 <a href=\"mailto:hello@fieldmarkconsultancy.com\">hello@fieldmarkconsultancy.com</a>.");
    goContact(text);
    chips(["services", "pricing", "contact"]);
  }
  function open() {
    panel.classList.add("open"); btn.setAttribute("aria-expanded", "true");
    if (!started) {
      started = true;
      say("您好。我可以回答关于 Fieldmark 的常见问题。请在下方选择一个，或输入您的问题。");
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
