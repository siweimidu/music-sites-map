/* 音乐站地图 — 原生交互层：过滤 + FLIP + spotlight + count-up */
(function () {
  const DATA = window.NAV_DATA;
  if (!DATA) return;

  const grid = document.getElementById("grid");
  const empty = document.getElementById("empty");
  const q = document.getElementById("q");
  const chips = [...document.querySelectorAll(".chip")];
  const deadList = document.getElementById("dead-list");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const STATE_LABEL = { online: "在线", guarded: "需过验证", offline: "已失效" };
  const CAT_LABEL = { 直下: "DIRECT", 无损: "LOSSLESS", 国际: "GLOBAL", 合法: "LICENSED", 工具: "TOOLS", 其它: "OTHER" };

  /* ---------------- 卡片 ---------------- */
  function cardHTML(s) {
    const label = STATE_LABEL[s.state] || "在线";
    return `<a class="card" href="${s.url}" target="_blank" rel="noopener noreferrer" data-cat="${s.cat}" data-state="${s.state}" data-key="${(s.name + " " + s.host + " " + s.desc).toLowerCase()}">
      <span class="card__top">
        <span class="card__cat">${CAT_LABEL[s.cat] || "OTHER"}</span>
        <span class="card__state" data-state="${s.state}"><i></i>${label}</span>
      </span>
      <h3 class="card__name">${esc(s.name)}</h3>
      <span class="card__host">${esc(s.host)}</span>
      <p class="card__desc">${esc(s.desc || "实测可打开的免费音乐站点")}</p>
      <span class="card__go">打开 <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M17 7H9M17 7v8"/></svg></span>
    </a>`;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  grid.innerHTML = DATA.sites.map(cardHTML).join("");

  /* ---------------- 失效清单 ---------------- */
  deadList.innerHTML = DATA.dead
    .map((d) => `<li><i aria-hidden="true"></i><b>${esc(d.host)}</b><span>${esc(d.reason || "不可用")}</span></li>`)
    .join("");

  /* ---------------- 计数 ---------------- */
  const counts = { all: DATA.sites.length };
  DATA.sites.forEach((s) => (counts[s.cat] = (counts[s.cat] || 0) + 1));
  document.getElementById("c-all").textContent = counts.all;
  ["直下", "无损", "国际", "合法", "工具"].forEach((c) => {
    const el = document.getElementById("c-" + c);
    if (el) el.textContent = counts[c] || 0;
  });

  /* ---------------- count-up ---------------- */
  const T = DATA.totals || {};
  const totals = [T.tested || 0, T.online || 0, T.guarded || 0, T.offline || 0];
  document.querySelectorAll("[data-count]").forEach((el, i) => {
    const target = totals[i] != null ? totals[i] : +el.dataset.count;
    if (reduce) { el.textContent = target; return; }
    const t0 = performance.now();
    const dur = 1100;
    (function tick(t) {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  });

  /* ---------------- 入场 ---------------- */
  const cards = [...grid.children];
  cards.forEach((c, i) => (c.style.setProperty("--d", Math.min(i, 24) * 34 + "ms")));

  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    cards.forEach((c) => io.observe(c));
  } else {
    cards.forEach((c) => c.classList.add("in"));
  }

  /* ---------------- spotlight ---------------- */
  grid.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
    card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
  });

  /* ---------------- 过滤 + FLIP ---------------- */
  let activeCat = "all";
  let term = "";

  function matches(card) {
    if (activeCat !== "all" && card.dataset.cat !== activeCat) return false;
    if (!term) return true;
    return card.dataset.key.includes(term);
  }

  function applyFilter() {
    const visible = cards.filter((c) => !c.hidden);
    const first = new Map();
    visible.forEach((c) => first.set(c, c.getBoundingClientRect()));

    let shown = 0;
    cards.forEach((c) => {
      const hit = matches(c);
      c.hidden = !hit;
      if (hit) shown++;
    });
    empty.hidden = shown > 0;

    if (reduce) {
      cards.forEach((c) => c.classList.add("in"));
      return;
    }

    // FLIP：留下来的卡片从旧位置弹回新位置
    const moved = cards.filter((c) => !c.hidden && first.has(c) && first.get(c).top !== c.getBoundingClientRect().top);
    moved.forEach((c) => {
      const a = first.get(c);
      const b = c.getBoundingClientRect();
      const dx = a.left - b.left;
      const dy = a.top - b.top;
      if (!dx && !dy) return;
      c.style.transition = "none";
      c.style.transform = `translate(${dx}px, ${dy}px)`;
      requestAnimationFrame(() => {
        c.style.transition = "";
        c.style.transform = "";
        c.style.transitionDelay = "0ms";
      });
    });
    // 新出现的卡片补入场
    cards.filter((c) => !c.hidden && !first.has(c)).forEach((c) => c.classList.add("in"));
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
    }, 90);
  });

  // "/" 聚焦，Esc 清空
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

  /* ---------------- sticky 状态 ---------------- */
  const controls = document.querySelector(".controls");
  const sentinel = document.createElement("div");
  sentinel.setAttribute("aria-hidden", "true");
  controls.parentNode.insertBefore(sentinel, controls);
  new IntersectionObserver(([e]) => controls.classList.toggle("is-stuck", !e.isIntersecting), { threshold: 1 }).observe(sentinel);

  /* ticker 复制一份，做无缝滚动 */
  const track = document.querySelector(".ticker__track");
  if (track) track.innerHTML += track.innerHTML;
})();
