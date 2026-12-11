(() => {
  const API = "https://tg-leadbot.onrender.com/wa/demo";
  const BIZ = {
    beauty: { name: "LALA Beauty", ava: "L",
      greet: { kk: "Сәлеметсіз бе! LALA Beauty салоны. Маникюр, педикюр, қас, кірпік — сұрағыңызды жазыңыз 💅", ru: "Здравствуйте! Салон LALA Beauty. Маникюр, педикюр, брови, ресницы — пишите вопрос 💅" },
      quick: { kk: ["Маникюр қанша?", "Ертеңге бос уақыт бар ма?", "Кірпік ұзарту бағасы"], ru: ["Сколько стоит маникюр?", "Есть время на завтра?", "Цена наращивания ресниц"] } },
    home: { name: "Үй Жылуы", ava: "Ү",
      greet: { kk: "Сәлеметсіз бе! «Үй Жылуы» — көрпе, жастық, төсек жабдығы. Қала ішінде жеткізу тегін 🚚", ru: "Здравствуйте! «Үй Жылуы» — одеяла, подушки, постельное бельё. Доставка по городу бесплатно 🚚" },
      quick: { kk: ["2 көрпе алайын, 2 спальный", "Жастық бар ма?", "Иә, рәсімдейік"], ru: ["Хочу 2 одеяла, 2-спальные", "Подушки есть?", "Да, оформляем"] } },
    style: { name: "MAI Style", ava: "M",
      greet: { kk: "Сәлеметсіз бе! MAI Style. Ұнаған киімнің суретін жіберіңіз — өлшемі мен бағасын айтамын 👗", ru: "Здравствуйте! MAI Style. Пришлите фото понравившейся вещи — скажу размеры и цену 👗" },
      quick: { kk: ["Көк көйлек бар ма?", "44 өлшем пальто", "Жеткізу қанша күн?"], ru: ["Синее платье есть?", "Пальто 44 размера", "Сколько дней доставка?"] } }
  };
  let lang = (() => { try { return localStorage.getItem("wa-lang") || "kk"; } catch (e) { return "kk"; } })();
  let biz = "beauty", msgs = [], busy = false;
  const $ = s => document.querySelector(s);
  const chat = $("#chat"), form = $("#form"), input = $("#msg");
  const now = () => new Date().toTimeString().slice(0, 5);
  const fmt = n => Math.round(n).toLocaleString("ru-RU").replace(/ /g, " ") + " ₸";

  // --- тіл ---
  document.querySelectorAll("[data-ru]").forEach(el => el.dataset.kk = el.textContent);
  function applyLang() {
    document.documentElement.lang = lang === "ru" ? "ru" : "kk";
    document.querySelectorAll("[data-ru]").forEach(el => el.textContent = lang === "ru" ? el.dataset.ru : el.dataset.kk);
    input.placeholder = lang === "ru" ? "Сообщение" : "Хабарлама";
    $("#lang").textContent = lang === "ru" ? "KZ" : "RU";
  }
  $("#lang").onclick = () => { lang = lang === "ru" ? "kk" : "ru"; try { localStorage.setItem("wa-lang", lang); } catch (e) {} applyLang(); reset(); };

  // --- чат ---
  function scroll() { chat.scrollTop = chat.scrollHeight; requestAnimationFrame(() => chat.scrollTop = chat.scrollHeight); }
  function bubble(role, text, media) {
    const d = document.createElement("div");
    d.className = "b " + (role === "user" ? "out" : "in");
    if (media?.image) { const i = new Image(); i.src = media.image; i.alt = ""; d.append(i); }
    if (media?.audio) { const a = document.createElement("audio"); a.controls = true; a.src = media.audio; d.append(a); }
    if (text) d.append(document.createTextNode(text));
    const t = document.createElement("time"); t.textContent = now() + (role === "user" ? " ✓✓" : ""); d.append(t);
    chat.append(d); scroll();
  }
  function card(a) {
    if (a.type === "invoice") {
      const d = document.createElement("div"); d.className = "inv";
      d.innerHTML = `<div class="h"><span>Kaspi.kz</span><span>№${a.no || 91042}</span></div><div class="c"></div><button type="button"></button>`;
      d.querySelector(".c").append(document.createTextNode(a.item || ""), Object.assign(document.createElement("b"), { textContent: fmt(a.amount || 0) }));
      const btn = d.querySelector("button"); btn.textContent = lang === "ru" ? "Оплатить" : "Төлеу";
      btn.onclick = () => { btn.textContent = lang === "ru" ? "Демо: оплата не проходит" : "Демо: төлем өтпейді"; };
      chat.append(d);
    } else if (a.type === "booking") {
      const d = document.createElement("div"); d.className = "bk";
      d.textContent = (lang === "ru" ? "📅 Запись в CRM: " : "📅 CRM-ге жазылды: ") + [a.item, a.slot].filter(Boolean).join(" · ");
      chat.append(d);
    } else if (a.type === "handoff") {
      const d = document.createElement("div"); d.className = "bk";
      d.textContent = lang === "ru" ? "🙋 Менеджер получил уведомление" : "🙋 Менеджерге хабар кетті";
      chat.append(d);
    }
    scroll();
  }
  function typing(on) {
    let t = chat.querySelector(".typing");
    if (on && !t) { t = document.createElement("div"); t.className = "typing"; t.innerHTML = "<i></i><i></i><i></i>"; chat.append(t); scroll(); }
    if (!on && t) t.remove();
    $("#status").textContent = on ? (lang === "ru" ? "печатает…" : "жазып жатыр…") : (lang === "ru" ? "онлайн · AI-агент" : "онлайн · AI агент");
  }
  function quick() {
    const q = $("#quick"); q.innerHTML = "";
    BIZ[biz].quick[lang].forEach(t => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.onclick = () => send(t); q.append(b); });
  }
  function reset() {
    msgs = []; chat.innerHTML = "";
    const g = BIZ[biz].greet[lang];
    $("#bizName").textContent = BIZ[biz].name; $("#ava").textContent = BIZ[biz].ava;
    msgs.push({ role: "bot", text: g }); bubble("bot", g); quick();
  }
  async function send(text, media) {
    if (busy || (!text && !media)) return;
    busy = true;
    const m = { role: "user", text: text || "", ...media };
    msgs.push(m); bubble("user", text, media);
    typing(true);
    const slow = setTimeout(() => { $("#status").textContent = lang === "ru" ? "сервер просыпается, ~30 сек…" : "сервер оянып жатыр, ~30 сек…"; }, 6000);
    try {
      const r = await fetch(API, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ biz, msgs: msgs.slice(-16) }) });
      const j = await r.json();
      await new Promise(res => setTimeout(res, 400));
      typing(false);
      msgs.push({ role: "bot", text: j.reply }); bubble("bot", j.reply);
      if (j.action) card(j.action);
    } catch (e) {
      typing(false);
      bubble("bot", lang === "ru" ? "Связь прервалась, отправьте ещё раз 🙏" : "Байланыс үзілді, қайта жіберіңіз 🙏");
      msgs.pop();
    } finally { clearTimeout(slow); busy = false; }
  }
  form.onsubmit = e => { e.preventDefault(); const t = input.value.trim(); input.value = ""; send(t); };
  document.querySelectorAll(".biz button").forEach(b => b.onclick = () => {
    document.querySelectorAll(".biz button").forEach(x => x.setAttribute("aria-selected", x === b));
    biz = b.dataset.biz; reset();
  });

  // --- сурет: 800px-ке кішірейтіп жібереміз ---
  $("#photo").onchange = e => {
    const f = e.target.files[0]; e.target.value = ""; if (!f) return;
    const img = new Image(), url = URL.createObjectURL(f);
    img.onload = () => {
      const k = Math.min(1, 800 / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = img.width * k; c.height = img.height * k;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      send(input.value.trim(), { image: c.toDataURL("image/jpeg", .82) }); input.value = "";
    };
    img.src = url;
  };

  // --- дауыс ---
  let rec = null, chunks = [];
  $("#mic").onclick = async () => {
    const mic = $("#mic");
    if (rec && rec.state === "recording") { rec.stop(); return; }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { bubble("bot", lang === "ru" ? "Браузер не поддерживает запись голоса" : "Браузер дауыс жазуды қолдамайды"); return; }
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true });
      rec = new MediaRecorder(st); chunks = [];
      rec.ondataavailable = ev => chunks.push(ev.data);
      rec.onstop = () => {
        st.getTracks().forEach(t => t.stop()); mic.classList.remove("rec");
        const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
        if (blob.size < 1500) return;
        const fr = new FileReader(); fr.onload = () => send("", { audio: fr.result.replace(/;codecs=[^;]+/, "") }); fr.readAsDataURL(blob);
      };
      rec.start(); mic.classList.add("rec");
      setTimeout(() => rec && rec.state === "recording" && rec.stop(), 30000);
    } catch (e) { bubble("bot", lang === "ru" ? "Нет доступа к микрофону" : "Микрофонға рұқсат жоқ"); }
  };

  // --- CRM сандары ---
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; io.unobserve(en.target);
    const el = en.target, end = +el.dataset.count, plain = "plain" in el.dataset, t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / 1200), v = end * (1 - Math.pow(1 - p, 3)); el.textContent = plain ? Math.round(v) : fmt(v); if (p < 1) requestAnimationFrame(step); };
    matchMedia("(prefers-reduced-motion: reduce)").matches ? (el.textContent = plain ? end : fmt(end)) : requestAnimationFrame(step);
  }), { threshold: .4 });
  document.querySelectorAll("[data-count]").forEach(el => io.observe(el));

  applyLang(); reset();
  fetch(API.replace("/wa/demo", "/"), { mode: "no-cors" }).catch(() => {}); // серверді алдын ала ояту
})();
