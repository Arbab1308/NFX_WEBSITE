// =========================================================================
// Cashback page: total counter, proof cards + lightbox, leaderboard tabs,
// withdrawals feed, estimator, rewards tiles, drag carousel.
// =========================================================================
(() => {
  const D = window.NFX_DATA, C = D.cashback, { icon, esc, inr, usd, num } = window.NFX;

  // ---------- static fills ----------
  document.querySelectorAll("[data-icon-slot]").forEach((el) => (el.innerHTML = icon(el.dataset.iconSlot)));
  document.querySelectorAll("[data-broker]").forEach((el) => (el.textContent = D.broker));
  document.querySelectorAll("[data-per-lot]").forEach((el) => (el.textContent = usd(C.perLotUsd)));
  document.querySelectorAll("[data-min-wd]").forEach((el) => (el.textContent = usd(C.minWithdrawUsd, 0)));
  document.querySelectorAll("[data-ref-amt]").forEach((el) => (el.textContent = usd(C.referralUsd, 0)));
  const total = document.getElementById("totalPaid");
  total.dataset.count = C.totalPaidInr;
  total.textContent = inr(C.totalPaidInr * 0.82);
  const initials = (n) => n.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();

  // ---------- proof cards + lightbox ----------
  const msgHtml = (p, i, big) => `
    <${big ? "div" : "button"} class="msg${big ? "" : " rise"}" ${big ? "" : `type="button" data-proof="${i}" style="--d:${i * 0.08}s" aria-label="Open full size: message from a NitishFx trader with a ${esc(inr(p.amount))} cashback certificate"`}>
      <div class="glow"></div>
      <div class="cert"><small>Cashback certificate</small><b>${esc(inr(p.amount))}</b><span>Paid to wallet · ${esc(p.who)}</span></div>
      <p class="bubble">${esc(p.text)}</p>
      <div class="msg-foot"><span>Shared with permission</span>${big ? "" : icon("zoom")}</div>
    </${big ? "div" : "button"}>`;
  document.getElementById("proof").innerHTML = C.proof.map((p, i) => msgHtml(p, i)).join("");
  document.getElementById("proof").addEventListener("click", (e) => {
    const b = e.target.closest("[data-proof]"); if (!b) return;
    let lb = document.getElementById("lightbox");
    if (!lb) {
      document.body.insertAdjacentHTML("beforeend", `<div class="modal lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Cashback message" hidden><div class="modal-card" style="position:relative"><button class="modal-close" type="button" aria-label="Close">${icon("close")}</button><div data-slot></div></div></div>`);
      lb = document.getElementById("lightbox");
      const close = () => { lb.hidden = true; document.body.style.overflow = ""; lb._from && lb._from.focus(); };
      lb.addEventListener("click", (ev) => { if (ev.target === lb || ev.target.closest(".modal-close")) close(); });
      lb.addEventListener("keydown", (ev) => { if (ev.key === "Escape") close(); });
    }
    lb.querySelector("[data-slot]").innerHTML = msgHtml(C.proof[Number(b.dataset.proof)], 0, true);
    lb._from = b; lb.hidden = false; document.body.style.overflow = "hidden";
    lb.querySelector(".modal-close").focus();
  });

  // ---------- leaderboard ----------
  const body = document.getElementById("lbBody"), cap = document.getElementById("lbCaption");
  const labels = { week: "this week", month: "this month", all: "all time" };
  function board(p) {
    document.querySelectorAll(".seg button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.p === p)));
    cap.textContent = `Top cashback, ${labels[p]}`;
    body.innerHTML = C.leaderboard[p].map(([name, amt], i) => `
      <tr style="--i:${i}"><td><span class="rank${i < 3 ? " r" + (i + 1) : ""}">${i + 1}</span>${esc(name)}</td>
      <td class="num">${esc(inr(amt))}</td><td class="num usd">${esc(usd(amt / D.usdInr))}</td></tr>`).join("");
  }
  const seg = document.querySelector(".seg");
  seg.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) board(b.dataset.p); });
  seg.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const bs = [...seg.querySelectorAll("button")], i = bs.findIndex((b) => b.getAttribute("aria-selected") === "true");
    const n = bs[(i + (e.key === "ArrowRight" ? 1 : bs.length - 1)) % bs.length]; n.focus(); board(n.dataset.p);
  });
  board("all");

  document.getElementById("wdList").innerHTML = C.withdrawals.map(([n, a, t]) => `
    <li><span class="av">${esc(initials(n))}</span><span class="who"><b>${esc(n)}</b><span>Withdrawal · ${esc(t)}</span></span><span class="amt">${esc(inr(a))}</span></li>`).join("");

  // ---------- estimator ----------
  const range = document.getElementById("lots"), out = document.getElementById("lotsOut"), unit = document.getElementById("lotsUnit");
  const presets = document.getElementById("presets");
  presets.innerHTML = C.presets.map((p, i) => `<button type="button" data-v="${p}" aria-pressed="false">${p}${i === C.presets.length - 1 ? "+" : ""}</button>`).join("");
  const estInr = document.getElementById("estInr");
  let last = 0;
  function estimate(v, animate) {
    v = Math.max(1, Math.min(1000, Math.round(v)));
    range.value = v;
    range.style.setProperty("--fill", ((v - 1) / 999) * 100 + "%");
    out.textContent = num(v); unit.textContent = v === 1 ? "lot" : "lots";
    presets.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.v) === v)));
    const commission = v * C.perLotUsd, cash = commission * (C.sharePct / 100), cashInr = cash * D.usdInr;
    document.getElementById("estUsd").textContent = "≈ " + usd(cash);
    document.getElementById("bVol").textContent = `${num(v)} ${v === 1 ? "lot" : "lots"}`;
    document.getElementById("bCom").textContent = usd(commission);
    document.getElementById("bShare").textContent = C.sharePct + "%";
    if (animate && !window.NFX.reduce) {
      const from = last, t0 = performance.now();
      const step = (t) => { const p = Math.min(1, (t - t0) / 500), e = 1 - Math.pow(1 - p, 3); estInr.textContent = inr(from + (cashInr - from) * e); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
      estInr.classList.remove("bump"); void estInr.offsetWidth; estInr.classList.add("bump");
    } else estInr.textContent = inr(cashInr);
    estInr.setAttribute("aria-label", inr(cashInr));
    last = cashInr;
  }
  range.addEventListener("input", () => estimate(Number(range.value)));
  presets.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) estimate(Number(b.dataset.v), true); });
  estimate(10);

  // ---------- rewards tiles (top 6 tiers) ----------
  const top = [...D.rewards.tiers].sort((a, b) => b.lots - a.lots).slice(0, 6);
  document.getElementById("tiles").innerHTML = top.map((t, i) => `
    <a class="tile rise" href="rewards.html" style="--d:${i * 0.06}s"><span class="icon-tile">${icon(t.icon)}</span><div><b>${esc(t.title)}</b><span>${esc(num(t.lots))} LOTS</span></div></a>`).join("");

  // ---------- voices carousel (drag + buttons + keys) ----------
  const track = document.getElementById("track");
  track.innerHTML = C.voices.map(([q, who]) => `
    <article class="card voice"><span class="stars" aria-label="5 out of 5">★★★★★</span><q>${esc(q)}</q><footer><span class="av">${esc(initials(who))}</span>${esc(who)}</footer></article>`).join("");
  const page = (dir) => track.scrollBy({ left: dir * (track.querySelector(".voice").offsetWidth + 16), behavior: window.NFX.reduce ? "auto" : "smooth" });
  document.querySelectorAll(".car-btns button").forEach((b) => b.addEventListener("click", () => page(Number(b.dataset.dir))));
  track.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") page(1); if (e.key === "ArrowLeft") page(-1); });
  let down = false, sx = 0, sl = 0, moved = false;
  track.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = track.scrollLeft; track.classList.add("dragging"); track.setPointerCapture(e.pointerId); });
  track.addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; track.scrollLeft = sl - dx; });
  const up = () => { down = false; track.classList.remove("dragging"); };
  track.addEventListener("pointerup", up); track.addEventListener("pointercancel", up);
  track.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);

  window.NFX.observe();
})();
