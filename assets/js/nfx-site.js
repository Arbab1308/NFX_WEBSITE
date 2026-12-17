// =========================================================================
// NitishFx shared behaviour: icons, header state, reveals, count-ups,
// enroll modal (email → OTP → done). Front end only; see README for the API.
// =========================================================================
(() => {
  const NFX = (window.NFX = window.NFX || {});
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  NFX.reduce = reduce;

  // ---------- helpers ----------
  NFX.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  NFX.inr = (n, d = 0) => "₹" + Number(n).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });
  NFX.usd = (n, d = 2) => "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  NFX.num = (n) => Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });

  // ---------- icon set (24px, stroke) ----------
  const P = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m9 12 2 2 4-4"/>',
    watch: '<circle cx="12" cy="12" r="5.5"/><path d="M12 9.5V12l1.5 1.2M9 3h6l.8 3.6M9 21h6l.8-3.6M8.2 6.6 9 3M8.2 17.4 9 21"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><path d="M12 9.5v5"/>',
    plane: '<path d="M10.5 13.5 3 11l1.5-1.5 7 .5 4-4.5c1-1 2.6-1.3 3.2-.7.6.6.3 2.2-.7 3.2l-4.5 4 .5 7-1.5 1.5-2.5-7.5Z"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17.5h2"/>',
    users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M3 20c.5-3.4 3-5.5 6-5.5s5.5 2.1 6 5.5M16 5.2a3.5 3.5 0 0 1 0 6.6M18 14.8c1.7.8 2.8 2.6 3 5.2"/>',
    call: '<path d="M5 4h3.5l1.6 4.2-2.2 1.4a11 11 0 0 0 6.5 6.5l1.4-2.2L20 15.5V19a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 6.2 2 2 0 0 1 5 4Z"/>',
    chat: '<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path d="M19 9h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1v2.5L16 19h-4"/>',
    percent: '<circle cx="12" cy="12" r="9"/><path d="m8.5 15.5 7-7"/><circle cx="9" cy="9" r=".9"/><circle cx="15" cy="15" r=".9"/>',
    play: '<rect x="3" y="4.5" width="18" height="15" rx="3"/><path d="m10 9 5 3-5 3Z"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="m7 15 4-4 3 3 5-6"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h3.5"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17M9 14.5l2 2 4-4"/>',
    trend: '<path d="m3 16 6-6 4 4 8-8"/><path d="M15 6h6v6"/>',
    gift: '<rect x="3.5" y="8" width="17" height="5" rx="1"/><path d="M5 13v7.5h14V13M12 8v12.5M12 8c-1.5-3-5-3.5-5.5-1.5S9 8 12 8Zm0 0c1.5-3 5-3.5 5.5-1.5S15 8 12 8Z"/>',
    wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><rect x="3.5" y="8" width="17" height="12" rx="2.5"/><path d="M16 14h.01"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H4.5c0 3 1.5 4.5 3.7 4.8M16 6h3.5c0 3-1.5 4.5-3.7 4.8M12 13v4M8.5 20.5h7M10 17h4l.5 3.5h-5Z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    left: '<path d="m15 6-6 6 6 6"/>',
    right: '<path d="m9 6 6 6-6 6"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    car: '<path d="M2.5 15.5c0-1.6 1-2.6 2.8-2.9l2.6-.4 2.6-3.1c.6-.7 1.4-1.1 2.3-1.1h3.4c.9 0 1.8.4 2.4 1.1l2.3 2.9 1.2.3c.8.2 1.4 1 1.4 1.8v1.4c0 .6-.5 1-1 1h-1.3M7.6 16.5h8.6M2.5 15.5v.5c0 .3.2.5.5.5h1.4"/><circle cx="6" cy="16.5" r="1.9"/><circle cx="17.8" cy="16.5" r="1.9"/><path d="M8.4 12.4h9.3"/>',
    monitor: '<rect x="2.5" y="4" width="9" height="7" rx="1"/><rect x="12.5" y="4" width="9" height="7" rx="1"/><path d="M7 11v3M17 11v3M5 20h14M12 14v6"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="6.5" rx="1.5"/><rect x="16.5" y="14" width="4.5" height="6.5" rx="1.5"/>',
    tablet: '<rect x="4.5" y="3" width="15" height="18" rx="2.5"/><path d="M11 17.5h2"/>',
    laptop: '<rect x="4.5" y="5" width="15" height="10" rx="1.5"/><path d="M2.5 18.5h19l-1.5-3.5H4z"/>',
    palm: '<path d="M12 21c0-5 .5-8 2-11"/><path d="M14 10c-1.5-2.5-4.5-3.5-7.5-2.5 2.5.2 4.5 1 5.5 2.5M14 10c.3-3 2.6-5 6-5-2.4.8-4 2.4-4.6 4.5M14 10c2.8-.6 5.6.6 7 3-2.4-1.2-4.6-1.4-6.6-.8M14 10c-2.2 1.2-3.6 3.5-3.6 6.5"/><path d="M5 21h14"/>',
    zoom: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M11 8v6M8 11h6"/>',
  };
  NFX.icon = (k, cls = "") => `<svg viewBox="0 0 24 24" aria-hidden="true"${cls ? ` class="${cls}"` : ""}>${P[k] || P.spark}</svg>`;
  // <i data-icon="arrow"></i> placeholders in HTML become SVGs
  document.querySelectorAll("[data-icon]").forEach((el) => { el.outerHTML = NFX.icon(el.dataset.icon, el.className); });

  // ---------- header scrolled state ----------
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.setAttribute("data-scrolled", String(scrollY > 8));
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // mobile menu: close on link tap, Escape, outside tap
  const menu = document.querySelector(".menu");
  if (menu) {
    menu.addEventListener("click", (e) => { if (e.target.closest("nav a")) menu.open = false; });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu.open = false; });
    document.addEventListener("click", (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  }

  // ---------- reveal on scroll ----------
  const show = (el) => { el.setAttribute("data-shown", "true"); el.dispatchEvent(new CustomEvent("shown")); };
  NFX.observe = (root = document) => {
    const els = root.querySelectorAll(".rise:not([data-shown]), .line:not([data-shown]), [data-count]:not([data-shown]), [data-reveal]:not([data-shown])");
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(show); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { show(en.target); io.unobserve(en.target); }
    }), { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => io.observe(el));
  };

  // ---------- count-up ----------
  // <span data-count="3186450" data-format="inr" data-from="0.6"></span>
  NFX.countTo = (el, to, fmt, dur = 1600) => {
    const f = fmt === "inr" ? NFX.inr : fmt === "inr2" ? (n) => NFX.inr(n, 2) : fmt === "usd" ? NFX.usd : NFX.num;
    el.setAttribute("aria-label", f(to));
    if (reduce) { el.textContent = f(to); return; }
    const from = Number(el.dataset.from || 0.55) * to, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = f(from + (to - from) * e);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  document.addEventListener("shown", (e) => {
    const el = e.target;
    if (el.dataset && el.dataset.count) NFX.countTo(el, Number(el.dataset.count), el.dataset.format);
  }, true);

  // ---------- enroll modal ----------
  NFX.openEnroll = (opts = {}) => {
    let m = document.getElementById("enrollModal");
    if (!m) {
      document.body.insertAdjacentHTML("beforeend", `
      <div class="modal" id="enrollModal" role="dialog" aria-modal="true" aria-labelledby="enrollTitle" hidden>
        <div class="modal-card">
          <div class="modal-head">
            <div class="glow"></div>
            <span class="tag">${NFX.icon("lock")} Free · no password</span>
            <h2 id="enrollTitle"></h2>
            <p id="enrollSub"></p>
            <button class="modal-close" type="button" aria-label="Close">${NFX.icon("close")}</button>
          </div>
          <div class="modal-body">
            <form class="step" data-step="email" novalidate>
              <label class="field">Email on your ${NFX.esc(NFX_DATA.broker)} account
                <input type="email" name="email" autocomplete="email" required placeholder="you@example.com"></label>
              <p class="form-status" role="status" aria-live="polite"></p>
              <button class="btn block" type="submit">Send code ${NFX.icon("arrow")}</button>
            </form>
            <form class="step" data-step="otp" novalidate hidden>
              <div class="field">Enter the 6-digit code
                <div class="otp">${Array.from({ length: 6 }, (_, i) => `<input inputmode="numeric" maxlength="1" aria-label="Digit ${i + 1}" autocomplete="${i ? "off" : "one-time-code"}">`).join("")}</div></div>
              <p class="form-status" role="status" aria-live="polite"></p>
              <button class="btn block" type="submit">Verify and enroll ${NFX.icon("arrow")}</button>
              <button class="link-arrow" type="button" data-back style="margin-top:14px;background:none;border:0;border-bottom:1px solid;cursor:pointer">Use a different email</button>
            </form>
            <div class="step" data-step="done" hidden>
              <div class="success-mark"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></div>
              <h3 style="font-size:1.4rem;font-weight:500;letter-spacing:-.03em">You're enrolled.</h3>
              <p style="color:var(--muted);margin:8px 0 18px" data-done-text></p>
              <button class="btn block" type="button" data-close>Done</button>
            </div>
            <p class="sample-note">Demo mode: no code is sent. Connect /api/enroll to go live.</p>
          </div>
        </div>
      </div>`);
      m = document.getElementById("enrollModal");
      const close = () => { m.hidden = true; document.body.style.overflow = ""; NFX._lastFocus && NFX._lastFocus.focus(); };
      m.addEventListener("click", (e) => { if (e.target === m || e.target.closest(".modal-close,[data-close]")) close(); });
      m.addEventListener("keydown", (e) => {
        if (e.key === "Escape") close();
        if (e.key === "Tab") { // focus trap
          const f = [...m.querySelectorAll("button,input")].filter((x) => x.offsetParent);
          if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
          else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
        }
      });
      const go = (name) => { m.querySelectorAll(".step").forEach((s) => (s.hidden = s.dataset.step !== name)); const first = m.querySelector(`[data-step="${name}"] input, [data-step="${name}"] button`); first && first.focus(); };
      const emailForm = m.querySelector('[data-step="email"]'), otpForm = m.querySelector('[data-step="otp"]');
      emailForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const inp = emailForm.email, st = emailForm.querySelector(".form-status");
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim());
        inp.setAttribute("aria-invalid", String(!ok));
        st.className = "form-status" + (ok ? "" : " err");
        if (!ok) { st.textContent = "Enter a valid email address."; inp.focus(); return; }
        st.textContent = "Sending code…";
        await new Promise((r) => setTimeout(r, 650));
        st.textContent = "";
        otpForm.querySelector(".form-status").textContent = `Code sent to ${inp.value.trim()}. (Demo: type any 6 digits.)`;
        go("otp");
      });
      const boxes = [...otpForm.querySelectorAll(".otp input")];
      boxes.forEach((b, i) => {
        b.addEventListener("input", () => { b.value = b.value.replace(/\D/g, "").slice(-1); if (b.value && boxes[i + 1]) boxes[i + 1].focus(); });
        b.addEventListener("keydown", (e) => { if (e.key === "Backspace" && !b.value && boxes[i - 1]) boxes[i - 1].focus(); });
        b.addEventListener("paste", (e) => { const d = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6); if (d.length) { e.preventDefault(); d.split("").forEach((c, j) => boxes[j] && (boxes[j].value = c)); (boxes[d.length] || boxes[5]).focus(); } });
      });
      otpForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const code = boxes.map((b) => b.value).join(""), st = otpForm.querySelector(".form-status");
        if (code.length < 6) { st.className = "form-status err"; st.textContent = "Enter all 6 digits."; boxes.find((b) => !b.value).focus(); return; }
        st.className = "form-status"; st.textContent = "Verifying…";
        await new Promise((r) => setTimeout(r, 650));
        go("done");
        document.dispatchEvent(new CustomEvent("nfx:enrolled", { detail: { email: emailForm.email.value.trim() } }));
      });
      otpForm.querySelector("[data-back]").addEventListener("click", () => go("email"));
      NFX._go = go;
    }
    m.querySelector("#enrollTitle").textContent = opts.title || "Enroll in 30 seconds";
    m.querySelector("#enrollSub").textContent = opts.sub || `Use the email on your ${NFX_DATA.broker} account opened under NitishFx.`;
    m.querySelector("[data-done-text]").textContent = opts.done || "Your count starts today. We'll show your progress here.";
    NFX._lastFocus = document.activeElement;
    m.hidden = false; document.body.style.overflow = "hidden";
    NFX._go("email");
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-enroll]");
    if (t) { e.preventDefault(); NFX.openEnroll(t.dataset.enroll ? JSON.parse(t.dataset.enroll) : {}); }
  });
})();
