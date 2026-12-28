/* 音乐站地图 — 交互层：过滤 + FLIP + 3D 倾斜 + 计数
   原则：所有动效只改 transform / opacity，不触发重排重绘 */
(function () {
  const DATA = window.NAV_DATA;
  if (!DATA) return;

  const grid = document.getElementById("grid");
  const empty = document.getElementById("empty");
  const q = document.getElementById("q");
  const chips = [...document.querySelectorAll(".chip")];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const CAT_LABEL = { 直下: "DIRECT", 无损: "LOSSLESS", 国际: "GLOBAL", 合法: "LICENSED", 工具: "TOOLS", 其它: "OTHER" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function cardHTML(s) {
    return `<a class="card" href="${s.url}" target="_blank" rel="noopener noreferrer" data-cat="${s.cat}" data-key="${(s.name + " " + s.host + " " + s.desc).toLowerCase()}">
      <span class="card__top">
        <span class="card__cat">${CAT_LABEL[s.cat] || "OTHER"}</span>
        <span class="card__state"><i></i>在线</span>
      </span>
      <h3 class="card__name">${esc(s.name)}</h3>
      <span class="card__host">${esc(s.host)}</span>
      <p class="card__desc">${esc(s.desc || "实测可直接打开")}</p>
      <span class="card__go">打开 <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M17 7H9M17 7v8"/></svg></span>
    </a>`;
  }

  grid.innerHTML = DATA.sites.map(cardHTML).join("");
  const cards = [...grid.children];

  /* ---------- 计数：700ms 内一次到位，easeOutExpo ---------- */
  const T = DATA.totals || {};
  const totals = [T.tested || 0, T.online || 0, T.curated || 0, 5];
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

  /* ---------- 分类计数 ---------- */
  const counts = { all: DATA.sites.length };
  DATA.sites.forEach((s) => (counts[s.cat] = (counts[s.cat] || 0) + 1));
  document.getElementById("c-all").textContent = counts.all;
  ["直下", "无损", "国际", "合法", "工具"].forEach((c) => {
    const el = document.getElementById("c-" + c);
    if (el) el.textContent = counts[c] || 0;
  });

  /* ---------- 3D 倾斜 + 高光：pointermove 节流到一帧一次 ---------- */
  if (!reduce && window.matchMedia("(hover: hover)").matches) {
    let raf = 0;
    let lastEvent = null;
    grid.addEventListener("pointermove", (e) => {
      lastEvent = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const card = lastEvent.target.closest(".card");
        if (!card) return;
        const r = card.getBoundingClientRect();
        const px = (lastEvent.clientX - r.left) / r.width;
        const py = (lastEvent.clientY - r.top) / r.height;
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

  function applyFilter() {
    const first = new Map();
    cards.forEach((c) => { if (!c.hidden) first.set(c, c.getBoundingClientRect()); });

    let shown = 0;
    cards.forEach((c) => {
      const hit = matches(c);
      c.hidden = !hit;
      if (hit) shown++;
    });
    empty.hidden = shown > 0;

    if (reduce) return;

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

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => {
        c.classList.remove("is-active");
        c.setAttribute("aria-selected", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-selected", "true");
      activeCat = chip.dataset.cat;
      applyFilter();
    });
  });

  let timer = 0;
  q.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      term = q.value.trim().toLowerCase();
      applyFilter();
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
      applyFilter();
    }
  });

  /* ---------- sticky 状态偏移 ---------- */
  const controls = document.querySelector(".controls");
  const sentinel = document.createElement("div");
  sentinel.setAttribute("aria-hidden", "true");
  controls.parentNode.insertBefore(sentinel, controls);
  new IntersectionObserver(([e]) => controls.classList.toggle("is-stuck", !e.isIntersecting), { threshold: 1 }).observe(sentinel);

  /* ---------- ticker：复制一份做无缝，滚动时暂停省电 ---------- */
  const track = document.querySelector(".ticker__track");
  if (track) {
    track.innerHTML += track.innerHTML;
    let idle = 0;
    window.addEventListener("scroll", () => {
      track.classList.add("is-paused");
      clearTimeout(idle);
      idle = setTimeout(() => track.classList.remove("is-paused"), 160);
    }, { passive: true });
  }
})();
