/* Fieldmark site assistant - scripted FAQ chat, no external services, no data stored. */
(function () {
  "use strict";
  var A = {
    services: {
      q: "Que faites-vous ?",
      a: "Nous aidons les producteurs alimentaires à se développer à l’étranger :<br><b>Stratégie d’entrée sur les marchés</b> - où vendre en premier, concurrents, canaux et enregistrements à l’import.<br><b>Importateurs et distributeurs</b> - listes de cibles, présentations, rendez-vous et suivi jusqu’à la première commande.<br><b>Marque de distributeur</b> - tarifs et offres aux enseignes et propriétaires de marques.<br><b>Prix export</b> - modèles de coût rendu et structures de prix du départ usine au linéaire.<br><b>Salons</b> - ciblage des acheteurs, rendez-vous et suivi.<br><b>Supports de vente</b> - présentations, catalogues et fiches techniques.<br><b>Conformité</b> - allégations allergènes et « sans », étiquettes et préparation aux certifications.<br>Chaque fichier vous appartient.",
      k: ["service", "faites", "proposez", "aide", "présentation", "site", "automatis", "excel", "marge", "coût"]
    },
    pricing: {
      q: "Combien ça coûte ?",
      a: "Chaque mission est au forfait, chiffrée après une consultation gratuite de 20 minutes. Vous recevez une proposition sur mesure sous 48 heures et validez le périmètre et le prix avant tout travail. Pas de taux horaire, pas de surprise.",
      k: ["coût", "coute", "prix", "tarif", "devis", "combien", "cher", "budget"]
    },
    who: {
      q: "Avec qui travaillez-vous ?",
      a: "Avec des producteurs alimentaires et des fabricants d’ingrédients qui vendent à l’étranger. Nous sommes spécialistes des allergènes, du sans gluten à tous les allergènes majeurs. Nous travaillons avec des clients du monde entier, en anglais et en italien, quel que soit le fuseau horaire.",
      k: ["qui", "secteur", "taille", "petit", "client", "distance", "où", "international", "fuseau"]
    },
    savings: {
      q: "Garantissez-vous des ventes ?",
      a: "Aucun consultant honnête ne peut garantir des ventes. Nous nous engageons sur des livrables, la qualité et des délais clairs. Les résultats dépendent de votre produit, de votre prix et du marché.",
      k: ["garanti", "résultat", "promet", "roi"]
    },
    process: {
      q: "Comment ça marche ?",
      a: "Quatre étapes : <b>Diagnostic</b> (un échange de 20 minutes, gratuit), <b>Proposition</b> (forfait sous 48 heures), <b>Réalisation</b> (documentation, étiquetage et prix) et <b>Entrée sur le marché</b> (comptes cibles, prospection et échantillons). Rien ne bouge sans votre accord.",
      k: ["comment", "processus", "étape", "commencer", "délai", "semaines"]
    },
    export: {
      q: "Pouvez-vous nous aider à exporter ?",
      a: "Oui. Nous vous rendons prêts pour l’export (fiches techniques, tarif, propositions, logistique), vérifions les règles de chaque marché pour les étiquettes et les allégations allergènes et « sans » (gluten, fruits à coque, lait et plus), puis trouvons et contactons des importateurs et distributeurs dans l’Union européenne, au Royaume-Uni, en Amérique du Nord, au Moyen-Orient, en Asie, en Australie et Nouvelle-Zélande et sur d’autres marchés.",
      k: ["export", "distribut", "importat", "marché", "étranger", "gluten", "allergè", "étiquet", "halal", "casher", "lait"]
    },
    advice: {
      q: "Donnez-vous des conseils fiscaux ou juridiques ?",
      a: "Non. Nous ne donnons pas de conseil juridique, fiscal ou sur des produits financiers. Nous travaillons aux côtés de votre expert-comptable, avocat ou autres conseillers agréés si nécessaire.",
      k: ["fiscal", "juridique", "avocat", "comptable", "impôt", "tva"]
    },
    contact: {
      q: "Réserver une consultation gratuite",
      a: "Parfait. Utilisez le formulaire ci-dessous ou écrivez à <a href=\"mailto:hello@fieldmarkconsultancy.com\">hello@fieldmarkconsultancy.com</a>. Nous répondons sous un jour ouvré pour fixer un appel gratuit de 20 minutes.",
      k: ["réserv", "appel", "contact", "e-mail", "email", "parler", "rendez-vous", "consultation", "téléphone"],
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
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/></svg><span>Des questions ?</span>';
  btn.setAttribute("aria-label", "Ouvrir le chat de questions Fieldmark");

  var panel = document.createElement("div");
  panel.className = "fmc-panel"; panel.id = "fmc-panel";
  panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Questions Fieldmark");
  panel.innerHTML = '<div class="fmc-head"><div><b>Fieldmark</b><small>Réponses rapides. Pour le reste, nous répondons en général sous un jour ouvré.</small></div><button class="fmc-x" type="button" aria-label="Fermer le chat">&times;</button></div>' +
    '<div class="fmc-log" aria-live="polite"></div>' +
    '<form class="fmc-form"><label class="hp" for="fmc-in" style="position:absolute;left:-9999px">Votre question</label><input id="fmc-in" autocomplete="off" placeholder="Écrivez une question..." maxlength="300"><button type="submit">Envoyer</button></form>' +
    '<div class="fmc-note">Réponses automatiques uniquement. Rien de ce que vous écrivez n’est enregistré.</div>';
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
    var d = say("Bonne question : une personne y répondra mieux. Je l’ai copiée dans le formulaire ci-dessous pour que vous puissiez l’envoyer en un clic, ou écrivez à <a href=\"mailto:hello@fieldmarkconsultancy.com\">hello@fieldmarkconsultancy.com</a>.");
    goContact(text);
    chips(["services", "pricing", "contact"]);
  }
  function open() {
    panel.classList.add("open"); btn.setAttribute("aria-expanded", "true");
    if (!started) {
      started = true;
      say("Bonjour. Je peux répondre aux questions les plus courantes sur Fieldmark. Choisissez-en une ci-dessous ou posez la vôtre.");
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
