/* 音乐站地图 — 交互层：6 语言 i18n + 过滤 + FLIP + 3D 倾斜 */
(function () {
  const DATA = window.NAV_DATA;
  if (!DATA) return;

  const grid = document.getElementById("grid");
  const empty = document.getElementById("empty");
  const q = document.getElementById("q");
  const chips = [...document.querySelectorAll(".chip")];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const UI = DATA.ui || {};
  const LANGS = ["zh-CN", "zh-TW", "en", "vi", "ko", "ja"];
  const CAT_LABEL = { 直下: "DIRECT", 无损: "LOSSLESS", 国际: "GLOBAL", 合法: "LICENSED", 工具: "TOOLS", 其它: "OTHER" };
  const TITLES = {
    "zh-CN": "音乐站地图 · 151 个候选实测，只有 84 个能用",
    "zh-TW": "音樂站地圖 · 151 個候選實測，只有 84 個能用",
    en: "Free music download map · 151 tested, only 84 survived",
    vi: "Bản đồ tải nhạc miễn phí · thử 151, chỉ 84 dùng được",
    ko: "무료 음악 다운로드 지도 · 151개 검증, 84개만 사용 가능",
    ja: "無料音楽ダウンロード地図 · 151 件検証、使えるのは 84 件",
  };

  let lang = "zh-CN";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function descOf(s) {
    if (lang === "zh-CN") return s.desc;
    if (lang === "zh-TW") return s.descTw || s.desc;
    if (s.descI18n && s.descI18n[lang]) return s.descI18n[lang];
    return s.desc;
  }

  function cardHTML(s) {
    return `<a class="card" href="${s.url}" target="_blank" rel="noopener noreferrer" data-cat="${s.cat}" data-key="${(s.name + " " + s.host + " " + s.desc).toLowerCase()}">
      <span class="card__top">
        <span class="card__cat">${CAT_LABEL[s.cat] || "OTHER"}</span>
        <span class="card__state"><i></i>${esc((UI[lang] || {}).online || "在线")}</span>
      </span>
      <h3 class="card__name">${esc(s.name)}</h3>
      <span class="card__host">${esc(s.host)}</span>
      <p class="card__desc">${esc(descOf(s))}</p>
      <span class="card__go">${esc((UI[lang] || {}).open || "打开")} <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M17 7H9M17 7v8"/></svg></span>
    </a>`;
  }

  /* ---------- 计数 ---------- */
  const T = DATA.totals || {};
  const totals = [T.tested || 0, T.online || 0, T.curated || 0, 5];
  function countUp() {
    document.querySelectorAll("[data-count]").forEach((el, i) => {
      const target = totals[i] != null ? totals[i] : +el.dataset.count;
      if (reduce) { el.textContent = target; return; }
      const t0 = performance.now();
      (function tick(now) {
        const p = Math.min(1, (now - t0) / 700);
        el.textContent = Math.round(target * (1 - Math.pow(2, -10 * p)));
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      })(t0);
    });
  }

  /* ---------- 分类计数 ---------- */
  const counts = { all: DATA.sites.length };
  DATA.sites.forEach((s) => (counts[s.cat] = (counts[s.cat] || 0) + 1));
  document.getElementById("c-all").textContent = counts.all;
  ["直下", "无损", "国际", "合法", "工具"].forEach((c) => {
    const el = document.getElementById("c-" + c);
    if (el) el.textContent = counts[c] || 0;
  });

  /* ---------- 渲染 ---------- */
  let cards = [];

  function render() {
    grid.innerHTML = DATA.sites.map(cardHTML).join("");
    cards = [...grid.children];
    grid.querySelectorAll(".card").forEach((c, i) => {
      if (i < 9 && !reduce) c.style.animationDelay = 60 + i * 34 + "ms";
    });
    applyFilter(true);
  }

  /* ---------- i18n ---------- */
  function applyLang(next, save) {
    lang = LANGS.includes(next) ? next : "zh-CN";
    const dict = UI[lang] || UI["zh-CN"] || {};
    document.documentElement.lang = lang;
    document.title = TITLES[lang] || TITLES["zh-CN"];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const k = el.dataset.i18nPh;
      if (dict[k]) el.placeholder = dict[k];
    });
    const cur = document.getElementById("lang-cur");
    if (cur) cur.textContent = (dict.name || "简体中文");
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.lang === lang)));

    render();
    if (save) {
      try { localStorage.setItem("nav-lang", lang); } catch (e) {}
    }
  }

  /* ---------- 语言菜单 ---------- */
  const langWrap = document.getElementById("lang");
  const langBtn = document.getElementById("lang-btn");
  const langMenu = document.getElementById("lang-menu");

  function closeMenu() {
    langMenu.hidden = true;
    langBtn.setAttribute("aria-expanded", "false");
  }
  langBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = langMenu.hidden;
    langMenu.hidden = !open;
    langBtn.setAttribute("aria-expanded", String(open));
  });
  langMenu.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (!b) return;
    applyLang(b.dataset.lang, true);
    closeMenu();
  });
  document.addEventListener("click", (e) => {
    if (!langWrap.contains(e.target)) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------- 3D 倾斜 ---------- */
  if (!reduce && window.matchMedia("(hover: hover)").matches) {
    let raf = 0;
    let ev = null;
    grid.addEventListener("pointermove", (e) => {
      ev = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const card = ev.target.closest(".card");
        if (!card) return;
        const r = card.getBoundingClientRect();
        const px = (ev.clientX - r.left) / r.width;
        const py = (ev.clientY - r.top) / r.height;
        card.style.setProperty("--ry", ((px - 0.5) * 7).toFixed(2) + "deg");
        card.style.setProperty("--rx", ((0.5 - py) * 7).toFixed(2) + "deg");
        card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      });
    });
    grid.addEventListener("pointerleave", () => {
      cards.forEach((c) => {
        c.style.setProperty("--rx", "0deg");
        c.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---------- 过滤 + FLIP ---------- */
  let activeCat = "all";
  let term = "";

  function matches(card) {
    if (activeCat !== "all" && card.dataset.cat !== activeCat) return false;
    if (!term) return true;
    return card.dataset.key.includes(term);
  }

  function applyFilter(silent) {
    if (!silent) {
      const first = new Map();
      cards.forEach((c) => { if (!c.hidden) first.set(c, c.getBoundingClientRect()); });
      cards.forEach((c) => { c.hidden = !matches(c); });
      empty.hidden = cards.some((c) => !c.hidden);
      if (!reduce) {
        cards.forEach((c) => {
          if (c.hidden || !first.has(c)) return;
          const a = first.get(c);
          const b = c.getBoundingClientRect();
          const dx = a.left - b.left;
          const dy = a.top - b.top;
          if (!dx && !dy) return;
          c.style.transition = "none";
          c.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
          requestAnimationFrame(() => {
            c.style.transition = "";
            c.style.transform = "";
          });
        });
      }
      return;
    }
    cards.forEach((c) => { c.hidden = !matches(c); });
    empty.hidden = cards.some((c) => !c.hidden);
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => {
        c.classList.remove("is-active");
        c.setAttribute("aria-selected", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-selected", "true");
      activeCat = chip.dataset.cat;
      applyFilter(false);
    });
  });

  let timer = 0;
  q.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      term = q.value.trim().toLowerCase();
      applyFilter(false);
    }, 70);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== q) {
      e.preventDefault();
      q.focus();
    }
    if (e.key === "Escape" && document.activeElement === q) {
      q.value = "";
      term = "";
      applyFilter(false);
    }
  });

  /* ---------- sticky ---------- */
  const controls = document.querySelector(".controls");
  const sentinel = document.createElement("div");
  sentinel.setAttribute("aria-hidden", "true");
  controls.parentNode.insertBefore(sentinel, controls);
  new IntersectionObserver(([e]) => controls.classList.toggle("is-stuck", !e.isIntersecting), { threshold: 1 }).observe(sentinel);

  /* ---------- 启动 ---------- */
  let saved = null;
  try { saved = localStorage.getItem("nav-lang"); } catch (e) {}
  const nav = (navigator.language || "zh-CN").toLowerCase();
  const detected = saved || (nav.startsWith("zh-tw") || nav.startsWith("zh-hk") ? "zh-TW"
    : nav.startsWith("zh") ? "zh-CN"
    : nav.startsWith("vi") ? "vi"
    : nav.startsWith("ko") ? "ko"
    : nav.startsWith("ja") ? "ja"
    : nav.startsWith("en") ? "en" : "zh-CN");

  countUp();
  applyLang(detected, false);
  langMenu.hidden = true;
})();

