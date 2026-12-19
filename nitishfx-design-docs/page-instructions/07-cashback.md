# Page 07: Cashback (new page)

- File: `cashback.html`  | URL: `/cashback`
- Branch: `pr-7-cashback` (after PR 6; shares `nfx-programs.css`, `nfx-skin.css`, `nfx-data.js`, `nfx-site.js`)
- CSS (order): `assets/css/nfx-programs.css`, `assets/css/nfx-cashback.css`, `assets/css/nfx-skin.css`.
- JS (order): `assets/js/nfx-data.js`, `assets/js/nfx-site.js`, `assets/js/nfx-cashback.js`. Headings and numbers are rendered from data.
- Nav: this PR adds the "Cashback" link (NEW tag) to every page's header.
- Link to Rewards uses `rewards.html` in the sandbox; switch to `/rewards` if the repo uses clean URLs.

## Purpose
Explain broker cashback: how to qualify, how much a trader could earn, and how to withdraw. All figures are illustrative samples.

## Section by section

### 1. Hero (`#overview`, `.cb-hero`)
H1 from data. Buttons: "Check eligibility" (goes to `#check`), "See how it works" (goes to `#how`), "See rewards" (goes to `rewards.html`). Totals strip (`#totalPaid`) in a pressed `.strip` label.

### 2. Proof (`aria-labelledby="proof-title"`, paper background)
Short social-proof tiles, with a link "See all messages" to `#voices`.

### 3. How it works (`#how`, `.cb-how`)
Four raised steps: "Verify your email", "Trade as usual", "Cashback gets added", "Withdraw when eligible". Withdraw list `#wdList`.

### 4. Leaderboard (`#leaderboard`)
H3 "Top cashback" with three tabs (`role="tab"`, `data-p`): "This week", "This month", "All time" (selected by default; `aria-selected="true"`). Body `#lbBody`, caption `#lbCaption`. Selected tab uses the pressed shadow and wine text. Names and amounts are SAMPLE and must be labelled; never real names.

### 5. Estimator (`#estimator`)
Raised calculator: preset buttons (`#presets`), lot size input (`#lots`, unit `#lotsUnit`, output `#lotsOut`), result tiles `#estUsd`, `#estInr`, note `#estNote`, breakdown rows `#bVol`, `#bCom`, `#bShare`. The range slider uses accent wine. Pressed wells for results, a wine button "Start earning" (goes to `#check`). Disclaimer "estimate only" stays next to the numbers.

### 6. Refer (`#refer`, `.night.grain.refer`)
Burgundy band: H2, text, button "Get my referral link" (goes to `#check`). This must stay dark; ivory button on burgundy.

### 7. Rewards teaser (`#rewards`)
H3 "The Reward Pool gearbox" and button "Explore the gearbox" (goes to `rewards.html`).

### 8. Voices (`#voices`, tinted)
Testimonial carousel: previous and next buttons (`data-dir="-1"` and `data-dir="1"`, with aria-labels "Previous testimonials", "Next testimonials"); cards raised. Every testimonial is a sample and is marked as such.

### 9. Risk note (`#risk`)
Paper-colour section with the risk statement in muted text. Do not hide it or shrink it below 13px.

## Specific warnings
- `#check` must point to the real eligibility/enrolment target before merging; confirm with the owner.
- Cashback amounts are estimates, not promises. Keep wording as in `nfx-data.js`.
- Check the Refer band (dark) after any CSS change to `nfx-skin.css`.
- Total page height is about 8,000px at desktop; check there is no horizontal scroll at 390px.

## Must test
Leaderboard tab switching with the keyboard (arrow keys or Tab and Enter), estimator at min and max, carousel buttons, `#wdList` expands, reduced motion.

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
