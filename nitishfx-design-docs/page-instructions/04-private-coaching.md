# Page 04: Private Coaching

- File: `private-mentorship.html`  | URL: `/private-mentorship`
- Branch: `pr-4-private-coaching`
- CSS: `/assets/css/nfx-theme.css?v=1` (replaces `program-application.css` and `checkout.css`).
- JS (keep order and versions): `mentorship-enquiry.js?v=20261129-program-apps`, `private-compact.js?v=20261110-private1`, `hni-checkout.js?v=20261129-coaching` (this last one is an ES module on live; keep `type="module"` if the live page has it).
- Backend: `functions/api/applications.js` plus the quote lookup used by `hni-checkout.js`.

## Purpose
Qualify people for the $3,700 one-on-one program. They apply, the team quotes privately, and an approved customer loads the quote by code.

## Section by section

### 1. Hero (`.pm-hero`)
- Eyebrow "ONE-ON-ONE". H1 "Private Coaching". Lead (20px): "Learn directly from **GOAT NitishFx**, with personal classes and chart reviews built around your goals." Button "REQUEST YOUR PLAN" (`.glass`) goes to `#enquiry`.
- Right: raised overview card (`.pm-overview`): "Coaching fee" with "$3,700 USD" and "Apply for your plan. Our team will follow up."; two pressed rows "One-on-one classes" and "Chart reviews & doubt-clearing"; a note "Class count and schedule are agreed before enrollment."; tag "OPEN TO EVERYONE · PERSONALISED QUOTE" (pill, 11px, wine).

### 2. Focus (`.pm-focus`)
Two columns. Left: eyebrow "WHAT WE WORK ON", H2 "Clarity. Precision. Discipline.", paragraph "Market structure, liquidity, OLC, confirmation and risk management, adapted to your experience." and "SMC + MMXM + ICT + MSNR + PA + OLC." Right: the "One-on-one with GOAT NitishFx" line as a quiet raised or pressed card. Align the two columns centre.

### 3. Application (`#enquiry`, `.pm-next`)
- H2 "Apply for Private Coaching" with intro "Tell us about your experience and goals. The team will follow up about your personal coaching plan." and the pressed fee well "$3,700 USD" + "No payment is required to apply."
- Form `#mentorshipEnquiry`, `data-form-type="private-coaching-application"`. Same fields and states as Group Classes (see page 03), with one difference: `preferred_payment` options are "USDT (BEP20)" and "Discuss with the team". Never add Razorpay here.
- Success block text: "Application received. The NitishFx team will contact you about your coaching plan and arrange payment."

### 4. Checkout code (`<details class="pm-disclosure" id="checkout">`)
- Summary row (raised, 28px padding): small label "Already have a checkout code?", main "Load your agreed private quote", "+" on the right.
- Open state: H3 "Load your approved quote.", line "Enter the private code provided by the team.", form `#quoteLookup` with input `#quoteCode` (name `code`, label "Private checkout code") and button "LOAD MY QUOTE" (`.glass`, type submit). Status `#quoteStatus`. Default hint: "Payment details appear after your approved quote loads."
- The script fills `#quoteDetails` with the approved quote and payment details (pressed panel, 24px radius, 26px padding). Style generously for long text, wallet addresses (use `word-break:break-all` and a monospace font) and copy buttons.
- Footer line: "Questions? support@nitishfx.com".

## Must test
- Quote lookup with a valid and an invalid code (ask the owner for a test code); the injected quote must render without overflow at 390px.
- Disclosure open/close with keyboard (Enter and Space).
- No Razorpay anywhere on this page.

## Global rules (apply to this page)

- Read `../DESIGN.md` first. Tokens, shadows, type scale and components are defined there; do not invent new ones.
- Styling only. Do not change any word, link target, `id`, `name`, `data-*` attribute, `class` that live JS uses, or script order.
- One primary action per section; the primary button is `.glass` (wine pill), the secondary is `.glass.nfx-secondary`.
- Raised (`--up`) = clickable or a container. Pressed (`--dn`) = holds a value, input or label.
- No green/red profit colours, no borders on cards, no pure white or black surfaces.
- Breakpoints: 1060px (header collapses to Menu), 960px (grids go single column).

## Test checklist (run before the pull request)

1. `npx wrangler pages dev .`, open the clean URL, no console errors.
2. Compare every `href` with https://nitishfx.com (same targets, same new-tab behaviour).
3. Page text equals the live page (only whitespace may differ).
4. No horizontal scroll at 1440px and 390px.
5. Tab through the page: every link, button and field shows the wine focus ring.
6. Turn on "reduce motion" in the OS: nothing animates.
7. Screenshot desktop (1440) and mobile (390) and attach to the PR.
