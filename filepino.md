# FilePino Design System

A single guide for everything FilePino builds: the public website, landing pages, client portals, and internal tools such as the client directory. Public and internal products share one foundation (tokens, type, voice) and differ only in density and tone.

> **Version 2.1.** Built on the v2.0 logo-sampled palette (no navy or royal blue), refined for modern CRM clarity: **Poppins** typography across the Client Directory, hairline alpha borders with subtle resting elevation, soft tonal non-status tags, and an atmospheric Dome-Blue sign-in screen. See §3.1 for the color shift and §16 for the current Client Directory implementation.

---

## 1. Brand foundation

### 1.1 Who we are

> We are FilePino. We are your premier gateway to business success in the Philippines. We have served and continuously been serving thousands of foreign nationals, foreign business entities, and expats alike who share one goal — transform foreign visions into thriving local ventures.

**Tagline:** Your Business. Our Corporate Infrastructure.

### 1.2 The name

**FILE + PINO = Filing + Pinoy.** The work (filing, registration, compliance) done by people who know the country (Pinoy). Every design decision should carry both halves: the precision of paperwork done right, and the warmth of a local who has your back.

### 1.3 The mark

| Ingredient | Meaning | Where it shows up in the system |
|---|---|---|
| Red, blue, yellow of the Philippine flag | National identity, local authority | The three brand colors (§3) |
| The salakot (traditional woven headgear) | Shelter, protection, Filipino craft | The faceted dome and the facet motif (§5) |
| Shards inside the dome | Many separate filings assembled into one whole | Facet geometry as the signature device |
| Black "FILE", charcoal "PINO" | The serious, structural half of the brand | Neutral ink and dark surfaces (§3.2) |
| Curly braces under FILE and PINO | Two parts that define one meaning | The brace device for explanations (§5.3) |

### 1.4 Audience

| Audience | What they need from us | Design implication |
|---|---|---|
| Foreign investors and business entities | Confidence that their company will be set up correctly and legally | Clear process, proof, no vague promises |
| Expats and foreign nationals | A guide through an unfamiliar bureaucracy | Plain English, acronyms explained, step-by-step journeys |
| Existing clients | Status of their filings, what's next, what we need from them | One status, one next action |
| FilePino staff | Fast, accurate work on confidential client data | Dense, calm, keyboard-friendly internal tools |

Most visitors read in their second or third language and are making an expensive decision in a country they don't know yet. Clarity beats cleverness.

### 1.5 Personality

| We are | We are not |
|---|---|
| Assured, like an advisor who has done this a thousand times | Corporate, cold, legalistic |
| Welcoming, like a local host | Touristy, kitschy, "tropical paradise" |
| Precise and organized | Cluttered, salesy, urgent |
| Proudly Filipino | Generic "Asia-Pacific consultancy" |

---

## 2. Design principles

1. **Shelter first.** Every screen should reduce anxiety: say what happens next, what it costs, how long it takes, and who is responsible.
2. **Assemble the pieces.** Like the faceted dome, complex processes are shown as named pieces that fit into one whole.
3. **The logo sets the colors, not the other way around.** Every color in the system either comes from the logo files or is a lighter or darker step of one. No outside blues, no navies.
4. **Color sits on neutral ground.** The wordmark is black and charcoal; the color lives only in the dome. Interfaces follow the same split: neutral structure, color for meaning and action.
5. **Explain the local.** Philippine terms (SEC, BIR, DTI, LGU, 9(g) visa, barangay clearance) are always defined on first use.
6. **One system, two densities.** Website and internal tools share every token. The website breathes; internal tools pack information tightly.

---

## 3. Color

### 3.1 What changed and why

The v1 system added two blues that are not in the logo: **Flag Navy `#14275E`** (sidebar, footer) and **Deep Blue `#0D5A9E`** (buttons, links). Both sit at a purple-leaning hue (about 215–225°), while the logo's blue is a bright cyan-leaning cerulean (about 198°). Side by side, the two blues fight: the dome looks washed out on the navy sidebar, and the interface reads as a generic corporate-blue product rather than FilePino.

v2 fixes this with two rules:

- **Every blue is the logo's blue (hue 198°),** only darker or lighter. Links, buttons, chips, and charts all belong to one family.
- **Dark surfaces are the wordmark's charcoal, not navy.** The dome's red, blue, and yellow all stand out on neutral charcoal, the way they do next to the black wordmark.

### 3.2 Brand palette (sampled from the logo files)

| Token | Name | Hex | Role |
|---|---|---|---|
| `--fp-red` | Dome Red | `#D6292D` | Website primary CTA, brand accent, facets |
| `--fp-sky` | Dome Blue | `#188EC2` | The logo blue. Facets, illustrations, charts, progress bars, large display type. **Not for body text or small labels** (3.7:1) |
| `--fp-yellow` | Dome Yellow | `#FBD431` | Facets, highlights, active-state markers on dark surfaces. **Never text on white** |
| `--fp-black` | Wordmark Black | `#1F1E1E` | Primary text |
| `--fp-charcoal` | Wordmark Charcoal | `#3D3C3C` | Headings on light surfaces, secondary brand neutral |

The logo's gradients run from about `#D32329` to `#E24235` (red) and `#F9C71F` to `#FEDA3E` (yellow). Use the flat token values above in UI; keep gradients only inside the logo itself.

### 3.3 Working blues (all hue ≈198°, derived from Dome Blue)

| Token | Hex | Contrast on white | Use |
|---|---|---|---|
| `--fp-blue-50` | `#E6F3F9` | — | Selected rows, info chips, info alerts |
| `--fp-blue-100` | `#CCE7F3` | — | Hover on selected rows, subtle fills |
| `--fp-sky` | `#188EC2` | 3.7:1 | Graphics only (see above) |
| `--fp-blue` | `#0E6A96` | 6.0:1 | **The one interactive blue:** links, app primary buttons, active tabs, focus rings, counts |
| `--fp-blue-dark` | `#0A4A69` | 9.6:1 | Hover/pressed state of `--fp-blue`, text on blue tints |

There is no other blue. If a design needs "a different blue", it's usually asking for emphasis that should come from weight, size, or a neutral instead.

### 3.4 Neutrals

A true neutral ramp (no blue tint) that matches the black and charcoal wordmark.

| Token | Hex | Use |
|---|---|---|
| `--fp-ink` | `#1F1E1E` | Primary text |
| `--fp-ink-muted` | `#5E5D5C` | Secondary text, captions, help text (6.6:1) |
| `--fp-ink-subtle` | `#8C8B89` | Placeholders, disabled, decorative meta only (3.4:1) |
| `--fp-line` | `rgba(31, 30, 30, 0.09)` | Hairline borders, card & table containers |
| `--fp-line-soft` | `rgba(31, 30, 30, 0.055)` | Row dividers, dividers inside panels |
| `--fp-surface-alt` | `#F7F7F6` | App canvas, alternate website sections |
| `--fp-surface` | `#FFFFFF` | Default page, panels, cards |
| `--fp-dark` | `#242323` | Dark surfaces: app sidebar, website footer, dark bands |
| `--fp-dark-raised` | `#2E2D2D` | Hover/active items on dark surfaces |
| `--fp-on-dark-muted` | `#A8A7A5` | Secondary text on `--fp-dark` (6.5:1) |

### 3.5 Tints

| Token | Hex |
|---|---|
| `--fp-red-50` | `#FBEAEA` |
| `--fp-yellow-50` | `#FDF6D8` |
| `--fp-green-50` | `#E8F5EC` |
| `--fp-blue-50` | `#E6F3F9` |

### 3.6 Semantic colors

| Meaning | Text / icon | Background | Notes |
|---|---|---|---|
| Info | `--fp-blue` | `--fp-blue-50` | |
| Success | `#1E7B48` | `--fp-green-50` | Green is semantic only, never a brand color |
| Warning | `#8A6100` | `--fp-yellow-50` | Dark amber text, never yellow text |
| Error / danger | `#B8262A` | `--fp-red-50` | A step darker than Dome Red so errors read differently from brand red. Always with an icon and a message |

### 3.7 Contrast reference (WCAG 2.2)

| Combination | Ratio | Allowed for |
|---|---|---|
| Ink on white | 16.6:1 | All text |
| Ink muted on white | 6.6:1 | All text |
| Blue `#0E6A96` on white | 6.0:1 | All text, links |
| White on Blue `#0E6A96` | 6.0:1 | Buttons |
| White on Dome Red | 5.0:1 | Buttons |
| Dome Blue `#188EC2` on white | 3.7:1 | Large text (24px+, or 19px+ bold) and graphics only |
| Ink on Dome Yellow | 11.5:1 | Badges, buttons on dark |
| White on Dome Yellow | 1.5:1 | **Never** |
| White on Dark `#242323` | 15.7:1 | All text |
| Dome Blue on Dark | 4.3:1 | Icons and large text only |
| Dome Yellow on Dark | 11.3:1 | Markers, badges, text |

### 3.8 Proportions

Roughly **80% neutrals, 10% blue (one interactive blue + Dome Blue in data), 10% red and yellow combined.** The full tricolor appears only in the logo and in at most one facet composition per page.

---

## 4. Typography

### 4.1 Typefaces

| Role | Typeface | Why |
|---|---|---|
| Display (H1, H2, hero, page titles) | **Poppins** (500, 600, 700) — or **Josefin Sans** (300, 400, 600) on marketing pages | Clean, high-legibility geometric sans; tight negative tracking (`-0.02em`) gives headings and KPI figures crisp authority |
| Text and UI (body, H3 and below, forms, tables, the tagline) | **Poppins** (400, 500, 600, 700) | Clear proportions at small CRM table/label sizes (12–14px), strong legibility for non-native English readers |
| Code / IDs (internal only) | **Source Code Pro** (400, 500) | SEC numbers, TINs, reference IDs |

```css
--fp-font-display: "Poppins", "Segoe UI", Roboto, sans-serif;
--fp-font-text: "Poppins", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
--fp-font-mono: "Source Code Pro", ui-monospace, Menlo, Consolas, monospace;
```

### 4.2 Rules

- **Sentence case** for headings, buttons, labels, navigation, and table headers.
- **Wide-tracked capitals belong to the wordmark.** Don't copy that treatment onto labels, eyebrows, or tags.
- Josefin Sans is display-only, never for paragraphs, labels, or table data.
- Body line length 55–75 characters (`max-width: 68ch`).
- Don't recolor a single word in a headline. The tagline's two-color treatment ("Your Business." in black, "Our Corporate Infrastructure." in red) belongs to the logo lockup only.
- Tabular figures in tables, prices, counts, and dates.

### 4.3 Scale (website, 18px base)

| Token | Size / line-height | Font | Weight |
|---|---|---|---|
| `display` | clamp(2.75rem, 6vw, 4.5rem) / 1.05 | Display | 300 |
| `h1` | clamp(2.25rem, 4vw, 3.25rem) / 1.1 | Display | 400 |
| `h2` | clamp(1.75rem, 3vw, 2.25rem) / 1.2 | Display | 400 |
| `h3` | 1.375rem / 1.3 | Text | 600 |
| `h4` | 1.125rem / 1.4 | Text | 700 |
| `body-lg` | 1.25rem / 1.6 | Text | 400 |
| `body` | 1.125rem / 1.6 | Text | 400 |
| `small` | 0.9375rem / 1.5 | Text | 400 |

### 4.4 Scale (internal, 14px base)

| Token | Size / line-height | Weight |
|---|---|---|
| `app-title` | 1.75rem / 1.2 (Display 400) | Page title |
| `app-stat` | 2rem / 1.1 (Text 700, tabular) | Stat figures |
| `app-h2` | 1.125rem / 1.35 | 600 |
| `app-body` | 0.875rem / 1.45 | 400 |
| `app-label` | 0.8125rem / 1.35 | 600 |
| `app-meta` | 0.75rem / 1.35 | 400 |

---

## 5. Signature devices

Spend the visual boldness here; keep everything else quiet.

### 5.1 Facets

The dome is built from irregular shards separated by white gaps.

- **Website hero:** one large faceted dome or facet field, cropped off the viewport edge, in Dome Red, Dome Blue, and Dome Yellow with white gaps. One per page.
- **Section transitions:** a shallow faceted ridge (2–3 triangles) at the top edge of a dark band.
- **Feature panel:** one corner clipped at a facet angle, reserved for the most important panel on a page.
- **Progress:** in multi-step journeys, each completed step fills one facet of a small dome.

Facets are flat color with consistent 2–4px gaps. No added gradients, shadows, or 3D. Angles are irregular, never a tidy repeating pattern.

```css
.fp-facet-corner { clip-path: polygon(0 0, calc(100% - 48px) 0, 100% 48px, 100% 100%, 0 100%); }
```

### 5.2 The salakot character

A friendly guide for empty states, 404s, onboarding, and "how it works". Not for legal, pricing, money or deadline errors, or stressful moments. Keep the original calm, smiling expression.

### 5.3 The brace

Reuse the logo's curly-brace explanation for glossary terms and "what this means" callouts. Thin 1.5px stroke in `--fp-blue` or `--fp-charcoal`. One or two per page at most.

---

## 6. Logo usage

### 6.1 Versions

| Version | Use |
|---|---|
| Stacked with tagline | About page, documents, presentations |
| Horizontal with tagline | Website footer, email signatures |
| Horizontal without tagline | Website header, app sidebar (expanded) |
| Dome only | Favicon, app icon, collapsed sidebar, loading indicator |
| White-wordmark version | Any dark surface (`--fp-dark`) |

### 6.2 Rules

- **Clear space:** at least the height of the "F" on all sides.
- **Minimum size:** dome 24px tall; horizontal lockup 120px wide. Drop the tagline below 240px wide.
- **Backgrounds:** full-color logo on white or light neutrals. On `--fp-dark`, use the white-wordmark version. Don't place the logo on any blue background, including Dome Blue.
- **Don't:** recolor facets, add shadows, outline the wordmark, rearrange FILE and PINO, set the wordmark in a live font, or place it on busy photos.

---

## 7. Layout

### 7.1 Grid

| Token | Value |
|---|---|
| Columns | 12 desktop, 8 tablet, 4 mobile |
| Gutter | 24px desktop, 16px mobile |
| `--fp-container` | 1200px |
| `--fp-container-wide` | 1440px |
| `--fp-measure` | 68ch |

Content is left-aligned. Center only a hero headline (optional) and short closing CTAs.

### 7.2 Breakpoints

`sm` 480px, `md` 768px, `lg` 1024px, `xl` 1280px. Mobile first.

### 7.3 Spacing (4px base)

| Token | px |
|---|---|
| `--fp-space-1` … `--fp-space-10` | 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 |

Website sections: 96–128px vertical padding desktop, 64px mobile. Internal panels: 16–24px.

### 7.4 Shape and depth

| Token | Value | Use |
|---|---|---|
| `--fp-radius-sm` | 6px | Small tags, badges (`rounded-md`) |
| `--fp-radius-md` | 8px | Buttons, inputs, list items (`rounded-lg`) |
| `--fp-radius-lg` | 12px | Cards, KPIs, data tables, dialogs (`rounded-xl`) |
| `--fp-radius-2xl` | 24px | Auth / feature cards (`rounded-3xl`) |
| `--fp-radius-pill` | 999px | Status chips only |
| `--fp-shadow-1` | `0 1px 2px rgba(31,30,30,.04), 0 1px 1px rgba(31,30,30,.02)` | Resting panels and tactile controls |
| `--fp-shadow-2` | `0 8px 24px rgba(31,30,30,.10)` | Menus, dialogs, popovers |

Prefer hairline alpha borders and subtle resting elevation over heavy solid outlines. Shadows are neutral, never blue-tinted.

**No accent stripes.** Don't mark active, selected, or emphasized elements with a thick colored bar on one edge (left-border highlights on nav items, rows, cards, alerts, or quotes; top stripes on cards). It's a templated pattern that reads as generic. Show state with a background change, font weight, a full 1px border in the state color, or an icon instead.

---

## 8. Website patterns

### 8.1 Header

White background, 1px `--fp-line` bottom border once scrolled, sticky. Horizontal logo without tagline on the left. One Dome Red primary button ("Book a consultation"); "Client login" as a text link. Services grouped by visitor goal ("Start a company", "Live and work here", "Stay compliant").

### 8.2 Home hero

```
┌────────────────────────────────────────────────────────────────┐
│                                              ╱╲  ╱▔▔╲          │
│  Your company in the Philippines,          ╱▓▓╲╱░░░░╲         │
│  set up right.                            ╱▒▒▒▒╲▓▓▓▓▓▓╲  large  │
│                                          ╱░░░░░░╲▒▒▒▒▒▒╲ facet  │
│  We handle registration, visas and       ▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔ dome, │
│  compliance for foreign investors,                      cropped │
│  so you can focus on the business.                              │
│                                                                 │
│  [Book a consultation]   See how it works                       │
└────────────────────────────────────────────────────────────────┘
```

White or `--fp-surface-alt` background. The faceted dome is the page's single tricolor moment. Trust figures must be real and verifiable.

### 8.3 Service page skeleton

1. What it is (one sentence, local terms braced)
2. Who it's for
3. What you get
4. How it works (numbered steps with typical durations)
5. What we need from you
6. Pricing or quote request
7. FAQ
8. Closing CTA

No grids of identical icon cards; use grouped lists with clear titles.

### 8.4 Footer

`--fp-dark` background, white text, white-wordmark lockup with tagline, faceted ridge on the top edge in the three dome colors.

### 8.5 Imagery and icons

Real Philippine business contexts (Makati, BGC, government offices, the team). No beaches or tourist imagery on service pages. Natural color, no blue overlays; if a photo needs a scrim, use a neutral dark gradient. Icons: 1.5px stroke, 24px grid, one set (e.g. Lucide) across website and tools.

---

## 9. Components

### 9.1 Buttons

| Variant | Fill | Text | Use |
|---|---|---|---|
| Primary (website) | Dome Red `#D6292D` | White | One main action per view |
| Primary (app) | Blue `#0E6A96` | White | Main action in tools and portal |
| Secondary | White, 1px `--fp-line` border | Ink | Alternative actions ("Export CSV") |
| Tertiary | None | Blue | Low-emphasis actions |
| Danger | `#B8262A` | White | Destructive, always confirmed |
| On dark | Dome Yellow | Ink | Primary action on `--fp-dark` |

Heights: 48px website, 36px app, 32px compact. Hover: darken one step (`--fp-blue-dark`, `#B8262A` for red). Labels say what happens ("Add client", "Export CSV"); no "Submit", no trailing arrows.

Secondary buttons are neutral, not blue-outlined. That keeps the screen to one blue element per action group.

### 9.2 Links

`--fp-blue`, underlined in running text. In tables and navigation, no underline until hover.

### 9.3 Form fields

Hairline `rgba(31, 30, 30, 0.14)` border (`--input`), `rounded-lg` (8px), `h-9` (36px app) / `h-12` (48px website), subtle resting shadow. Label above, always visible (or `sr-only` with leading icon on compact auth cards). Help text in Ink Muted; error text in `#B8262A` with an icon. Focus: `border-ring` + `ring-2 ring-ring/25` (Dome Yellow on dark). Mark optional fields "(optional)".

### 9.4 Status chips

Pill, tint background, dark text, sentence case.

| Status | Background | Text |
|---|---|---|
| In progress / info | `--fp-blue-50` | `--fp-blue-dark` |
| Needs action / not set | `--fp-yellow-50` | `#8A6100` |
| Active / completed | `--fp-green-50` | `#1E7B48` |
| Blocked / error | `--fp-red-50` | `#B8262A` |
| Inactive / archived | `--fp-surface-alt` | `--fp-ink-muted` |

### 9.5 Tags (non-status labels)

For categories such as source or intercompany entity: soft tonal neutral fill (`rgba(31, 30, 30, 0.045)` in light mode, `rgba(255, 255, 255, 0.08)` in dark mode), no heavy border, `rounded-md` (6px), `text-foreground/75`, `font-medium`, sentence case or the entity's own name. Tonal tags stay calm inside dense tables and never compete with status chips. Don't make them blue.

### 9.6 Alerts

Tint background, radius-md, semantic-colored icon, title, one-line message, optional action. No colored side border. One banner per page at most.

---

## 10. Internal systems

Same tokens as the website. What changes:

| Aspect | Website | Internal |
|---|---|---|
| Base size | 18px | 14px |
| Primary button | Dome Red | Blue `#0E6A96` |
| Dark surface | Footer | Sidebar |
| Facet motif | One composition per page | Logo dome and progress domes only |
| Salakot character | Sparingly | Empty states only |

### 10.1 App shell

```
┌──────────────┬────────────────────────────────────────────────┐
│ ▲ FILEPINO   │ Clients                                    (N) │
│ Client dir.  │ The accounting master list…                    │
│              │                       [Export CSV] [+ Add client]│
│ Directory    │ ┌────────┐┌────────┐┌────────┐┌────────┐       │
│▌Clients 1,470│ │Active  ││Inactive││New     ││Not set │       │
│ Probity    ② │ │382     ││340     ││157     ││748     │       │
│ Needs co.  ⑤ │ └────────┘└────────┘└────────┘└────────┘       │
│ Inquiries    │ ┌─────────────────────────────────────────┐    │
│              │ │ table                                    │    │
│ Admin        │ └─────────────────────────────────────────┘    │
│ Import       │                                                │
└──────────────┴────────────────────────────────────────────────┘
 --fp-dark sidebar        --fp-surface-alt canvas, white panels
```

**Sidebar**
- Background `--fp-dark` `#242323`. White-wordmark logo; the dome keeps full color.
- Section labels ("Directory", "Admin"): `app-meta`, `--fp-on-dark-muted`, sentence case.
- Items: white text at 90% opacity, icons `--fp-on-dark-muted`.
- Active item: `--fp-dark-raised` background, full-white text at 600 weight, icon in white. No colored bar or stripe, no blue fill.
- Counts: `--fp-on-dark-muted`, tabular. Attention counts (items needing action): Dome Yellow pill with ink text.

**Canvas and header**
- Canvas `--fp-surface-alt`; panels white (`rounded-xl`) with 1px hairline `--fp-line` border and `--fp-shadow-1`.
- Page title in `Poppins` (`font-semibold`, `tracking-[-0.02em]`); description in Ink Muted.
- Freshness note ("Last updated … 13 days ago by …") as plain `app-meta` text with an icon, no pill background.
- Actions right-aligned: neutral secondary (white with hairline border and subtle shadow), then one `--fp-blue` primary.

### 10.2 Stat cards

- White panel (`rounded-xl`), 1px hairline border, `--fp-shadow-1`, 20px padding (`p-5`).
- Label in `app-label` Ink Muted (`font-medium`) with an 8px status dot in the matching chip text color.
- Figure in `app-stat` (`font-semibold`, `tracking-[-0.025em]`, tabular), Ink. Don't color the figure.
- Supporting line in `app-meta` Ink Muted. Color it only when it signals action (e.g. `#8A6100` for "Status blank; backfill").
- A card that filters the table on click lifts gently on hover and shows its active state with a `--fp-blue-50` background, `border-primary/60`, and `ring-1 ring-primary/20`, not a top stripe.

### 10.3 Client lifecycle and engagement statuses

| Status | Chip |
|---|---|
| Active | Green |
| New | Blue |
| Inquiry | Blue |
| Prospective | Yellow |
| Not set | Yellow (needs action) |
| Inactive | Neutral |
| Past | Neutral |

Red is never a client category. It's reserved for problems such as failed syncs, missing required data, or a probity flag. The warning triangle beside a name uses `#8A6100`, not red, unless it marks a real blocker.

### 10.4 Data tables

- Row height 48px+ default (`py-3.5` two-line rows), 36px compact.
- Header: `#FAFAFA` (`--head`) background, `border-y` hairline `--fp-line`, `font-medium` `12px`, Ink Muted, sentence case.
- Primary column (registered name): Ink, 600 weight. Secondary line in `app-meta` Ink Muted.
- Left-align text, right-align numbers, tabular figures.
- Hover `--lift` (`#F3F3F1`); selected `--fp-blue-50` fill. No edge stripe.
- Row dividers 1px `--fp-line-soft`; no zebra striping.
- Table title count ("Clients" + muted pill `1,470`): Ink Muted on `--muted`, formatted with locale separators.
- Empty cells: an en dash in `--fp-ink-subtle`.
- Dates `13 Nov 2026`; relative time allowed with the exact date on hover.
- Staleness ("15 mo ago", "Never"): Ink by default; `#8A6100` only past a defined threshold, so the color means something.

### 10.5 Progress bars (e.g. Gmail stage)

Segmented bar, 4 segments, 4px tall, 2px gaps (a nod to the facet gaps). Completed segments in Dome Blue `#188EC2`, remaining in `--fp-line`. The text label beside it carries the meaning ("Paid", "No Gmail") so color isn't the only signal.

### 10.6 Charts

Categorical order: Dome Blue `#188EC2`, Dome Red `#D6292D`, Dome Yellow `#F9C71F` (with dark labels), Charcoal `#3D3C3C`, then neutral greys. Single-series charts use Dome Blue only. Gridlines `--fp-line-soft`.

### 10.7 Confidential data

- Mask sensitive identifiers by default (`•••• 4417`), reveal on click, log the reveal.
- No personal data in URLs, page titles, or tab names.
- Exports show what will be included before downloading.

### 10.8 Non-web tools

Python or desktop tools load colors from `tokens.json` (§13.2) rather than hard-coding them. If the brand fonts can't be bundled, use the system font but keep the color and chip rules.

### 10.9 Client portal

Website typography at a 16px base, app buttons (blue primary). Each engagement shows the faceted progress dome, one current status, and one "what we need from you" action at the top.

### 10.10 Auth / Sign-in

Internal sign-in uses a centered single-card layout over an atmospheric Dome-Blue sky gradient (`#8CCCE8` → `#CBE9F6` → `#FFFFFF`; dark mode `#14303D` → `#141313`) with soft radial blooms and subtle concentric orbital rings behind the card.
- Top-left brand lockup: FilePino dome icon badge + `FilePino`.
- Center card: `rounded-3xl`, frosted top-to-bottom `--fp-blue-50` → white gradient, translucent white border, soft layered shadow, and a floating `size-12` dome icon badge at the top.
- Copy: `Client Directory` heading and `Sign in to continue` subtitle — no marketing bullets or extra filler text.
- Inputs: soft tonal fill (`rgba(31, 30, 30, 0.045)`), leading `Mail` / `Lock` icons, smooth transition to white with `--fp-blue` focus ring.
- Primary CTA: Wordmark Charcoal gradient (`#2E2D2D` → `#1F1E1E`) with subtle inner highlight (or `--fp-blue` gradient in dark mode).
- Motion: minimal staggered entrance (`.fp-enter`, `.fp-enter-delay`, `.fp-orbit`, `.fp-fade-in`) under 450ms, disabled when `prefers-reduced-motion` is active.

---

## 11. Voice and content

Assured, warm, plain. Write like a senior consultant explaining things to a smart person who is new to the country.

| Instead of | Write |
|---|---|
| "We offer comprehensive end-to-end corporate solutions" | "We register your company, get your visas, and keep you compliant" |
| "Submit" | "Send inquiry" |
| "Your request has been processed successfully!" | "Inquiry sent. We'll reply within one business day." |
| "Invalid input" | "Enter a passport number with 8 or 9 characters" |

- Sentence case everywhere.
- Spell out acronyms on first use: "Bureau of Internal Revenue (BIR)".
- Give durations and costs as ranges with conditions.
- Errors say what happened and how to fix it. They don't apologize.
- Empty states invite an action: "No clients match these filters. Clear filters to see all 1,470."
- An action keeps its name through a flow: "Add client" leads to "Client added".

| Thing | Format |
|---|---|
| Currency | `₱25,000`; `USD 450` when shown side by side |
| Dates (prose / tables) | 13 November 2026 / 13 Nov 2026 |
| Time | 2:30 PM PHT |
| Phone | +63 2 8123 4567 |

---

## 12. Motion and accessibility

- At most one orchestrated moment per page (hero facets settling in, under 800ms).
- Otherwise motion only answers actions. Durations 120 / 200 / 320ms, easing `cubic-bezier(.2,.7,.2,1)`.
- Respect `prefers-reduced-motion`.
- WCAG 2.2 AA (§3.7). Visible focus everywhere. Targets at least 44×44px on website and portal.
- Never color alone for status: chips have text, errors have icons, progress bars have labels.
- Works at 320px width and 200% zoom.

---

## 13. Tokens

### 13.1 CSS

```css
:root {
  /* Brand (sampled from logo) */
  --fp-red: #D6292D;
  --fp-sky: #188EC2;
  --fp-yellow: #FBD431;
  --fp-black: #1F1E1E;
  --fp-charcoal: #3D3C3C;

  /* Working blues (hue 198) */
  --fp-blue-50: #E6F3F9;
  --fp-blue-100: #CCE7F3;
  --fp-blue: #0E6A96;
  --fp-blue-dark: #0A4A69;

  /* Neutrals */
  --fp-ink: #1F1E1E;
  --fp-ink-muted: #5E5D5C;
  --fp-ink-subtle: #8C8B89;
  --fp-line: rgba(31, 30, 30, 0.09);
  --fp-line-soft: rgba(31, 30, 30, 0.055);
  --fp-surface: #FFFFFF;
  --fp-surface-alt: #F7F7F6;
  --fp-dark: #242323;
  --fp-dark-raised: #2E2D2D;
  --fp-on-dark-muted: #A8A7A5;

  /* Tints */
  --fp-red-50: #FBEAEA;
  --fp-yellow-50: #FDF6D8;
  --fp-green-50: #E8F5EC;

  /* Semantic */
  --fp-success: #1E7B48;
  --fp-warning: #8A6100;
  --fp-danger: #B8262A;
  --fp-info: var(--fp-blue);

  /* Type */
  --fp-font-display: "Poppins", "Segoe UI", Roboto, sans-serif;
  --fp-font-text: "Poppins", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --fp-font-mono: "Source Code Pro", ui-monospace, Menlo, Consolas, monospace;

  /* Space */
  --fp-space-1: 4px;  --fp-space-2: 8px;  --fp-space-3: 12px;
  --fp-space-4: 16px; --fp-space-5: 24px; --fp-space-6: 32px;
  --fp-space-7: 48px; --fp-space-8: 64px; --fp-space-9: 96px;
  --fp-space-10: 128px;

  /* Shape */
  --fp-radius-sm: 6px;
  --fp-radius-md: 8px;
  --fp-radius-lg: 12px;
  --fp-radius-pill: 999px;
  --fp-shadow-1: 0 1px 2px rgba(31, 30, 30, .04), 0 1px 1px rgba(31, 30, 30, .02);
  --fp-shadow-2: 0 8px 24px rgba(31, 30, 30, .10);

  /* Layout */
  --fp-container: 1200px;
  --fp-container-wide: 1440px;
  --fp-measure: 68ch;

  /* Motion */
  --fp-ease: cubic-bezier(.2, .7, .2, 1);
  --fp-dur-fast: 120ms;
  --fp-dur-base: 200ms;
  --fp-dur-slow: 320ms;
}

/* Dark mode: internal tools and portal only; the website stays light */
@media (prefers-color-scheme: dark) {
  :root.fp-app:not([data-theme="light"]) {
    --fp-ink: #E9E8E6;
    --fp-ink-muted: #ABA9A6;
    --fp-ink-subtle: #7C7A78;
    --fp-line: #3A3938;
    --fp-line-soft: #2E2D2D;
    --fp-surface: #242323;
    --fp-surface-alt: #1A1919;
    --fp-dark: #141313;
    --fp-dark-raised: #2A2929;
    --fp-blue: #5AB3E0;
    --fp-blue-dark: #8CCBEB;
    --fp-blue-50: #14303D;
    --fp-yellow-50: #3A3210;
    --fp-green-50: #15301F;
    --fp-red-50: #3D1A1B;
    --fp-danger: #F2797C;
    --fp-success: #6FCF97;
    --fp-warning: #E9C15A;
  }
}
:root.fp-app[data-theme="dark"] { /* same values as above */ }

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

In dark mode, primary buttons use `--fp-blue` with `--fp-ink`-dark text (`#141313`), since light text on the lighter blue fails contrast.

### 13.2 JSON

```json
{
  "color": {
    "brand": {
      "red": "#D6292D", "sky": "#188EC2", "yellow": "#FBD431",
      "black": "#1F1E1E", "charcoal": "#3D3C3C"
    },
    "blue": {
      "50": "#E6F3F9", "100": "#CCE7F3", "base": "#0E6A96", "dark": "#0A4A69"
    },
    "neutral": {
      "ink": "#1F1E1E", "inkMuted": "#5E5D5C", "inkSubtle": "#8C8B89",
      "line": "#DEDDDB", "lineSoft": "#EEEDEB",
      "surface": "#FFFFFF", "surfaceAlt": "#F6F6F5",
      "dark": "#242323", "darkRaised": "#2E2D2D", "onDarkMuted": "#A8A7A5"
    },
    "tint": {
      "red50": "#FBEAEA", "yellow50": "#FDF6D8", "green50": "#E8F5EC", "blue50": "#E6F3F9"
    },
    "semantic": {
      "success": "#1E7B48", "warning": "#8A6100", "danger": "#B8262A", "info": "#0E6A96"
    }
  },
  "font": { "display": "Josefin Sans", "text": "Open Sans", "mono": "Source Code Pro" },
  "space": [0, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128],
  "radius": { "sm": 4, "md": 8, "pill": 999 },
  "status": {
    "active":      { "bg": "#E8F5EC", "fg": "#1E7B48" },
    "new":         { "bg": "#E6F3F9", "fg": "#0A4A69" },
    "inquiry":     { "bg": "#E6F3F9", "fg": "#0A4A69" },
    "prospective": { "bg": "#FDF6D8", "fg": "#8A6100" },
    "notSet":      { "bg": "#FDF6D8", "fg": "#8A6100" },
    "inactive":    { "bg": "#F6F6F5", "fg": "#5E5D5C" },
    "past":        { "bg": "#F6F6F5", "fg": "#5E5D5C" }
  },
  "chart": ["#188EC2", "#D6292D", "#F9C71F", "#3D3C3C", "#8C8B89"]
}
```

### 13.3 Tailwind (optional)

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        fp: {
          red: '#D6292D', sky: '#188EC2', yellow: '#FBD431',
          black: '#1F1E1E', charcoal: '#3D3C3C',
          blue: { 50: '#E6F3F9', 100: '#CCE7F3', DEFAULT: '#0E6A96', dark: '#0A4A69' },
          ink: '#1F1E1E', muted: '#5E5D5C', subtle: '#8C8B89',
          line: '#DEDDDB', 'line-soft': '#EEEDEB',
          'surface-alt': '#F6F6F5', dark: '#242323', 'dark-raised': '#2E2D2D',
          success: '#1E7B48', warning: '#8A6100', danger: '#B8262A',
        },
      },
      fontFamily: {
        display: ['"Josefin Sans"', '"Century Gothic"', 'sans-serif'],
        sans: ['"Open Sans"', '"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'],
        mono: ['"Source Code Pro"', 'ui-monospace', 'monospace'],
      },
      borderRadius: { sm: '4px', md: '8px' },
    },
  },
};
```

---

## 14. Review checklist

**Brand**
- [ ] Every blue on screen is from the hue-198 family (§3.3). No navy, no royal blue.
- [ ] Dark surfaces use `--fp-dark`, not a blue.
- [ ] The full tricolor appears only in the logo and at most one facet composition.
- [ ] No tracked all-caps outside the wordmark.

**Clarity**
- [ ] A first-time foreign visitor can tell what the page offers within five seconds.
- [ ] Local acronyms spelled out on first use.
- [ ] One obvious primary action.

**Craft**
- [ ] Only tokens; no one-off hex values.
- [ ] One blue interactive element per action group; secondary buttons and tags are neutral.
- [ ] No one-sided accent stripes on nav items, rows, cards, or alerts (§7.4).
- [ ] Numbers tabular and right-aligned.

**Accessibility**
- [ ] AA contrast (watch Dome Blue and Dome Yellow especially).
- [ ] Visible keyboard focus.
- [ ] Works at 320px and 200% zoom; reduced motion respected.

**Internal tools**
- [ ] Sensitive identifiers masked by default.
- [ ] Red only for problems, never for a normal status.

---

## 15. Open items

1. Confirm the sampled hex values against the designer's master files (§3.2).
2. Confirm the wordmark typeface and the tagline typeface (§4.1).
3. SVG logo files in all versions, including a white-wordmark version for dark surfaces.
4. Final service list and navigation grouping.
5. Verified trust figures (clients served, years operating, accreditations).
6. Rights and additional poses for the salakot character.

---

## 16. Client Directory (v2.1 implemented state)

Summary of the v2.0/v2.1 migration applied to the Client Directory:

| Element | Previous (v1) | Current (v2.1) |
|---|---|---|
| Sidebar background | Royal/navy blue | `--fp-dark` `#242323` |
| Sidebar active item | Lighter blue fill + yellow left bar | `--fp-dark-raised` fill and 600-weight white text; bar removed |
| Sidebar logo | Dome on blue | Dome on charcoal, white wordmark |
| Typography | Source Sans 3 / Josefin Sans | `Poppins` across headings and UI; `Source Code Pro` for IDs |
| Borders & cards | Solid `#DEDDDB` outlines | Hairline alpha `--fp-line` (`rgba(31,30,30,0.09)`), `rounded-xl`, `--fp-shadow-1` |
| "Add client" button | Purple-leaning blue | `--fp-blue` `#0E6A96`, hover `--fp-blue-dark` `#0A4A69`, `rounded-lg` |
| "Export CSV" button | Grey fill | White with hairline border and subtle shadow, `rounded-lg` |
| "Clients 1470" count | Blue | Muted pill badge (`--muted` / `--fp-ink-muted`), formatted "1,470" |
| Gmail stage bars | Dark blue | Dome Blue `#188EC2` completed, `--fp-line` remaining (4px tall, 2px gaps) |
| Source & Intercompany tags | Blue tint / grey caps | Soft tonal neutral fill (`rgba(31,30,30,0.045)`), `rounded-md`, no border |
| "New" chip | Blue | `--fp-blue-50` / `--fp-blue-dark` |
| "Last checked" values | Amber on every row | Neutral by default; `--fp-warning` only past 90-day threshold |
| Warning triangles | Amber | `--fp-warning` with explanatory tooltip |
| Stat card figures | Black | Ink `font-semibold tracking-[-0.025em]`; status dots match chip colors |
| Freshness note | Grey pill | Plain `app-meta` text with icon |
| Login page | Split charcoal marketing layout | Centered frosted card over atmospheric Dome-Blue sky backdrop with orbital arcs and minimal entrance motion |

Find-and-replace starting points for the codebase:

```
#14275E / navy sidebar   →  var(--fp-dark)
#0D5A9E / royal blue     →  var(--fp-blue)
#1F8FD0                  →  var(--fp-sky)
#F4F6F9 (blue-grey)      →  var(--fp-surface-alt)
#D9DEE7 (blue-grey line) →  var(--fp-line)
#5A6274 (blue-grey text) →  var(--fp-ink-muted)
#1C2233 (blue-black)     →  var(--fp-ink)
```