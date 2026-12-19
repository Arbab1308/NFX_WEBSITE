# Page 02: Free Access

- File: `free-access.html`  | URL: `/free-access`
- Branch: `pr-2-free-access`
- CSS: `/assets/css/nfx-theme.css?v=1` (the live `free-access.css` is not needed any more).
- JS: none.
- Depends on PR 1 (theme and header/footer).

## Purpose
Explain what free access is and send people to the Telegram bot. Every "Get Free Access" button goes to the same bot.

## Link map (must match live)
| Control | Target |
|---|---|
| Get Free Access (hero, step band, support band) | `https://t.me/NitishFxEliteXBot` |
| How to Join | `#how-to-join` |
| Preview rows (VIP, NFX) | `#free-vip`, `#free-mentorship` |
| Explore VIP Access, Explore Mentorship Access | `https://t.me/NitishFxEliteXBot` |
| WhatsApp Support | `https://wa.me/917011087210` |

Anchors `#free-vip` and `#free-mentorship` are linked from the Home cards, so the ids must stay on the two benefit cards.

## Section by section

### 1. Hero (`.access-hero`)
- Two columns (1.1fr / .9fr), stacks under 960px.
- Left: eyebrow "GOAT NFX · Free Access"; H1 "Your next step." with "A clearer trading process." as the italic wine second line; lead "Explore market analysis and learn to read charts with purpose. Get Free VIP and Free Mentorship access through the GOAT NFX community."; buttons "Get Free Access" (`.glass`) and "How to Join" (`.nfx-secondary`); note "No membership fee. Verification and eligibility apply." (14px, muted).
- Right: raised preview card (`.access-preview`, padding 36px): small label "Included with your access", H2 "One community. Two ways to grow.", then two pressed rows (`--dn`, 22px radius).
  - Row 1: round wine badge "VIP" (52px circle, white 11px text), title "Free VIP", sub "Market analysis & trading insights".
  - Row 2: badge "NFX", "Free Mentorship", "Chart reading & risk management".
  - Footer line in serif italic wine: "Learn the reasoning. Build your own process."

### 2. What you get (`.access-section`, `aria-labelledby="included-title"`)
- Heading block (max 640px): eyebrow "What you get", H2 "More clarity. More structure.", line "Understand the market and develop the skills behind your decisions."
- Two raised cards (`.access-benefits`, 2 columns, gap 32px).
  - `#free-vip`: eyebrow "Market perspective", H3 "Free VIP", paragraph, three bullet rows (each a pressed pill-row): "Market analysis and trading insights", "Chart breakdowns and trade-planning ideas", "A focus on risk and disciplined decisions"; text link "Explore VIP Access" (UPPERCASE 13px, arrow added by CSS `::after`).
  - `#free-mentorship`: eyebrow "Build your foundation", H3 "Free Mentorship", paragraph, rows "Chart reading and market structure", "Trade planning and entry reasoning", "Risk management and trading discipline"; link "Explore Mentorship Access".
- Cards are equal height; the link sits at the bottom.

### 3. How to join (`#how-to-join`)
- Eyebrow "Getting started", H2 "Your access, in three simple steps."
- Three raised step cards in a row (counter badge 1, 2, 3: pressed circle, serif wine numeral):
  1. "Open the access bot": "Tap Get Free Access to start with our official Telegram bot."
  2. "Complete verification": "Follow the bot's instructions and submit the required details for eligibility review."
  3. "Join the community": "Once approved, use the access links provided to join and start learning."
- Under the row, a muted note: "Access is subject to eligibility and approval. The bot or support team will explain any applicable requirements."
- Under 960px: steps stack in one column.

### 4. Support band (`.access-support`)
Wide raised band: H2 "Ready to get started?", "Open the bot for access, or speak with our team if you need help.", buttons "Get Free Access" (primary) and "WhatsApp Support" (secondary).

## Edge cases
- Long Telegram link buttons must not wrap off-screen at 390px: buttons are `inline-flex` and wrap onto their own row.
- Eligibility copy is a compliance statement; never shorten it.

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
