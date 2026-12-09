/* Fieldmark site assistant - scripted FAQ chat, no external services, no data stored. */
(function () {
  "use strict";
  var A = {
    services: {
      q: "Was machen Sie?",
      a: "Wir helfen Lebensmittelherstellern, im Ausland zu wachsen:<br><b>Markteintrittsstrategie</b> - wo zuerst verkaufen, Wettbewerb, Kanäle und Import-Registrierungen.<br><b>Importeure und Distributoren</b> - Ziellisten, Präsentationen, Termine und Nachfassen bis zur ersten Bestellung.<br><b>Handelsmarken</b> - Preislisten und Angebote an Handelsketten und Markeninhaber.<br><b>Exportpreise</b> - Kalkulation bis zum Zielort und Preisstrukturen von ab Werk bis ins Regal.<br><b>Messen</b> - Einkäufer-Auswahl, Termine und Nachfassen.<br><b>Verkaufsmaterial</b> - Präsentationen, Kataloge und Datenblätter.<br><b>Compliance</b> - Allergen- und „frei von“-Angaben, Etiketten und Zertifizierungsreife.<br>Jede Datei gehört Ihnen.",
      k: ["leistung", "machen sie", "bieten", "hilfe", "präsentation", "website", "automatis", "excel", "marge", "kosten"]
    },
    pricing: {
      q: "Was kostet das?",
      a: "Jedes Projekt hat ein festes Honorar, angeboten nach einem kostenlosen 20-minütigen Gespräch. Sie erhalten innerhalb von 48 Stunden ein maßgeschneidertes Angebot und geben Umfang und Preis frei, bevor die Arbeit beginnt. Kein Stundensatz, keine Überraschungen.",
      k: ["kostet", "preis", "honorar", "angebot", "wie viel", "teuer", "budget"]
    },
    who: {
      q: "Mit wem arbeiten Sie?",
      a: "Mit Lebensmittel- und Zutatenherstellern, die im Ausland verkaufen. Wir sind auf Allergene spezialisiert, von glutenfrei bis zu allen Hauptallergenen. Wir arbeiten mit Kunden weltweit, auf Englisch und Italienisch, in jeder Zeitzone.",
      k: ["wem", "branche", "größe", "klein", "kunde", "fern", "wo ", "international", "zeitzone"]
    },
    savings: {
      q: "Garantieren Sie Umsätze?",
      a: "Kein seriöser Berater kann Umsätze garantieren. Wir verpflichten uns zu klaren Ergebnissen, Qualität und Fristen. Der Erfolg hängt von Ihrem Produkt, Preis und Markt ab.",
      k: ["garant", "ergebnis", "versprech", "roi"]
    },
    process: {
      q: "Wie funktioniert es?",
      a: "Vier Phasen: <b>Analyse</b> (20 Minuten, kostenlos), <b>Angebot</b> (festes Honorar innerhalb von 48 Stunden), <b>Umsetzung</b> (Unterlagen, Etiketten und Preise) und <b>Markteintritt</b> (Zielkunden, Ansprache und Muster). Nichts geschieht ohne Ihre Freigabe.",
      k: ["funktioniert", "ablauf", "phase", "schritte", "start", "dauer", "wochen"]
    },
    export: {
      q: "Können Sie uns beim Export helfen?",
      a: "Ja. Wir machen Sie exportfertig (Datenblätter, Preisliste, Angebote, Logistik), prüfen die Regeln jedes Marktes für Etiketten sowie Allergen- und „frei von“-Angaben (Gluten, Nüsse, Milch und mehr) und finden und kontaktieren Importeure und Distributoren in der EU, im Vereinigten Königreich, in Nordamerika, im Nahen Osten, in Asien, in Australien und Neuseeland und in weiteren Märkten.",
      k: ["export", "distribut", "importeur", "markt", "ausland", "gluten", "allergen", "etikett", "halal", "koscher", "milch"]
    },
    advice: {
      q: "Beraten Sie zu Steuern oder Recht?",
      a: "Nein. Wir geben keine Rechts-, Steuer- oder Finanzproduktberatung. Bei Bedarf arbeiten wir mit Ihrem Steuerberater, Anwalt oder anderen zugelassenen Beratern zusammen.",
      k: ["steuer", "recht", "anwalt", "buchhalt", "mwst", "finanzberatung"]
    },
    contact: {
      q: "Kostenloses Gespräch buchen",
      a: "Gern. Nutzen Sie das Formular unten oder schreiben Sie an <a href=\"mailto:hello@fieldmarkconsultancy.com\">hello@fieldmarkconsultancy.com</a>. Wir antworten innerhalb eines Werktags und vereinbaren ein kostenloses 20-minütiges Gespräch.",
      k: ["buchen", "gespräch", "kontakt", "e-mail", "email", "sprechen", "termin", "beratung", "telefon"],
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
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/></svg><span>Fragen?</span>';
  btn.setAttribute("aria-label", "Fieldmark-Fragen-Chat öffnen");

  var panel = document.createElement("div");
  panel.className = "fmc-panel"; panel.id = "fmc-panel";
  panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Fieldmark Fragen");
  panel.innerHTML = '<div class="fmc-head"><div><b>Fieldmark</b><small>Schnelle Antworten. Für alles andere antworten wir meist innerhalb eines Werktags.</small></div><button class="fmc-x" type="button" aria-label="Chat schließen">&times;</button></div>' +
    '<div class="fmc-log" aria-live="polite"></div>' +
    '<form class="fmc-form"><label class="hp" for="fmc-in" style="position:absolute;left:-9999px">Ihre Frage</label><input id="fmc-in" autocomplete="off" placeholder="Frage eingeben..." maxlength="300"><button type="submit">Senden</button></form>' +
    '<div class="fmc-note">Nur automatische Antworten. Ihre Eingaben werden nicht gespeichert.</div>';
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
    var d = say("Gute Frage, die beantwortet besser ein Mensch. Ich habe sie in das Formular unten kopiert, damit Sie sie mit einem Klick senden können, oder schreiben Sie an <a href=\"mailto:hello@fieldmarkconsultancy.com\">hello@fieldmarkconsultancy.com</a>.");
    goContact(text);
    chips(["services", "pricing", "contact"]);
  }
  function open() {
    panel.classList.add("open"); btn.setAttribute("aria-expanded", "true");
    if (!started) {
      started = true;
      say("Hallo. Ich beantworte häufige Fragen zu Fieldmark. Wählen Sie unten eine Frage oder schreiben Sie Ihre eigene.");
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
