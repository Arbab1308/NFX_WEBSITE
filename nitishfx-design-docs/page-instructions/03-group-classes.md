# Page 03: Group Classes

- File: `learn-from-nitishfx-team.html`  | URL: `/learn-from-nitishfx-team`
- Branch: `pr-3-group-classes`
- CSS: `/assets/css/nfx-theme.css?v=1` (replaces `elite-live.css` and `program-application.css`).
- JS (keep order and the version strings exactly): `/assets/js/mentorship-enquiry.js?v=20261129-program-apps`, then `/assets/js/elite-live.js?v=20261129-restore-only`. Both must exist in the repo before this PR.
- Backend: `functions/api/applications.js` receives the form.

## Purpose
Sell the 5-class batch ($253.37). The visitor reads the curriculum, fills the application, or restores an existing checkout.

## Section by section

### 1. Hero (`.elite-hero`)
- Eyebrow "LIVE GROUP MENTORSHIP". H1 "Learn from the" and "GOAT NFX Team" (italic wine). Lead (20px, ink): "Live group classes in chart analysis, risk management, and execution." Line: "5 classes total, including doubt-clearing." Badge: pressed pill "5 LIVE CLASSES". Button "APPLY FOR THE BATCH" (`.glass`) goes to `#enroll`.
- Right: raised summary card (`.elite-summary`): live label with pulsing wine dot, "LIVE ONLINE · GOAT NFX", title "Group Classes" (serif), row "Batch fee" with "$253.37 USD", row "Q&A" with "INCLUDED".

### 2. Curriculum (`#curriculum`, `.elite-outline`)
- Left column: eyebrow "WHAT YOU'LL LEARN", H2 "Five classes. A clear process.", line "SMC + MMXM + ICT + MSNR + PA + OLC."
- Right: five raised rows (`.elite-lessons`, gap 16px): serif wine number 01..05 (min-width 42px) and a 20px title:
  01 Market structure & liquidity; 02 The GOAT strategy mix; 03 One Line Concept & confirmation; 04 Risk management & execution; 05 Chart review & doubt-clearing.
- Footer tag "GOAT NFX Team".

### 3. Application (`#enroll`, `.nfx-application`)
- Left (.8fr): H2 "Apply for Group Classes", the intro line, a pressed "fee well" (`.nfx-application-fee`): "$253.37 USD equivalent" and "No payment is required to apply."
- Right (1.2fr): raised card `.enquiry-card` holding `<form id="mentorshipEnquiry" data-form-type="group-classes-application">`.
- Fields in a 2-column grid (18px gap), single column under 960px. Do not rename: `full_name`, `email`, `whatsapp`, `country`, `trading_experience` (select: New / less than 1 year, 1-3 years, 3-5 years, 5+ years), `preferred_payment` (select: Razorpay ₹29,000.86 incl. 18% GST; USDT (BEP20) 253.37 USDT), `preferred_times` (optional), `desired_value` (optional textarea, full width), `website` (honeypot, hidden at `left:-9999px`, never display it), `consent` (checkbox with the consent sentence).
- Inputs: pressed wells, 18px radius, no border; focus adds the soft rose ring.
- Status line `#enquiryStatus` ("Loading secure verification..." until Turnstile is ready), submit button `.glass.enquiry-submit` starts `disabled` (the script enables it). Disabled look: 50% opacity, `not-allowed` cursor.
- `<noscript>` line: "Enable JavaScript to submit, or email support@nitishfx.com."
- Hidden blocks the script toggles: `#enquirySuccess` ("Application received" and the follow-up sentence), `#enquiryReceipt`, `#enquiryVerification`. Keep them in the DOM and style them as pressed panels (`padding:10px`).
- Payments: Razorpay and USDT are handled in JS. Do not add payment buttons in markup.

### 4. Existing enrollments (`#batch-payment`)
- H2 "Existing enrollments". A `<details class="restore-checkout" id="eliteRestorePanel">` raised row; summary "Restore an existing checkout" with a "+" that becomes "-" when open.
- Inside: label "Private checkout code" + input (id `eliteRestore`), button `#eliteRestoreButton` "Restore checkout", status `#eliteStatus`, and the injected checkout area `#eliteCheckout` (pressed panel, 24px radius, 18px top margin).

### 5. FAQ (`#batch-details`)
H2 "Before you join." Three `<details>` rows (raised, 20px/26px padding, "+" on the right):
1. Schedule & what's included
2. Payment & private group access
3. Expired checkout, support & refunds (contains the `support@nitishfx.com` link and the data-handling paragraph)

## Must test on this page
- The injected checkout (`#eliteCheckout`) after a successful Restore: it uses `.approved-checkout` markup from the script; make sure text is readable on the pressed panel and nothing overflows at 390px.
- Form submission with test data; report the API response. If Turnstile blocks locally, say so honestly.
- Status messages (`#enquiryStatus`) must stay visible and not be hidden by the shadow.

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
