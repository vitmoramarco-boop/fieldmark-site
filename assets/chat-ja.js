/* Fieldmark site assistant - scripted FAQ chat, no external services, no data stored. */
(function () {
  "use strict";
  var A = {
    services: {
      q: "どんなサービスがありますか？",
      a: "食品メーカーの海外展開を支援します：<br><b>市場参入戦略</b> - 最初に販売する市場、競合、チャネル、輸入登録。<br><b>輸入業者・販売代理店</b> - ターゲットリスト、提案資料、商談、初回受注までのフォローアップ。<br><b>プライベートブランド</b> - 小売チェーンやブランドオーナー向けの価格表と提案。<br><b>輸出価格</b> - 現地着コストモデルと工場渡しから店頭までの価格構成。<br><b>展示会</b> - バイヤー選定、商談予約、フォローアップ。<br><b>営業資料</b> - 輸出用プレゼン資料、カタログ、製品規格書。<br><b>規制対応</b> - アレルゲン・「不使用」表示、ラベル、認証準備。<br>すべてのファイルは御社のものです。",
      k: ["サービス", "何を", "提供", "支援", "資料", "ウェブ", "自動化", "エクセル", "マージン", "コスト"]
    },
    pricing: {
      q: "費用はいくらですか？",
      a: "すべての案件は固定報酬で、20分間の無料相談の後にお見積もりします。48時間以内にオーダーメイドの提案書をお送りし、作業開始前に範囲と価格をご承認いただきます。時間単価なし、追加費用の心配もありません。",
      k: ["費用", "価格", "料金", "見積", "いくら", "予算", "高い"]
    },
    who: {
      q: "どんな企業と仕事をしていますか？",
      a: "海外で販売する食品メーカーや原料メーカーです。グルテンフリーから主要アレルゲン全般まで、アレルゲンの専門家です。世界中のお客様と、英語とイタリア語で、どのタイムゾーンでも対応します。",
      k: ["企業", "業界", "規模", "小さ", "顧客", "リモート", "どこ", "海外", "時差", "タイムゾーン"]
    },
    savings: {
      q: "売上を保証しますか？",
      a: "誠実なコンサルタントなら売上を保証することはできません。明確な成果物、品質、期限をお約束します。結果は製品、価格、市場によって異なります。",
      k: ["保証", "結果", "約束", "効果"]
    },
    process: {
      q: "どのように進めますか？",
      a: "4つのステップです：<b>診断</b>（20分、無料）、<b>提案</b>（48時間以内に固定報酬で）、<b>実行</b>（書類、ラベル、価格）、<b>市場参入</b>（ターゲット顧客、アプローチ、サンプル）。御社の承認なしには何も進めません。",
      k: ["流れ", "進め", "ステップ", "手順", "開始", "期間", "何週"]
    },
    export: {
      q: "輸出を手伝ってもらえますか？",
      a: "はい。輸出の準備（製品データ、価格表、提案書、物流）を整え、各市場のラベルやアレルゲン・「不使用」表示（グルテン、ナッツ類、乳など）のルールを確認し、EU、イギリス、北米、中東、アジア、オーストラリア・ニュージーランドなどの市場で輸入業者や販売代理店を探してアプローチします。",
      k: ["輸出", "代理店", "輸入", "市場", "海外", "グルテン", "アレルゲン", "ラベル", "ハラール", "コーシャ", "乳"]
    },
    advice: {
      q: "税務や法律の助言はしていますか？",
      a: "いいえ。法律、税務、金融商品に関する助言は行いません。必要に応じて、御社の会計士、弁護士、その他の有資格の専門家と連携します。",
      k: ["税", "法律", "弁護士", "会計", "金融"]
    },
    contact: {
      q: "無料相談を予約する",
      a: "ありがとうございます。下のフォームをご利用いただくか、<a href=\"mailto:hello@fieldmarkconsultancy.com\">hello@fieldmarkconsultancy.com</a> までメールしてください。1営業日以内に、20分間の無料通話の日程調整のためご連絡します。",
      k: ["予約", "通話", "連絡", "メール", "話", "打ち合わせ", "相談", "電話"],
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
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/></svg><span>ご質問は？</span>';
  btn.setAttribute("aria-label", "Fieldmarkの質問チャットを開く");

  var panel = document.createElement("div");
  panel.className = "fmc-panel"; panel.id = "fmc-panel";
  panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Fieldmarkへの質問");
  panel.innerHTML = '<div class="fmc-head"><div><b>Fieldmark</b><small>よくあるご質問にすぐお答えします。その他のご質問には通常1営業日以内に返信します。</small></div><button class="fmc-x" type="button" aria-label="チャットを閉じる">&times;</button></div>' +
    '<div class="fmc-log" aria-live="polite"></div>' +
    '<form class="fmc-form"><label class="hp" for="fmc-in" style="position:absolute;left:-9999px">ご質問</label><input id="fmc-in" autocomplete="off" placeholder="質問を入力..." maxlength="300"><button type="submit">送信</button></form>' +
    '<div class="fmc-note">自動回答のみです。入力内容は保存されません。</div>';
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
    var d = say("良いご質問です。こちらは担当者がお答えするのが最適です。下のお問い合わせフォームにコピーしましたので、ワンクリックで送信できます。またはこちらへメールしてください：<a href=\"mailto:hello@fieldmarkconsultancy.com\">hello@fieldmarkconsultancy.com</a>.");
    goContact(text);
    chips(["services", "pricing", "contact"]);
  }
  function open() {
    panel.classList.add("open"); btn.setAttribute("aria-expanded", "true");
    if (!started) {
      started = true;
      say("こんにちは。Fieldmarkに関するよくあるご質問にお答えします。下から選ぶか、ご質問を入力してください。");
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
