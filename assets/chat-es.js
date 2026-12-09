/* Fieldmark site assistant - scripted FAQ chat, no external services, no data stored. */
(function () {
  "use strict";
  var A = {
    services: {
      q: "¿Qué hacen?",
      a: "Ayudamos a los productores de alimentos a crecer en el extranjero:<br><b>Estrategia de entrada en mercados</b> - dónde vender primero, competidores, canales y registros de importación.<br><b>Importadores y distribuidores</b> - listas de objetivos, presentaciones, reuniones y seguimiento hasta el primer pedido.<br><b>Marca blanca</b> - tarifas y ofertas a cadenas y propietarios de marcas.<br><b>Precios de exportación</b> - modelos de coste en destino y estructuras de precio de ex-works al lineal.<br><b>Ferias</b> - selección de compradores, citas y seguimiento.<br><b>Material de venta</b> - presentaciones, catálogos y fichas técnicas.<br><b>Cumplimiento</b> - declaraciones de alérgenos y «libre de», etiquetas y preparación para certificaciones.<br>Cada archivo es suyo.",
      k: ["servicio", "hacen", "ofrecen", "ayuda", "presentaci", "web", "automatiza", "excel", "margen", "coste", "costo"]
    },
    pricing: {
      q: "¿Cuánto cuesta?",
      a: "Cada proyecto tiene honorarios fijos, presupuestados tras una consulta gratuita de 20 minutos. Recibe una propuesta a medida en 48 horas y aprueba alcance y precio antes de empezar. Sin tarifa por horas, sin sorpresas.",
      k: ["cuesta", "precio", "tarifa", "honorario", "presupuesto", "cuánto", "cuanto", "caro"]
    },
    who: {
      q: "¿Con quién trabajan?",
      a: "Con productores de alimentos e ingredientes que venden en el extranjero. Somos especialistas en alérgenos, del sin gluten a todos los alérgenos principales. Trabajamos con clientes de todo el mundo, en inglés e italiano, en cualquier huso horario.",
      k: ["quién", "quien", "sector", "tamaño", "pequeñ", "cliente", "distancia", "dónde", "donde", "internacional"]
    },
    savings: {
      q: "¿Garantizan ventas?",
      a: "Ningún consultor serio puede garantizar ventas. Nos comprometemos con entregables, calidad y plazos claros. Los resultados dependen de su producto, su precio y su mercado.",
      k: ["garant", "resultado", "promet", "roi"]
    },
    process: {
      q: "¿Cómo funciona?",
      a: "Cuatro etapas: <b>Evaluación</b> (una revisión de 20 minutos, sin coste), <b>Propuesta</b> (honorarios fijos en 48 horas), <b>Desarrollo</b> (documentación, etiquetado y precios) y <b>Entrada en el mercado</b> (clientes objetivo, contacto y muestras). Nada avanza sin su aprobación.",
      k: ["cómo funciona", "como funciona", "proceso", "etapa", "pasos", "empezar", "plazo", "semanas"]
    },
    export: {
      q: "¿Pueden ayudarnos a exportar?",
      a: "Sí. Le preparamos para exportar (fichas técnicas, tarifa, propuestas, logística), revisamos las normas de cada mercado para etiquetas y declaraciones de alérgenos y «libre de» (gluten, frutos de cáscara, lácteos y más), y buscamos y contactamos importadores y distribuidores en la Unión Europea, el Reino Unido, Norteamérica, Oriente Medio, Asia, Australia y Nueva Zelanda y otros mercados.",
      k: ["export", "distribuid", "importad", "mercado", "extranjero", "gluten", "alérgen", "alergen", "etiquet", "halal", "kosher", "lácteo"]
    },
    advice: {
      q: "¿Dan asesoramiento fiscal o legal?",
      a: "No. No damos asesoramiento legal, fiscal ni sobre productos financieros. Colaboramos con su contable, abogado u otros asesores cuando hace falta.",
      k: ["fiscal", "legal", "abogado", "contable", "impuesto", "iva"]
    },
    contact: {
      q: "Reservar una consulta gratuita",
      a: "Perfecto. Use el formulario de abajo o escriba a <a href=\"mailto:hello@fieldmarkconsultancy.com\">hello@fieldmarkconsultancy.com</a>. Respondemos en un día laborable para concertar una llamada gratuita de 20 minutos.",
      k: ["reserv", "llamada", "contact", "correo", "email", "hablar", "reunión", "consulta", "teléfono"],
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
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/></svg><span>¿Preguntas?</span>';
  btn.setAttribute("aria-label", "Abrir el chat de preguntas de Fieldmark");

  var panel = document.createElement("div");
  panel.className = "fmc-panel"; panel.id = "fmc-panel";
  panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Preguntas Fieldmark");
  panel.innerHTML = '<div class="fmc-head"><div><b>Fieldmark</b><small>Respuestas rápidas. Para todo lo demás, solemos responder en un día laborable.</small></div><button class="fmc-x" type="button" aria-label="Cerrar el chat">&times;</button></div>' +
    '<div class="fmc-log" aria-live="polite"></div>' +
    '<form class="fmc-form"><label class="hp" for="fmc-in" style="position:absolute;left:-9999px">Su pregunta</label><input id="fmc-in" autocomplete="off" placeholder="Escriba una pregunta..." maxlength="300"><button type="submit">Enviar</button></form>' +
    '<div class="fmc-note">Solo respuestas automáticas. Nada de lo que escriba se guarda.</div>';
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
    var d = say("Buena pregunta: esta la responde mejor una persona. La he copiado en el formulario de abajo para que pueda enviarla con un clic, o escriba a <a href=\"mailto:hello@fieldmarkconsultancy.com\">hello@fieldmarkconsultancy.com</a>.");
    goContact(text);
    chips(["services", "pricing", "contact"]);
  }
  function open() {
    panel.classList.add("open"); btn.setAttribute("aria-expanded", "true");
    if (!started) {
      started = true;
      say("Hola. Puedo responder a las preguntas más comunes sobre Fieldmark. Elija una abajo o escriba la suya.");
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
