# Page 01: Home

- File: `index.html`  | URL: `/`
- Branch: `pr-1-home` (also carries the foundation: `assets/css/nfx-theme.css`, hero images, fonts)
- CSS: `/assets/css/nfx-theme.css?v=1` only. Fonts: Google Fonts link in `<head>` (Cormorant Garamond + Inter).
- JS: none on this page. The live site's `brand.js` and old CSS (`brand.css`, `navigation.css`, `site-minimal.css`) are dropped from this page; the new theme replaces them.
- Nav on this PR: the five live links only (Free Access, Group Classes, Private Coaching, About, Contact). Rewards and Cashback links arrive in PR 6 and PR 7.

## Purpose
Send a visitor to one of three places: free access, a paid program, or support. The new M4 Flip hero image sells the $500 to BMW M4 challenge visually.

## Section by section (top to bottom)

### 1. Header
Floating pill (see DESIGN.md section 6). Brand "NitishFx" with "Fx" in wine. Current page has no `aria-current` here (home is not a nav item). CTA pill on the right hides under 1060px.

### 2. Hero (`.nfx-home-hero`, `aria-labelledby="home-title"`)
- Two columns, text 1.05fr, image .95fr; stacks under 960px (text first, image second).
- Eyebrow: "Trading education by NitishFx".
- H1: "Read the chart." then "Find your edge." (second line in wine italic via `<em>`). Size `clamp(46px, 7.4vw, 104px)`.
- Lead: "Learn to read market structure, plan entries, and define risk before you trade." (max-width 520px).
- Buttons: "Explore Free Access" (`.glass`, goes to `/free-access`) and "View Programs" (`.glass.nfx-secondary`, goes to `#programs`).
- Image: `/assets/images/hero-m4-flip.png`, 1536x1024, alt "Flip a $500 account. Win a BMW M4 Competition." Sits in a portrait frame (14px padding, 44px radius, raised) with the image inset (32px radius, pressed shadow). Keep `width` and `height` attributes so the layout does not jump. It is the LCP image: keep `fetchpriority="high"`, no lazy loading.

### 3. Start with Free Access (`.nfx-free-front`)
- Three columns on desktop: left lead text (H2 "Start with Free Access" + one line), then two raised cards.
- Card 1 "Free VIP" ("Market analysis and trading insights."), link `/free-access#free-vip`.
- Card 2 "Free Mentorship" ("Chart reading, trade planning, and risk management."), link `/free-access#free-mentorship`.
- Each whole card is the link. Hover lifts 3px. Under 960px: one column, lead text first.

### 4. Trading Programs (`#programs`, `.nfx-home-section`)
- Centered heading block (max 720px): H2 "Trading Programs" + "Group classes with the GOAT NFX Team or one-on-one coaching with GOAT NitishFx."
- Two equal raised cards (`.nfx-grid`, gap 32px).
  - Card A: round mark `group-classes-mark.webp` (60px circle, pressed, decorative so `alt=""`), eyebrow "Live group classes", H3 "Learn from the GOAT NFX Team", text "Five live classes covering market structure, OLC, and risk, including doubt-clearing.", price well: label "Batch fee", value "$253.37" with small "USD". Button "Explore Group Classes" goes to `/learn-from-nitishfx-team`.
  - Card B: mark `private-coaching-mark.webp`, eyebrow "One-on-one", H3 "Private Coaching", text "Learn directly from **GOAT NitishFx** through one-on-one classes and personal chart reviews.", price well: "Coaching fee", "$3,700" "USD", note "Apply for your plan. Our team will follow up." Button "Explore Private Coaching" goes to `/private-mentorship`.
- Buttons sit at the bottom of each card (`margin-top:auto`) so both buttons line up even if text length differs.

### 5. Contact (`#contact`)
- One wide raised band (36px radius): H2 "Contact" + "For help choosing a program or getting access, speak with the NitishFx team." on the left; buttons on the right.
- "WhatsApp Support" goes to `https://wa.me/917011087210`. "Email Support" goes to `mailto:support@nitishfx.com` (assumed address; confirm with the owner).
- Header "Contact" link points here (`/#contact`).

### 6. Footer
Brand, short line, social links (Telegram bot `https://t.me/NitishFxEliteXBot`, WhatsApp, Instagram `https://instagram.com/nitishfx_`, X `https://x.com/nitishfx69`), legal and risk line (13px, muted).

## Do not change
Hero image path and alt text, the `#programs` and `#contact` ids, all the links above, the fees ($253.37, $3,700).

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
