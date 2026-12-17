// =========================================================================
// Rewards · Reward Pool (gearbox) + live M4 Flip Challenge banner
// Split-flap board, tachometer, gear tabs, checkpoint road, flip cards, stage.
// Preview a member with ?lots=320 (enrolled, 320 lots) or ?lots=0.
// =========================================================================
(() => {
  const D = window.NFX_DATA, R = D.rewards, N = window.NFX, { icon, esc, num } = N;
  const tiers = [...R.tiers].sort((a, b) => a.lots - b.lots); // low → high
  const gears = R.gears;
  const q = new URLSearchParams(location.search);
  const S = {
    enrolled: q.has("lots") || R.demoUserLots > 0,
    lots: q.has("lots") ? Math.max(0, Number(q.get("lots")) || 0) : R.demoUserLots,
    gear: 1, sel: null,
  };
  const short = (n) => (n >= 1000 ? (n / 1000).toString().replace(/\.0$/, "") + "K" : String(n));
  const fmtLots = (n) => (n < 1 ? String(n) : Number(n).toLocaleString("en-IN"));
  const unlocked = (t) => S.enrolled && S.lots >= t.lots;
  const nextTier = () => (S.enrolled ? tiers.find((t) => t.lots > S.lots) : tiers[0]);
  const gearOf = (lots) => { let g = 0; tiers.forEach((t) => { if (lots >= t.lots) g = t.gear; }); return g; };

  // generic coupe line drawing (no logos)
  N.car = (cls = "") => `<svg class="car-line ${cls}" viewBox="0 0 300 110" aria-hidden="true">
    <path class="draw" pathLength="1" d="M10 78C12 66 30 60 52 58L92 56C110 40 140 30 178 30C205 30 228 40 248 54C268 56 286 60 292 70V80C292 84 289 86 285 86H252M208 86H98M54 86H18C12 86 10 83 10 78Z"/>
    <path class="draw" pathLength="1" d="M100 56C116 43 142 36 172 36L175 56ZM182 36C206 37 224 44 238 55L184 56Z"/>
    <path class="draw" pathLength="1" d="M28 70L284 66M246 60H262"/>
    <circle class="draw" pathLength="1" cx="76" cy="86" r="18"/><circle class="draw" pathLength="1" cx="230" cy="86" r="18"/>
    <circle class="draw" pathLength="1" cx="76" cy="86" r="7"/><circle class="draw" pathLength="1" cx="230" cy="86" r="7"/></svg>`;

  // ---------- static fills ----------
  document.querySelectorAll("[data-tier-count]").forEach((el) => (el.textContent = tiers.length));
  document.querySelectorAll("[data-broker]").forEach((el) => (el.textContent = D.broker));

  // ---------- split-flap board ----------
  const flap = document.getElementById("flap"), W = 12;
  flap.innerHTML = Array.from({ length: W }, () => '<span class="cell blank">·</span>').join("");
  const cells = [...flap.children];
  const CH = "ABCDEFGHIJKLMNOPRSTUVWXYZ0123456789$";
  const flipOnce = async (c, ch) => {
    if (!c.animate) { c.textContent = ch; return; }
    await c.animate([{ transform: "rotateX(0)" }, { transform: "rotateX(-90deg)" }], { duration: 55, easing: "ease-in" }).finished;
    c.textContent = ch === " " ? "·" : ch; c.classList.toggle("blank", ch === " ");
    await c.animate([{ transform: "rotateX(90deg)" }, { transform: "rotateX(0)" }], { duration: 55, easing: "ease-out" }).finished;
  };
  const showWord = (w) => {
    const pad = Math.max(0, Math.floor((W - w.length) / 2)), text = (" ".repeat(pad) + w).padEnd(W).slice(0, W);
    return Promise.all(cells.map(async (c, i) => {
      const target = text[i];
      if (N.reduce) { c.textContent = target === " " ? "·" : target; c.classList.toggle("blank", target === " "); return; }
      await new Promise((r) => setTimeout(r, i * 45));
      const spins = target === " " ? 1 : 2 + Math.floor(Math.random() * 4);
      for (let k = 0; k < spins; k++) await flipOnce(c, k === spins - 1 ? target : CH[Math.floor(Math.random() * CH.length)]);
    }));
  };
  (async () => { let i = 0; await new Promise((r) => setTimeout(r, 500));
    for (;;) { await showWord(R.flipWords[i % R.flipWords.length]); i++; await new Promise((r) => setTimeout(r, 2600)); if (N.reduce && i >= R.flipWords.length) break; } })();

  // ---------- tachometer ----------
  const svg = document.getElementById("tacho"), C = 200, RAD = 160, A0 = 135, SWEEP = 270;
  const pos = (i) => (i + 1) / tiers.length; // tier i position 0..1
  const frac = (lots) => {
    if (lots <= 0) return 0;
    if (lots >= tiers.at(-1).lots) return 1;
    let lo = 0, loP = 0;
    for (let i = 0; i < tiers.length; i++) {
      if (lots < tiers[i].lots) return loP + ((lots - lo) / (tiers[i].lots - lo)) * (pos(i) - loP);
      lo = tiers[i].lots; loP = pos(i);
    }
    return 1;
  };
  const lotsAt = (f) => {
    if (f <= 0) return 0;
    let lo = 0, loP = 0;
    for (let i = 0; i < tiers.length; i++) { if (f <= pos(i)) return lo + ((f - loP) / (pos(i) - loP)) * (tiers[i].lots - lo); lo = tiers[i].lots; loP = pos(i); }
    return tiers.at(-1).lots;
  };
  const pt = (f, r) => { const a = ((A0 + f * SWEEP) * Math.PI) / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
  const arc = (f0, f1, r) => { const [x0, y0] = pt(f0, r), [x1, y1] = pt(f1, r), big = (f1 - f0) * SWEEP > 180 ? 1 : 0; return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${big} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`; };
  let g = `<defs><linearGradient id="tachoGrad" x1="0" x2="1" y1="1" y2="0"><stop offset="0" stop-color="#7a5a3c"/><stop offset=".6" stop-color="#c9a27a"/><stop offset="1" stop-color="#f0dcc0"/></linearGradient></defs>`;
  g += `<path class="track" d="${arc(0, 1, RAD)}"/><path class="fill" id="tFill" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" d="${arc(0, 1, RAD)}"/>`;
  g += `<path class="red" d="${arc(pos(tiers.length - 3), 1, RAD + 20)}"/>`;
  for (let k = 0; k <= tiers.length * 3; k++) {
    const f = k / (tiers.length * 3), major = k % 3 === 0, [x0, y0] = pt(f, RAD - 18), [x1, y1] = pt(f, RAD - (major ? 34 : 26));
    g += `<line class="tick${major ? " major" : ""}" data-f="${f.toFixed(4)}" x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}"/>`;
  }
  // label the first checkpoint of each gear and the top one; every checkpoint still gets a major tick
  tiers.forEach((t, i) => {
    if (!(i === tiers.length - 1 || i === 0 || tiers[i - 1].gear !== t.gear)) return;
    const [x, y] = pt(pos(i), RAD - 54); g += `<text class="lbl" data-f="${pos(i).toFixed(4)}" x="${x.toFixed(1)}" y="${y.toFixed(1)}">${short(t.lots)}</text>`;
  });
  g += `<g id="needle"><path d="M${C - 4} ${C + 18}L${C} ${C - RAD + 14}L${C + 4} ${C + 18}Z" fill="#e7cfae"/><path d="M${C} ${C}L${C} ${C - RAD + 14}" stroke="#fff" stroke-width="1" opacity=".6"/></g>`;
  g += `<circle class="hub" cx="${C}" cy="${C}" r="13"/><circle cx="${C}" cy="${C}" r="4" fill="#c9a27a"/>`;
  svg.innerHTML = g;
  const needle = svg.querySelector("#needle"), tFill = svg.querySelector("#tFill");
  const ticks = [...svg.querySelectorAll(".tick, .lbl")], lights = [...document.querySelectorAll("#lights i")];
  const rpm = document.getElementById("rpm"), rpmSub = document.getElementById("rpmSub"), gearNow = document.getElementById("gearNow");
  let cur = 0, lastGear = -1;
  const draw = (f) => {
    cur = f;
    needle.setAttribute("transform", `rotate(${(A0 + 90 + f * SWEEP - 360).toFixed(2)} ${C} ${C})`);
    tFill.setAttribute("stroke-dashoffset", (1 - f).toFixed(4));
    ticks.forEach((t) => t.classList.toggle("hit", Number(t.dataset.f) <= f + 1e-4 && f > 0));
    const on = Math.round(f * lights.length);
    lights.forEach((l, i) => { l.classList.toggle("on", i < on); l.classList.toggle("amber", i >= 4 && i < 6); l.classList.toggle("red", i >= 6); });
    const lots = lotsAt(f);
    rpm.textContent = lots <= 0 ? "0" : lots < 1 ? lots.toFixed(1) : Math.round(lots).toLocaleString("en-IN");
    const gg = gearOf(lots);
    if (gg !== lastGear) { gearNow.textContent = gg ? gears[gg - 1].roman : "N"; gearNow.classList.remove("pop"); void gearNow.offsetWidth; gearNow.classList.add("pop"); lastGear = gg; }
  };
  const tween = (to, dur, ease = (t) => 1 - Math.pow(1 - t, 3)) => new Promise((res) => {
    const from = cur, t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / dur); draw(from + (to - from) * ease(p)); p < 1 ? requestAnimationFrame(step) : res(); };
    requestAnimationFrame(step);
  });
  const io = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const setSub = () => {
    const left = Math.max(0, tiers.at(-1).lots - S.lots);
    rpmSub.textContent = !S.enrolled ? "Enroll to start counting" : left ? `${num(left)} to the top reward` : "Every reward unlocked";
    document.getElementById("tacho").setAttribute("aria-label", `Lot tachometer: ${S.enrolled ? fmtLots(S.lots) : 0} lots counted`);
  };
  let revving = false;
  async function startUp() {
    setSub();
    if (N.reduce) { draw(frac(S.lots)); return; }
    revving = true;
    await tween(1, 1500, io);
    const box = document.getElementById("lights"); box.classList.add("flash");
    await new Promise((r) => setTimeout(r, 650)); box.classList.remove("flash");
    await tween(frac(S.enrolled ? S.lots : 0), 1400, io);
    revving = false;
  }
  setTimeout(startUp, 700);
  // idle engine blips while the hero is on screen
  let heroVisible = true;
  if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => (heroVisible = e.isIntersecting)).observe(svg);
  if (!N.reduce) setInterval(async () => {
    if (revving || !heroVisible || document.hidden) return;
    revving = true; const base = cur;
    await tween(Math.min(1, base + 0.16), 260, (t) => 1 - Math.pow(1 - t, 2));
    await tween(base, 700); revving = false;
  }, 5200);

  // ---------- status banner ----------
  const statusEl = document.getElementById("status");
  function renderStatus() {
    const glow = '<div class="glow"></div>';
    if (!S.enrolled) {
      statusEl.innerHTML = `${glow}<div class="status-top">
        <div><span class="tag">${icon("flag")} Engine off</span><h3>Your climb starts the day you enroll</h3>
        <p>Enroll with your ${esc(D.broker)} email to see your lots on the road and claim each reward you pass.</p></div>
        <div class="status-cta"><a class="btn gold" href="#enroll" data-enroll>Enroll now ↗</a><small>Free · uses your ${esc(D.broker)} email</small></div></div>
        <div class="status-feats">
          <div><span class="icon-tile">${icon("calendar")}</span><p><b>Counts from today</b><span>Your lots start the day you enroll</span></p></div>
          <div><span class="icon-tile">${icon("chart")}</span><p><b>Every trade counts</b><span>Standard lots, any instrument, updated daily</span></p></div>
          <div><span class="icon-tile">${icon("trend")}</span><p><b>Four gears, ${tiers.length} rewards</b><span>The first reward unlocks at ${fmtLots(tiers[0].lots)} lot</span></p></div>
        </div>`;
      return;
    }
    const nx = nextTier(), done = tiers.filter(unlocked).length, prev = [...tiers].reverse().find((t) => t.lots <= S.lots);
    const base = prev ? prev.lots : 0, pct = nx ? Math.min(100, ((S.lots - base) / (nx.lots - base)) * 100) : 100;
    statusEl.innerHTML = `${glow}<div class="status-top">
      <div><span class="tag"><span class="dot live"></span> Engine running · Gear ${gearOf(S.lots) ? gears[gearOf(S.lots) - 1].roman : "N"}</span>
      <h3>${nx ? `${num(nx.lots - S.lots)} lots to <em style="color:var(--gold-3)">${esc(nx.title)}</em>` : `Every reward <em style="color:var(--gold-3)">unlocked.</em>`}</h3>
      <p>${done} of ${tiers.length} rewards unlocked. Lots update once a day.</p></div>
      <div class="status-cta"><a class="btn ghost sm" href="#road">View my road ↗</a></div></div>
      <div class="progress"><div class="progress-row"><span>Lots counted <b class="mono">${num(S.lots)}</b></span><span>${nx ? `Next at <b class="mono">${fmtLots(nx.lots)}</b>` : "Finish line"}</span></div>
      <div class="bar" role="progressbar" aria-label="Progress to next reward" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><i data-w="${pct.toFixed(1)}"></i></div></div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => statusEl.querySelectorAll(".bar i").forEach((i) => (i.style.width = i.dataset.w + "%"))));
  }

  // ---------- gear tabs ----------
  const gearsEl = document.getElementById("gears");
  function renderGears() {
    gearsEl.innerHTML = gears.map((gg) => {
      const list = tiers.filter((t) => t.gear === gg.id), got = list.filter(unlocked).length;
      return `<button class="gear" role="tab" type="button" id="gear-${gg.id}" data-g="${gg.id}" aria-selected="${gg.id === S.gear}" aria-controls="cards">
        <span class="gc">${list.length} rewards</span><span class="rn">${gg.roman}</span><span class="gn">${esc(gg.name)}</span>
        <span class="gr">${fmtLots(list[0].lots)} – ${fmtLots(list.at(-1).lots)} lots</span><span class="gp"><i data-w="${((got / list.length) * 100).toFixed(0)}"></i></span></button>`;
    }).join("");
    requestAnimationFrame(() => requestAnimationFrame(() => gearsEl.querySelectorAll(".gp i").forEach((i) => (i.style.width = i.dataset.w + "%"))));
  }
  gearsEl.addEventListener("click", (e) => { const b = e.target.closest(".gear"); if (b) setGear(Number(b.dataset.g), true); });
  gearsEl.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const n = ((S.gear - 1 + (e.key === "ArrowRight" ? 1 : gears.length - 1)) % gears.length) + 1;
    setGear(n, true); gearsEl.querySelector(`[data-g="${n}"]`).focus();
  });

  // ---------- checkpoint road ----------
  const road = document.getElementById("road");
  const leftPct = (i) => 2 + (i / (tiers.length - 1)) * 96;
  function renderRoad() {
    let h = '<span class="road-line"></span><span class="road-fill" id="roadFill"></span>';
    gears.forEach((gg) => {
      const idx = tiers.map((t, i) => (t.gear === gg.id ? i : -1)).filter((i) => i >= 0);
      const a = leftPct(idx[0]) - 1.5, b = leftPct(idx.at(-1)) + 1.5;
      h += `<span class="road-seg${gearOf(S.enrolled ? S.lots : 0) >= gg.id ? " on" : ""}" style="left:${a}%;width:${b - a}%"></span>`;
    });
    tiers.forEach((t, i) => {
      h += `<button class="cp${unlocked(t) ? " unlocked" : ""}${t.grand ? " grand" : ""}" type="button" data-i="${i}" style="left:${leftPct(i)}%" aria-label="${fmtLots(t.lots)} lots: ${esc(t.title)}" aria-pressed="false"></button>
        <span class="cp-l${unlocked(t) ? " hit" : ""}" style="left:${leftPct(i)}%">${short(t.lots)}</span>`;
    });
    if (S.enrolled) h += `<span class="racer" id="racer" style="left:2%">${icon("car")}</span>`;
    road.innerHTML = h;
    // progress position between checkpoints
    let p = 0;
    if (S.enrolled && S.lots > 0) {
      const k = tiers.findIndex((t) => t.lots > S.lots);
      if (k === -1) p = 100; else if (k === 0) p = leftPct(0) * (S.lots / tiers[0].lots);
      else p = leftPct(k - 1) + ((S.lots - tiers[k - 1].lots) / (tiers[k].lots - tiers[k - 1].lots)) * (leftPct(k) - leftPct(k - 1));
    }
    road.dataset.p = Math.min(98, p);
    if (road.closest(".road").dataset.shown) driveRoad();
  }
  const driveRoad = () => {
    const p = Number(road.dataset.p || 0);
    const f = document.getElementById("roadFill"); if (f) f.style.width = Math.max(0, p - 2) + "%";
    const r = document.getElementById("racer"); if (r) r.style.left = Math.max(2, p) + "%";
    const wrap = road.closest(".road");
    if (wrap.scrollWidth > wrap.clientWidth) {
      const x = (road.offsetWidth * Math.max(2, p)) / 100 - wrap.clientWidth / 2;
      wrap.scrollTo({ left: Math.max(0, x), behavior: N.reduce ? "auto" : "smooth" });
    }
  };
  road.closest(".road").addEventListener("shown", () => setTimeout(driveRoad, 200));
  road.addEventListener("click", (e) => { const b = e.target.closest(".cp"); if (b) select(Number(b.dataset.i), true); });

  // ---------- flip cards ----------
  const cardsEl = document.getElementById("cards");
  function renderCards() {
    const nx = nextTier();
    cardsEl.setAttribute("aria-labelledby", `gear-${S.gear}`);
    cardsEl.innerHTML = tiers.map((t, i) => ({ t, i })).filter(({ t }) => t.gear === S.gear).map(({ t, i }, k) => {
      const st = unlocked(t) ? `<span class="st ok">${icon("check").replace("<svg", '<svg style="width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2"')} Unlocked</span>`
        : S.enrolled && t === nx ? `<span class="st nx"><span class="dot live"></span> Next · ${num(t.lots - S.lots)} to go</span>` : `<span class="st">${S.enrolled ? "Locked" : "Checkpoint " + (i + 1)}</span>`;
      return `<button class="fcard${t.grand ? " grand" : ""}" type="button" data-i="${i}" style="--i:${k}" aria-pressed="${S.sel === i}" aria-label="${fmtLots(t.lots)} lots: ${esc(t.title)}. ${esc(t.detail)}">
        <span class="fface front"><span class="top"><span class="icon-tile">${icon(t.icon)}</span><span class="lots">${fmtLots(t.lots)}<small>LOTS</small></span></span>
          <h4>${esc(t.title)}</h4>${st}${t.grand ? `<span class="grand-art">${esc(t.art || "")}</span>` : ""}</span>
        <span class="fface back" aria-hidden="true"><h4>${esc(t.title)}</h4><p>${esc(t.detail)}</p><span class="go">Open in the pit ${icon("arrow")}</span></span>
      </button>`;
    }).join("");
  }
  cardsEl.addEventListener("click", (e) => { const b = e.target.closest(".fcard"); if (b) select(Number(b.dataset.i)); });

  // ---------- stage ----------
  const stage = document.getElementById("stage");
  function select(i, fromRoad) {
    const t = tiers[i];
    if (t.gear !== S.gear) { S.gear = t.gear; gearsEl.querySelectorAll(".gear").forEach((b) => b.setAttribute("aria-selected", String(Number(b.dataset.g) === S.gear))); S.sel = i; renderCards(); }
    S.sel = i;
    cardsEl.querySelectorAll(".fcard").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.i) === i)));
    road.querySelectorAll(".cp").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.i) === i)));
    const nx = nextTier(), got = unlocked(t);
    const pct = got ? 100 : S.enrolled ? Math.min(99, (S.lots / t.lots) * 100) : 0, CIRC = 2 * Math.PI * 33;
    const ms = got ? "Unlocked and ready to claim" : S.enrolled ? `${num(t.lots - S.lots)} lots to go` : "Enroll to start counting";
    const act = got ? `<button class="btn gold sm" type="button" data-claim>Claim reward ↗</button>`
      : !S.enrolled ? `<a class="btn gold sm" href="#enroll" data-enroll>Enroll to start ↗</a>`
      : t === nx ? `<span class="pill" style="font-size:12.5px"><span class="dot live"></span>Your next checkpoint</span>` : "";
    stage.innerHTML = `<span class="tag">Checkpoint ${i + 1} of ${tiers.length} · Gear ${gears[t.gear - 1].roman}</span>
      <div class="big"><span class="icon-tile">${icon(t.icon)}</span>${t.grand ? `<span class="grand-art">${esc(t.art || "")}</span>` : ""}</div>
      <h3>${esc(t.title)}</h3><p class="sd">${esc(t.detail)}</p>
      <div class="meta">
        <svg class="ring" viewBox="0 0 78 78" role="img" aria-label="${Math.round(pct)}% of the way"><circle class="bg" cx="39" cy="39" r="33"/><circle class="fg" cx="39" cy="39" r="33" stroke-dasharray="${CIRC.toFixed(2)}" stroke-dashoffset="${CIRC.toFixed(2)}" data-off="${(CIRC * (1 - pct / 100)).toFixed(2)}"/><text x="39" y="40">${Math.round(pct)}%</text></svg>
        <div><span class="k">Lots needed</span><b>${fmtLots(t.lots)}</b><p class="ms">${ms}</p></div>
      </div>
      <div class="act">${act}</div><p class="msg" data-msg></p>`;
    stage.classList.remove("turn"); void stage.offsetWidth; stage.classList.add("turn");
    requestAnimationFrame(() => requestAnimationFrame(() => { const fg = stage.querySelector(".fg"); fg.style.strokeDashoffset = fg.dataset.off; }));
    if (fromRoad && matchMedia("(max-width: 980px)").matches) stage.scrollIntoView({ behavior: N.reduce ? "auto" : "smooth", block: "start" });
  }
  stage.addEventListener("click", (e) => {
    const c = e.target.closest("[data-claim]"); if (!c) return;
    c.disabled = true; stage.querySelector("[data-msg]").textContent = "Claim sent. The NitishFx team will contact you to arrange delivery. (Demo)";
  });

  function setGear(n, pick) {
    S.gear = n;
    gearsEl.querySelectorAll(".gear").forEach((b) => b.setAttribute("aria-selected", String(Number(b.dataset.g) === n)));
    renderCards();
    if (pick) { const first = tiers.findIndex((t) => t.gear === n && !unlocked(t)); select(first >= 0 ? first : tiers.findIndex((t) => t.gear === n)); }
  }

  // ---------- rules + finale ----------
  document.getElementById("rules").innerHTML = R.rules.map((r) => `<li>${icon("shield")}<span>${esc(r)}</span></li>`).join("");
  // ---------- live challenge banner ----------
  const L = R.liveChallenge;
  if (!L || !L.show) document.querySelectorAll("[data-live]").forEach((el) => el.remove());
  else {
    document.querySelectorAll("[data-live-line]").forEach((el) => (el.textContent = `${L.name}: ${L.line}`));
    document.querySelectorAll("[data-live-name]").forEach((el) => (el.textContent = L.name));
    document.querySelectorAll("[data-live-tagline]").forEach((el) => (el.textContent = L.line));
    document.querySelectorAll("[data-live-detail]").forEach((el) => (el.textContent = L.detail));
    document.querySelectorAll("[data-live-cta]").forEach((el) => { el.textContent = L.cta + " ↗"; el.href = L.url || "#"; });
    const car = document.getElementById("chCar");
    car.insertAdjacentHTML("afterbegin", N.car());
    const card = car.closest(".ch-card");
    card.addEventListener("shown", () => setTimeout(() => { car.classList.add("go"); car.querySelector(".car-line").classList.add("drawn"); }, 300));
  }

  // ---------- render ----------
  function renderAll() {
    const nx = nextTier(), target = nx ? tiers.indexOf(nx) : tiers.length - 1;
    S.gear = tiers[target].gear;
    renderStatus(); renderGears(); renderRoad(); renderCards(); select(target); setSub();
  }
  document.addEventListener("nfx:enrolled", () => { S.enrolled = true; renderAll(); tween(frac(S.lots), 900); });
  renderAll();
  N.observe();
})();
