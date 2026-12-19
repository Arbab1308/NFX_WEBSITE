# Page 05: About

- File: `about.html`  | URL: `/about`
- Branch: `pr-5-about`
- CSS (order matters): `/assets/css/sniper-motion.css?v=20261029-sniper1`, then `/assets/css/nfx-theme.css?v=1`.
- JS: `/assets/js/about.js?v=20261029-about1`, `/assets/js/sniper-motion.js?v=20261029-sniper1`.
- Images: `assets/images/nitishfx-original.png` (1536x1024, hero portrait). Keep the path exactly as live; this page uses a relative path.
- Link: "EXPLORE PRIVATE COACHING" goes to `private-mentorship.html` (live uses this relative form; do not change it).

## Purpose
Build trust in Nitish as an engineer, an athlete and a trader, then lead to Private Coaching. This is the most animated page, so it needs the most care.

## Section by section

### 1. Hero (`.about-hero`)
- Eyebrow "THE PERSON BEHIND THE PROCESS". H1 "NitishFx." and "GOAT NFX." (italic wine). Three serif lines: "An engineer's precision. An athlete's discipline. A trader's conviction." Paragraph beginning "I'm Nitish, GOAT NFX. With 9+ years in the markets..." Button "EXPLORE MY APPROACH" goes to `#concepts`.
- Portrait frame: raised, 44px radius, image inset 32px. Frosted caption bottom-left (`rgba(238,229,227,.9)`, blur 14px): "NITISHFX", "GOAT NFX", "CHART ANALYST · TRADER · EDUCATOR". Image has `fetchpriority="high"` and alt "NitishFx seated at his desk".

### 2. Credentials (`.about-credentials`)
Three raised cards in a row: "MARKET EXPERIENCE 9+ YEARS", "ENGINEERING MINDSET 3 DEGREES", "THE ATHLETE WITHIN National BASKETBALL PLAYER", each with a one-line description. Numbers are serif, `clamp(48px, 5vw, 68px)`, wine; labels 11px UPPERCASE muted.

### 3. Conviction (`.about-conviction`, `.about-reveal`)
Eyebrow "FROM THE COURT TO THE CHARTS", H2 "Preparation is the edge. Discipline is the standard." and the paragraph. Two columns, heading left, text right.

### 4. Sniper feature (`.sniper-feature`)
- Left: eyebrow "THE GOAT NITISHFX SNIPER APPROACH", H2 "Master the sniper entry.", bold line "Learn to capture trades with less than a 20-pip stop loss.", body, a small disclaimer (14px) about stop distance and pip value, button "EXPLORE PRIVATE COACHING".
- Right: raised visual card (`.sniper-visual`): heading row "THE SETUP, VISUALISED" with a pressed "ILLUSTRATIVE" badge; the SVG chart in a pressed frame (colours in DESIGN.md section 6); three stat wells "EXAMPLE STOP 18 pips", "EXAMPLE TARGET 54 pips", "PLANNED RISK : REWARD 1 : 3"; play bar with state text "Illustrative path toward TP" and the "Replay chart" button (`.replay-trade`); the note "A selected example showing a possible TP outcome, not an actual result, forecast or profit guarantee." This note must always stay visible.
- `sniper-motion.js` drives the animation. Reduced motion: show the final state with no animation.

### 5. Principles (`.about-principles`)
Three raised pills centred: "INDEPENDENT THINKING.", "DISCIPLINED EXECUTION.", "LEARNING IN PUBLIC."

### 6. Story (`.about-story`)
Left: eyebrow "MY EXPERIENCE. MY STANDARD.", H2 "Built through practice. Shared through teaching." Right: three raised cards, each with a serif wine number and an H3: 01 "On the charts.", 02 "In the live room.", 03 "Beyond trading." (Gap 24px, padding 30px.)

### 7. Concepts (`#concepts`, `.about-concepts`)
- Eyebrow "THE GOAT NFX APPROACH", H2 "Many concepts. One connected process."
- OLC feature card (`.olc-feature`): big serif "OLC" (`clamp(64px, 8vw, 110px)`, wine), lead in serif italic "A focused line. A complete reason behind it.", body, and a pressed mini-chart (`.olc-chart`).
- Concept explorer (`.concept-explorer`): left picker with five pill buttons (SMC, MMXM, ICT, MSNR, PRICE ACTION) using `data-concept` and `aria-pressed`; the pressed button is the selected one and is wine text. Right detail area updated by `about.js` through `#conceptEyebrow`, `#conceptTitle`, `#conceptRole`, `#conceptDescription`. Keep those ids. Under 960px the picker becomes a 2-column grid of buttons above the detail.

### 8. Process (`.about-process`)
H2 "The idea comes first." Four raised cards (4 columns, 1 column under 960px): "Read the market.", "Mark the area.", "Let price respond.", "Respect the risk.", each with a small label.

### 9. Live result (`.about-live-result`, `.about-reveal`)
H2 "Precision in the entry." Left: serif italic result statement, attribution (wine bold) and context line. Right: wine block `.rr-mark` (44px radius, white text) with the large "1 : 3"-style figure in serif, wine-light colon. This is the only solid-wine block on the page, so keep it unique.

## Must test
- Concept buttons change the detail text without layout jump.
- Replay chart restarts the animation; reduced motion shows the final frame.
- All `.about-reveal` content is visible with JavaScript off (`opacity:1` default).
- Portrait image loads from the relative path on the clean URL `/about` (check the network panel; a wrong base path is the usual bug).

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
