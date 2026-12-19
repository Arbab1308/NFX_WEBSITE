# Page 06: Rewards (new page)

- File: `rewards.html`  | URL: `/rewards`
- Branch: `pr-6-rewards` (must come after PR 1)
- CSS (order): `assets/css/nfx-programs.css`, `assets/css/nfx-rewards.css`, `assets/css/nfx-skin.css`. The skin loads last and recolours everything to burgundy.
- JS (order): `assets/js/nfx-data.js`, `assets/js/nfx-site.js`, `assets/js/nfx-rewards.js`. Content (tiers, copy) is rendered from `nfx-data.js`, so empty headings in the HTML are normal.
- Nav: this PR adds the "Rewards" link with the NEW tag to the header on every merged page.
- Use root-absolute paths (`/assets/...`) when moving into the repo if the clean URL `/rewards` is used; the sandbox build uses relative paths.

## Purpose
The reward ladder: a Reward Pool "gearbox" of 23 tiers, plus the live M4 Flip Challenge banner. Sample data stays labelled SAMPLE. No watch prizes; rewards are trips and gadgets plus the M4 challenge banner.

## Section by section

### 1. Hero (`#top`, `.night.fx-hero`)
Burgundy gradient band (see DESIGN.md section 2) with a soft pink glow. Tachometer-style visual (`#tacho`, `#rpm`, `#rpmSub`, `#flap`, `#lights`), headline from data, primary button "Start my engine" (goes to `#enroll`), secondary "See all" (goes to `#gearbox`). Button on the dark band is ivory with burgundy text; ghost buttons use a 1px ivory outline.

### 2. M4 Flip Challenge banner (`#challenge`, `.challenge`, `data-live`)
- H2 "M4 Flip Challenge", live status, "Join the challenge" button.
- Glass card (`.ch-card`): 1px ivory-tinted border, 20px blur, 34px radius. Uses the hero art language: $500 to M4. This is a banner and not the grand prize.

### 3. Gearbox (`#gearbox`, `.gearbox`)
- Light section. Cards (`#cards`) are the 23 tiers, raised tiles (26px radius), current gear shown in `#gearNow`. Road/stage elements (`#road`, `#stage`) show progress.
- Each tier tile: tier number, name, reward, threshold. Prizes are trips (e.g. Thailand, Bali) and gadgets (MacBook, iPhone), with smaller checkpoint rewards in between.
- Data is a sample until the owner provides final numbers: keep a visible "SAMPLE" label.

### 4. How it works (`#how`, tinted background `var(--tint)`)
Three raised step tiles: "Start your engine", "Shift up as you trade", "Collect at every checkpoint". Rules list `#rules` uses raised rows.

### 5. Final CTA (`.night.fx-final`)
Burgundy band with H2 and "Enroll now" button (goes to `#enroll`).

## Specific warnings
- `#enroll` must resolve to a real target before merging (live enrolment link or form). Confirm with the owner.
- Dark bands must not be recoloured by the generic light-tile selector (this broke the Refer band once). Check `.night` elements stay burgundy.
- No real names from other sites' leaderboards. All names are invented samples.
- Check the page at 390px: the tachometer must scale, not scroll sideways (measured scrollWidth 390 at 390px).

## Must test
Gear changes as data updates, keyboard access on cards, reduced motion (no spinning needles), every link and `#` anchor works.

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
