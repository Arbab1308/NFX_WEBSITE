# DESIGN.md: NitishFx "Burgundy Ivory" (soft-relief)

The finished design system of the redesigned NitishFx site (mockup 02, built out as 7 pages). Every value below is taken from `assets/css/nfx-theme.css` and `nfx-skin.css`.

**Golden rule:** this redesign changes styling only. Wording, link targets, button redirects, form field names and script hooks stay as on the live site.

---

## 1. Concept

A calm, expensive-feeling surface: warm ivory-rose paper, with every element either **raised** like a pebble (cards, buttons, nav) or **pressed in** like a well (inputs, price boxes, list rows). Burgundy is the only accent colour. Serif headlines carry the luxury, Inter carries the reading.

- Mood: private bank meets trading desk. Quiet, premium, serious about risk.
- Not: dark crypto neon, green candles, gold-and-black "guru" look.
- One idea to remember: **raised = you can act on it, pressed = it holds information or input.**

## 2. Colour tokens

| Token | Value | Use |
|---|---|---|
| `--bg` | `#eee5e3` | Page and every surface (cards share the page colour; depth comes from shadow) |
| `--hi` | `#ffffff` | Light-side shadow only |
| `--lo` | `#d3c4c0` | Dark-side shadow only |
| `--lo2` | `#c2b0ab` | Down-candle fill in charts |
| `--wine` | `#6b1f2e` | Primary accent: buttons, links, big numbers, italic emphasis |
| `--wine-d` | `#4a1220` | Button hover, dark bands |
| `--wine-l` | `#c97a88` | Focus ring, route line, soft highlights |
| `--rose` | `#a14558` | Secondary accent (small marks) |
| `--ink` | `#2a1517` | Headings and strong text |
| `--mute` | `#6a5155` | Body text, labels |
| `--line` | `rgba(107,31,46,.14)` | Hairlines |

Rewards and Cashback add a dark band (`.night`): `radial-gradient(120% 90% at 20% 0%, #7a2236, #4a1220 55%, #33091a)`, text `#fbeff0`, highlight `#f0bcc5`, button `#fbeff0` on burgundy.

Rules:
- Only one accent hue. No green or red for profit/loss anywhere in the UI.
- Text on `--bg`: `--ink` for headings, `--mute` for body. Contrast of `--mute` on `--bg` is about 5.4:1.
- White text only on `--wine` or `.night`.

## 3. Typography

| Role | Font | Spec |
|---|---|---|
| Headings, big numbers, prices, quotes | Cormorant Garamond (Google Fonts), weight 500 | line-height 1.02, tracking -0.01em |
| Body, UI, labels, buttons | Inter (Google Fonts), 400/500/600/700 | 16px / 1.65 |

Scale (fluid):
- h1 `clamp(46px, 7.4vw, 104px)`
- h2 `clamp(34px, 4.6vw, 60px)`
- h3 `clamp(22px, 2.2vw, 30px)`
- Price figure `clamp(40px, 4.4vw, 58px)` serif, in `--wine`
- Stat number `clamp(48px, 5vw, 68px)` serif, in `--wine`
- Lead paragraph `clamp(17px, 1.5vw, 20px)`

Emphasis: an `<em>` inside a heading goes italic in `--wine`.

Eyebrow / label: Inter 600-700, 11-12px, letter-spacing .18-.22em, UPPERCASE, `--wine` (eyebrow) or `--mute` (data labels).

Fallbacks: `Georgia, serif` and `system-ui, sans-serif`.

## 4. Depth system (the whole look)

```css
--up:   8px 8px 20px var(--lo), -6px -6px 16px var(--hi);   /* raised card, nav */
--up-s: 5px 5px 12px var(--lo), -4px -4px 10px var(--hi);   /* small raised: secondary buttons, chips */
--dn:   inset 5px 5px 11px var(--lo), inset -5px -5px 11px var(--hi); /* pressed well */
```

| Surface | Style |
|---|---|
| Card / panel | `background: var(--bg); box-shadow: var(--up); border-radius: 28px` |
| Input, price box, list row, active nav tab | `box-shadow: var(--dn)` |
| Chip, secondary button | `--up-s` |
| Hover on a card | `translateY(-3px)` |
| Pressed button | `inset 3px 3px 8px rgba(0,0,0,.35)` |

Never use borders on cards; the shadow pair makes the edge. Never use a drop shadow with only one direction.

## 5. Shape, spacing, layout

- Radii: card 28px, large panel 36px, portrait frame 44px (image inside 32px), input 18px, row 18-22px, buttons and nav 999px (pill).
- Container: max-width 1200px, side padding `clamp(18px, 4vw, 40px)`.
- Section padding: `clamp(40px, 6vw, 84px)` top and bottom.
- Grid gaps: 28-32px for cards, 16-18px inside forms, 56px max between hero columns.
- Hero: two columns 1.05fr / .95fr (text left, image or summary card right).
- Breakpoints: 1060px (nav collapses to a menu), 960px (all grids become one column).
- No horizontal scroll at 1440px and 390px (tested).

## 6. Components

**Header.** Sticky floating pill (`--up`), brand "Nitish**Fx**" (serif 24px, "Fx" in wine). Links 13.5px; the current page is a pressed well in wine. Rewards and Cashback carry a small wine "NEW" tag. CTA is a wine pill. Under 1060px: links and CTA hide, a "Menu" `<details>` opens a raised card with the same links.

**Primary button (`.glass`).** Wine pill, white text, Inter 700 12.5px, UPPERCASE, tracking .1em, padding 16/28. Hover: darker wine and lift 2px. Disabled: 50% opacity.

**Secondary button (`.nfx-secondary`).** `--bg` pill with wine text and `--up-s`; hover raises to `--up`.

**Cards.** All content cards: raised `--up`, 28px radius, padding `clamp(26px, 3.4vw, 44px)`.

**Price box.** Pressed well inside a card: label (UPPERCASE 11px), serif figure in wine, small note.

**Form.** Inputs, selects and textareas are pressed wells, no border. Focus: well plus a 3px ring `rgba(201,122,136,.55)`. Checkbox accent is wine. Honeypot field stays off-screen at `left:-9999px`.

**Accordion (FAQ).** Raised row; the "+" is serif wine at right and turns into "–" when open.

**Steps.** Counter badge, a pressed circle with a serif wine numeral, on a raised card.

**Chips and badges.** Pressed pill with wine UPPERCASE text (`elite-badges`, `example-badge`, `about-principles` use raised).

**Live dot.** 10px wine dot with a pulsing ring, `nfx-pulse` 2s.

**Portrait frame.** 14px padding raised frame, 44px radius, image inset 32px with a pressed shadow; optional frosted caption (`rgba(238,229,227,.9)` + 14px blur).

**Chart (About "Sniper" example).** Wine for reward/take-profit and up candles, `--lo2` for down candles, `--ink` for stop loss, `--mute` for entry; dashed 5-5 level lines; route line in `--wine-l` 2.5px; labelled as an illustration.

**Concept picker.** Raised pill buttons; the pressed one is selected (`aria-pressed=true`).

**Rewards and Cashback.** Same tokens via `nfx-skin.css`: raised light tiles, pressed `.strip` labels, burgundy `.night` bands with a glass card (`blur(20px)`, 1px `rgba(251,239,240,.16)` border) and a pink glow.

## 7. Hero art (Home)

`assets/images/hero-m4-flip.png` (1536x1024, also `.svg`): burgundy liquid-glass illustration, "$500" turning into an M4 headline, a rising path ending on a glass plinth with a generic coupe (no badge), bottom bar "Flip a $500 account. Win a BMW M4 Competition." Original artwork; alt text is the bar sentence.

## 8. Motion

- Hover lift 2-3px, 200ms.
- Live-dot pulse, 2s loop.
- Smooth scroll on anchors.
- Reward and Cashback reveal-on-scroll lives in their own JS; About content is never hidden by default (`.about-reveal{opacity:1}`).
- `prefers-reduced-motion: reduce` turns off all animation and transitions.

## 9. Accessibility

- Skip link appears on focus (wine pill).
- Visible focus on everything: 3px `--wine-l` outline, 3px offset.
- Current page marked with `aria-current="page"`.
- Menu and FAQ use native `<details>`; concept buttons use `aria-pressed`.
- Do not rely on shadow alone for state: selected states also change colour (wine).

## 10. Page map (7 pages)

| Page | File | Notes |
|---|---|---|
| Home | `index.html` | Hero with M4 flip art, Free VIP / Free Mentorship cards, 2 paid programs, contact band |
| Free Access | `free-access.html` | Hero, preview list, benefits, 3 steps, support band |
| Group Classes | `learn-from-nitishfx-team.html` | Live-class summary, 5 lessons, application form, FAQ, restore checkout |
| Private Coaching | `private-mentorship.html` | Overview, focus, disclosure with checkout code |
| About | `about.html` | Portrait, credentials, Sniper chart, concepts, story, process, live result |
| Rewards | `rewards.html` | 23 tiers, M4 Flip banner, sample leaderboard (SAMPLE) |
| Cashback | `cashback.html` | Estimator, steps, Refer band |

## 11. Do and don't

Do
- Use `--up` for things you can press, `--dn` for things that hold values.
- Keep one burgundy accent per section; let the serif do the talking.
- Keep copy and links exactly as live.
- Mark sample data as SAMPLE.

Don't
- Don't add borders, gradients on light surfaces or coloured shadows.
- Don't use pure white or pure black for surfaces or text.
- Don't introduce a second accent colour or green/red P&L colouring.
- Don't copy another site's layout, leaderboard names or art.
- Don't hide page content behind animation.

## 12. Known gaps

- Real fonts: the preview used fallbacks; verify Cormorant Garamond and Inter load on the live domain.
- The Group and Private checkout markup is injected by live scripts, so the styles for `#eliteCheckout`, `#quoteDetails` and `.approved-checkout` need a pass once the scripts are in the repo.
- About photos and the Sniper animation need the live `about.js`, `sniper-motion.js` and images.
- Email Support link (`mailto:support@nitishfx.com`) is an assumption.
