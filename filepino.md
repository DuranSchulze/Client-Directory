# FilePino Design System

A single guide for everything FilePino builds: the public website, landing pages, client portals, and internal tools. Public and internal products share one foundation (tokens, type, voice) and differ only in density and tone.

> **Status:** v1.0 draft. Colors were sampled from the brand-story graphic, not from official brand files. Before shipping, confirm every hex value, the wordmark typeface, and the service list against FilePino's master brand assets (see §15).

---

## 1. Brand foundation

### 1.1 Who we are

> We are FilePino. We are your premier gateway to business success in the Philippines. We have served and continuously been serving thousands of foreign nationals, foreign business entities, and expats alike who share one goal — transform foreign visions into thriving local ventures.

### 1.2 The name

**FILE + PINO = Filing + Pinoy.** The work (filing, registration, compliance) done by people who know the country (Pinoy). Every design decision should carry both halves: the precision of paperwork done right, and the warmth of a local who has your back.

### 1.3 The mark

The logo is a sum, and the brand graphic says so literally:

| Ingredient | Meaning | Where it shows up in the system |
|---|---|---|
| Red, blue, yellow of the Philippine flag | National identity, local authority | The three brand colors (§3) |
| The salakot (traditional woven headgear) | Shelter, protection, Filipino craft | The faceted dome shape and the facet motif (§5) |
| Shards / facets inside the dome | Many separate filings assembled into one whole | Facet geometry used as the signature visual device |
| Curly braces under FILE and PINO | Two parts that define one meaning | The "brace" device for definitions and explanations (§5.3) |

### 1.4 Audience

| Audience | What they need from us | Design implication |
|---|---|---|
| Foreign investors and business entities | Confidence that their company will be set up correctly and legally | Clear process, proof (credentials, numbers), no vague promises |
| Expats and foreign nationals | A guide through an unfamiliar bureaucracy | Plain English, acronyms explained, step-by-step journeys |
| Existing clients | Status of their filings, what's next, what we need from them | Portal clarity: one status, one next action |
| FilePino staff | Fast, accurate work on confidential client data | Dense, calm, keyboard-friendly internal tools |

Most visitors are reading in their second or third language and are making a high-stakes, expensive decision in a country they don't know yet. Clarity beats cleverness every time.

### 1.5 Personality

| We are | We are not |
|---|---|
| Assured, like an advisor who has done this a thousand times | Corporate, cold, legalistic |
| Welcoming, like a local host | Touristy, kitschy, "tropical paradise" |
| Precise and organized | Cluttered, salesy, urgent |
| Proudly Filipino | Generic "Asia-Pacific consultancy" |

---

## 2. Design principles

1. **Shelter first.** The salakot protects whoever wears it. Every screen should reduce the visitor's anxiety: say what happens next, what it costs, how long it takes, and who is responsible.
2. **Assemble the pieces.** Like the faceted dome, complex processes are shown as distinct, named pieces that fit into one whole. Never dump a wall of requirements; break it into steps the visitor can see completing.
3. **Flag colors are earned, not sprayed.** Red, blue, and yellow appear together only in the mark and in the one signature facet moment per page. Everywhere else, one brand color leads at a time against calm neutrals.
4. **Explain the local.** Philippine terms (SEC, BIR, DTI, LGU, 9(g) visa, barangay clearance) are always defined on first use. We never make a foreigner feel stupid for not knowing.
5. **One system, two densities.** Website and internal tools share every token. The website breathes; internal tools pack information tightly. Neither invents its own colors.

---

## 3. Color

### 3.1 Brand palette

| Token | Name | Hex | Role |
|---|---|---|---|
| `--fp-red` | Salakot Red | `#D22F36` | Brand accent, signature facets, primary CTA on light backgrounds (one per view) |
| `--fp-blue` | Salakot Blue | `#1F8FD0` | Facets, illustrations, large display fills. **Not for body text** |
| `--fp-blue-deep` | Deep Blue | `#0D5A9E` | Links, primary buttons, active states, headings accent |
| `--fp-yellow` | Sun Yellow | `#F7C318` | Facets, highlights, focus rings on dark, badges. **Never for text on white** |
| `--fp-navy` | Flag Navy | `#14275E` | Dark surfaces: footer, hero bands, internal app sidebar |
| `--fp-straw` | Salakot Straw | `#C9A66B` | Rare warm accent from the woven hat: dividers on heritage content, illustration |

### 3.2 Neutrals

A cool-leaning neutral ramp, derived from Flag Navy so greys feel related to the brand rather than borrowed.

| Token | Hex | Use |
|---|---|---|
| `--fp-ink` | `#1C2233` | Primary text |
| `--fp-ink-muted` | `#5A6274` | Secondary text, captions, help text |
| `--fp-ink-subtle` | `#8A92A3` | Placeholders, disabled text (never for meaningful text) |
| `--fp-line` | `#D9DEE7` | Borders, table rules, input outlines |
| `--fp-line-soft` | `#EBEEF3` | Dividers inside cards, zebra rows |
| `--fp-surface-alt` | `#F4F6F9` | Alternate section background, internal app canvas |
| `--fp-surface` | `#FFFFFF` | Default page and card surface |
| `--fp-straw-wash` | `#FAF6EE` | Only behind heritage or "About" storytelling sections |

### 3.3 Tints (for backgrounds of chips, alerts, selected rows)

| Token | Hex |
|---|---|
| `--fp-red-50` | `#FDECEC` |
| `--fp-blue-50` | `#E8F3FB` |
| `--fp-yellow-50` | `#FEF7DC` |
| `--fp-green-50` | `#E7F5EC` |

### 3.4 Semantic colors

| Meaning | Foreground | Background | Notes |
|---|---|---|---|
| Info | `--fp-blue-deep` | `--fp-blue-50` | |
| Success | `#1F7A45` | `--fp-green-50` | Green is semantic only; it is not a brand color |
| Warning | `--fp-ink` text, `#B58600` icon | `--fp-yellow-50` | Text on yellow is always dark ink |
| Error / danger | `#B3262C` | `--fp-red-50` | Darker than Salakot Red so errors read differently from brand accents. Always pair with an icon and a message |

Because red is both a brand color and the error color, never use Salakot Red on form fields, validation, or destructive actions in a way that could be confused with branding. Errors always carry an icon and text.

### 3.5 Contrast reference (WCAG 2.2)

| Combination | Ratio | Allowed for |
|---|---|---|
| Ink `#1C2233` on white | ~16:1 | All text |
| Ink muted `#5A6274` on white | ~6.1:1 | All text |
| Deep Blue `#0D5A9E` on white | ~7.1:1 | All text, links |
| White on Deep Blue | ~7.1:1 | Buttons, all text |
| White on Salakot Red | ~5.0:1 | Buttons, all text |
| Salakot Red on white | ~5.0:1 | Text OK, prefer for headings/accents |
| Salakot Blue `#1F8FD0` on white | ~3.6:1 | Large text (24px+, or 19px+ bold) and graphics only |
| Ink on Sun Yellow | ~9.7:1 | Badges, highlights |
| White on Sun Yellow | ~1.6:1 | **Never** |
| White on Flag Navy | ~14:1 | All text |

### 3.6 Proportions

On any given page, roughly: **70% neutrals, 20% Flag Navy / Deep Blue, 10% red and yellow combined.** The full tricolor appears only inside the logo and in one facet composition per page (§5.1).

---

## 4. Typography

### 4.1 Typefaces

| Role | Typeface | Why |
|---|---|---|
| Display (H1, H2, hero, big figures) | **Josefin Sans** (300, 400, 600) | Its thin geometric forms and round O echo the FilePino wordmark, so headlines feel related to the logo without imitating it |
| Text and UI (body, H3 and below, forms, tables) | **Source Sans 3** (400, 600, 700) | Highly legible for non-native English readers, wide language coverage including Filipino and East Asian names in Latin script, true tabular figures for internal data |
| Code / IDs (internal only) | **Source Code Pro** (400) | Reference numbers, SEC registration numbers, TINs in internal tools only |

Both are free (Google Fonts / Adobe open source). Fallback stack:

```css
--fp-font-display: "Josefin Sans", "Century Gothic", "Avenir Next", sans-serif;
--fp-font-text: "Source Sans 3", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
--fp-font-mono: "Source Code Pro", ui-monospace, Menlo, Consolas, monospace;
```

> If FilePino's brand files specify the actual wordmark typeface, swap it in for Josefin Sans in display roles only.

### 4.2 Rules

- **Sentence case** for all headings, buttons, labels, and navigation. ("Register your company", not "Register Your Company".)
- **Wide-tracked capitals belong to the wordmark.** Do not copy that treatment onto section labels or eyebrows. It dilutes the logo.
- Josefin Sans is display-only. Never set paragraphs, form labels, or table data in it; its thin strokes and short x-height hurt readability at small sizes.
- Body line length: 55–75 characters (`max-width: 68ch`).
- Do not emphasize a single word in a headline with a different color or weight. Let the headline do its job whole.
- Use tabular figures (`font-variant-numeric: tabular-nums`) in all tables, prices, and dates.

### 4.3 Scale (website)

Major third (1.25) from a 18px body on the website.

| Token | Size / line-height | Font | Weight | Use |
|---|---|---|---|---|
| `display` | clamp(2.75rem, 6vw, 4.5rem) / 1.05 | Display | 300 | Home hero only |
| `h1` | clamp(2.25rem, 4vw, 3.25rem) / 1.1 | Display | 400 | Page titles |
| `h2` | clamp(1.75rem, 3vw, 2.25rem) / 1.2 | Display | 400 | Section titles |
| `h3` | 1.375rem / 1.3 | Text | 600 | Subsections, card titles |
| `h4` | 1.125rem / 1.4 | Text | 700 | Small headings |
| `body-lg` | 1.25rem / 1.6 | Text | 400 | Lead paragraphs |
| `body` | 1.125rem / 1.6 | Text | 400 | Default website text |
| `small` | 0.9375rem / 1.5 | Text | 400 | Captions, legal |

### 4.4 Scale (internal systems)

Same families, tighter base of 14px.

| Token | Size / line-height | Weight |
|---|---|---|
| `app-title` | 1.5rem / 1.25 (Display 400) | Page title |
| `app-h2` | 1.125rem / 1.35 | 600 |
| `app-body` | 0.875rem / 1.45 | 400 |
| `app-label` | 0.8125rem / 1.35 | 600 |
| `app-meta` | 0.75rem / 1.35 | 400 |

---

## 5. Signature devices

These are what make a FilePino page recognizably FilePino. Spend the visual boldness here and keep everything else quiet.

### 5.1 Facets (from the salakot dome)

The logo dome is built from irregular triangular shards. Use that geometry as the one memorable element on a page:

- **Website hero:** a large faceted dome or facet field, cropped off the edge of the viewport, in the three flag colors plus Salakot Blue and white gaps. Only one per page.
- **Section transitions:** a single shallow faceted ridge (2–3 triangles) at the top edge of a navy band, rather than a straight line or a wave.
- **Feature panels:** one corner clipped at a facet angle (`clip-path` polygon) instead of rounded corners, reserved for the most important panel on a page.
- **Progress:** in multi-step journeys (company registration, visa application), each completed step fills one facet of a small dome. A finished dome means a finished engagement. This ties the "assemble the pieces" principle directly to the logo.

Rules: facets are flat color, no gradients, no drop shadows, no 3D. Gaps between facets are white (or the background) at a consistent 2–4px. Angles are irregular, never a tidy repeating triangle pattern.

```css
.fp-facet-corner { clip-path: polygon(0 0, calc(100% - 48px) 0, 100% 48px, 100% 100%, 0 100%); }
```

### 5.2 The salakot character

The illustrated girl in the salakot is a friendly guide, not a mascot to plaster everywhere.

- Use in: empty states, 404 pages, onboarding, "how it works" illustrations, social media.
- Do not use in: legal pages, pricing tables, error messages about money or deadlines, anything a client might read during a stressful moment.
- Keep her expression consistent with the original: calm, smiling, eyes closed or soft. No new poses without the illustrator.

### 5.3 The brace

The logo explains itself with curly braces: `FILE` over "Filing", `PINO` over "Pinoy". Reuse that idea for definitions and explanations of local terms.

```
   SEC registration
  ⏟‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾⏟
  Registering your company with the Securities and
  Exchange Commission, the national company registry.
```

Use for: glossary terms, "what this means" callouts on service pages, plan comparisons. Draw the brace as a thin (1.5px) stroke in Deep Blue or Straw. Max one or two per page.

---

## 6. Logo usage

### 6.1 Versions

| Version | Use |
|---|---|
| Full lockup (dome above wordmark) | Footer, About page, documents, email signatures |
| Horizontal (dome left of wordmark) | Website header, app headers |
| Dome only | Favicon, app icon, avatar, loading indicator |
| Wordmark only | Narrow spaces where the dome would be under minimum size |

### 6.2 Rules

- **Clear space:** at least the height of the "F" in the wordmark on all sides.
- **Minimum size:** dome 24px tall on screen; horizontal lockup 120px wide.
- **Backgrounds:** full-color logo on white, Straw Wash, or very light neutrals. On Flag Navy, use the full-color dome with a white wordmark.
- **Don't:** recolor facets, add shadows or gradients, outline the wordmark, rearrange "FILE" and "PINO", place on busy photos, add taglines inside the clear space, or set the wordmark in a live font.
- The "Filing + Pinoy" braced explanation belongs to brand storytelling (About page, presentations), not to the everyday logo.

---

## 7. Layout

### 7.1 Grid and widths

| Token | Value |
|---|---|
| Columns | 12 (desktop), 8 (tablet), 4 (mobile) |
| Gutter | 24px desktop, 16px mobile |
| `--fp-container` | 1200px max content width |
| `--fp-container-wide` | 1440px for full-bleed bands |
| `--fp-measure` | 68ch for running text |

Website content is **left-aligned**. Center alignment is reserved for the hero headline (optional) and short closing CTAs. Long text is never centered or justified.

### 7.2 Breakpoints

| Name | Min width |
|---|---|
| `sm` | 480px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |

Design mobile first. Many foreign clients first find FilePino on a phone, often from abroad on slower connections.

### 7.3 Spacing scale (4px base)

| Token | px |
|---|---|
| `--fp-space-1` | 4 |
| `--fp-space-2` | 8 |
| `--fp-space-3` | 12 |
| `--fp-space-4` | 16 |
| `--fp-space-5` | 24 |
| `--fp-space-6` | 32 |
| `--fp-space-7` | 48 |
| `--fp-space-8` | 64 |
| `--fp-space-9` | 96 |
| `--fp-space-10` | 128 |

Website sections: 96–128px vertical padding on desktop, 64px on mobile. Internal tools: 16–24px panel padding.

### 7.4 Shape and depth

| Token | Value | Use |
|---|---|---|
| `--fp-radius-sm` | 4px | Inputs, chips, buttons, table containers |
| `--fp-radius-md` | 8px | Cards, dialogs, menus |
| `--fp-radius-pill` | 999px | Status chips only |
| Facet corner | 48px clip | One hero panel per page (§5.1) |
| `--fp-shadow-1` | `0 1px 2px rgba(20,39,94,.08)` | Resting cards that need separation |
| `--fp-shadow-2` | `0 8px 24px rgba(20,39,94,.14)` | Menus, dialogs, popovers |

Prefer borders and background shifts over shadows. Shadows are tinted with Flag Navy, never neutral grey.

---

## 8. Website patterns

### 8.1 Header

```
┌────────────────────────────────────────────────────────────────┐
│ [dome] FILEPINO   Services ▾  How it works  About  Resources   │
│                                         Client login [Book a consultation] │
└────────────────────────────────────────────────────────────────┘
```

- White background, 1px `--fp-line` bottom border once scrolled. Sticky on scroll.
- One primary button (Salakot Red) per header. "Client login" is a text link.
- Services menu groups by visitor goal, not by government agency (e.g. "Start a company", "Live and work here", "Stay compliant").

### 8.2 Home hero

```
┌────────────────────────────────────────────────────────────────┐
│                                              ╱╲  ╱▔▔╲          │
│  Your company in the Philippines,          ╱▓▓╲╱░░░░╲         │
│  set up right.                            ╱▒▒▒▒╲▓▓▓▓▓▓╲  ← large│
│                                          ╱░░░░░░╲▒▒▒▒▒▒╲  facet │
│  We handle registration, visas and       ▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔  dome,│
│  compliance for foreign investors,                       cropped│
│  so you can focus on the business.                              │
│                                                                 │
│  [Book a consultation]   See how it works                       │
│                                                                 │
│  Thousands of foreign clients served  ·  Licensed local team    │
└────────────────────────────────────────────────────────────────┘
```

- Left: headline (Display 300), one-sentence promise, one primary and one secondary action.
- Right: the faceted dome, large and cropped. This is the page's single tricolor moment.
- Trust line: real, verifiable figures only. Never invent client counts or years.

### 8.3 Services

Service pages follow the same skeleton so visitors learn to read them once:

1. **What it is** in one plain sentence, with local terms braced (§5.3).
2. **Who it's for** (e.g. 100% foreign-owned corporation, sole proprietor, branch office).
3. **What you get** (deliverables: certificates, permits, IDs).
4. **How it works** as numbered steps (a real sequence, so numbers are appropriate), with typical duration per step.
5. **What we need from you** (document checklist).
6. **Pricing or "request a quote"**, with what's included and excluded.
7. **FAQ.**
8. **Closing CTA.**

Avoid grids of identical icon cards for services. Use a list with clear titles and a one-line description, grouped by visitor goal.

### 8.4 Process / "How it works"

Horizontal on desktop, vertical on mobile. Each step: number, title, one sentence, typical duration. The completed-facet dome (§5.1) can sit at the end to represent the finished result.

### 8.5 Proof and trust

- Client stories: name, nationality/industry, what we set up, a short quote. Real photos with consent; no stock "handshake" images.
- Credentials: accreditations and memberships as small monochrome logos in a single row.
- Office presence: a real map and address. Foreigners want to know you physically exist.

### 8.6 Forms (consultation, inquiry)

- Ask only what's needed to respond: name, email, country, what they want to do, timeline. Everything else later.
- Country of residence and phone fields default to international formats (E.164 placeholder, country selector).
- After submission, say exactly what happens next and when: "We'll email you within one business day."

### 8.7 Footer

Flag Navy background, white text, full lockup with white wordmark, faceted ridge on the top edge. Contains: services by goal, company links, office address, contact, social, legal, data privacy notice (Data Privacy Act of 2012).

### 8.8 Imagery

- Real Philippine business contexts: Makati and BGC offices, government offices, the FilePino team, clients at work.
- Avoid: beaches, jeepneys, and tourist imagery as decoration on service pages. They frame the Philippines as a holiday, not a place to do business. Heritage imagery belongs in the About story.
- Photo treatment: natural color, no color overlays. If an overlay is needed for legibility, use a Flag Navy gradient at the bottom only.
- Icons: 1.5px stroke, rounded joins, 24px grid (e.g. Lucide or Phosphor Regular). One icon set across website and internal tools.

---

## 9. Components

### 9.1 Buttons

| Variant | Fill | Text | Use |
|---|---|---|---|
| Primary | Salakot Red | White | The one main action per view on the website ("Book a consultation") |
| Primary (app) | Deep Blue | White | Main action in internal tools and client portal |
| Secondary | White, 1.5px Deep Blue border | Deep Blue | Alternative action |
| Tertiary / text | None | Deep Blue, underline on hover | Low-emphasis actions |
| Danger | `#B3262C` | White | Destructive actions, always with confirmation |
| On dark | Sun Yellow | Ink | Primary action on Flag Navy bands |

- Heights: 48px website, 36px internal (32px compact tables).
- Labels say what happens: "Book a consultation", "Upload documents", "Save client". Never "Submit", "Click here", or "Learn more" alone.
- No arrows appended to labels.

Why red on the website but blue in apps: on marketing pages the CTA must stand out; in tools used all day, a field of red buttons would read as alarm and collide with error styling.

### 9.2 Links

Deep Blue, underlined in body text (underline offset 0.2em). Visited links keep the same color on marketing pages.

### 9.3 Form fields

- 1px `--fp-line` border, radius-sm, 48px tall (website) / 36px (internal).
- Label above field, always visible. Never placeholder-as-label.
- Help text below in Ink Muted. Error text below in error red with an icon, replacing the help text.
- Focus: 2px Deep Blue outline with 2px offset. On dark surfaces, Sun Yellow.
- Mark optional fields "(optional)" rather than marking required ones with asterisks.

### 9.4 Status chips

Pill shape, tint background, dark foreground, optional leading dot.

| Status | Background | Text |
|---|---|---|
| In progress | `--fp-blue-50` | Deep Blue |
| Needs your action | `--fp-yellow-50` | Ink |
| Completed | `--fp-green-50` | `#1F7A45` |
| On hold / blocked | `--fp-red-50` | `#B3262C` |
| Archived / inactive | `--fp-surface-alt` | Ink Muted |

### 9.5 Alerts and banners

Left border 4px in the semantic color, tint background, icon, title, one-line message, optional action. Never stack more than one banner per page.

### 9.6 Cards

Cards are for things that are actually separate objects (a client, a filing, an article). Do not wrap every section in a card. Within a page, vary emphasis: one featured element, the rest as lists or plain text.

---

## 10. Internal systems

Internal tools (client directory, case management, document tracking, admin dashboards) use the same tokens as the website. What changes:

| Aspect | Website | Internal |
|---|---|---|
| Base text size | 18px | 14px |
| Display font | Hero and section titles | Page titles only |
| Primary button | Salakot Red | Deep Blue |
| Facet motif | One composition per page | Only the dome logo and step-progress domes |
| Salakot character | Sparingly | Empty states only |
| Layout | Generous whitespace | Dense tables, side panels |

### 10.1 App shell

```
┌──────────┬───────────────────────────────────────────────────┐
│ [dome]   │ Clients                          [Search ⌘K] [JD] │
│          ├───────────────────────────────────────────────────┤
│ Clients  │ [All 1,240] [Inquiry] [Prospective] [Current] [Past]│
│ Filings  │ ┌───────────────────────────────────────────────┐ │
│ Documents│ │ Name           Country  Status      Owner  Upd │ │
│ Reports  │ │ ──────────────────────────────────────────────│ │
│          │ │ Acme Pte Ltd   SG       ● Current   MR    2d  │ │
│          │ │ J. Tanaka      JP       ● Inquiry   —     5h  │ │
│ Settings │ └───────────────────────────────────────────────┘ │
└──────────┴───────────────────────────────────────────────────┘
  navy sidebar          surface-alt canvas, white panels
```

- Sidebar: Flag Navy, white text, active item with a 3px Sun Yellow left bar.
- Canvas: `--fp-surface-alt`; panels and tables on white.
- Header shows the current page title, global search, and the signed-in user.

### 10.2 Client directory statuses

For the client directory, client lifecycle uses neutral-to-positive colors so no client category reads as an error:

| Lifecycle | Chip |
|---|---|
| Inquiry | Blue tint |
| Prospective | Yellow tint |
| Current | Green tint |
| Past | Neutral grey |

Red is never used for a client category, only for problems (failed sync, missing required data).

### 10.3 Data tables

- Row height 40px (default), 32px (compact toggle).
- Left-align text, right-align numbers and amounts, tabular figures.
- Header row: `app-label`, Ink Muted, sticky.
- Hover: `--fp-surface-alt`. Selected: `--fp-blue-50` with a 2px Deep Blue left edge.
- Zebra striping off by default; use 1px `--fp-line-soft` row dividers.
- IDs and registration numbers in Source Code Pro with a copy button.
- Dates: `12 Nov 2026` in tables (unambiguous across US and EU readers); relative time ("2d ago") allowed with the exact date on hover.

### 10.4 Confidential data

Internal tools handle client identity documents, TINs, passports, and financial details.

- Mask sensitive identifiers by default (`•••• 4417`), reveal on explicit click, and log the reveal.
- A slim Flag Navy banner reading "Confidential client data" at the top of screens that display personal documents.
- Never put personal data in URLs, page titles, or browser tab names.
- Exports show what will be included before downloading.

### 10.5 Desktop and Python tools

Non-web tools (e.g. Python GUIs built with Qt or Tkinter) should load the same tokens from `tokens.json` (§13.2) rather than hard-coding colors, so a change to the brand palette updates every tool at once. Use the system font if Source Sans 3 can't be bundled, but keep the color, spacing, and status-chip rules.

### 10.6 Client portal

The portal sits between website and internal: website typography at a 16px base, Deep Blue primary buttons. Each engagement shows the faceted step-progress dome, one current status, and one "what we need from you" action at the top.

---

## 11. Voice and content

### 11.1 Tone

Assured, warm, plain. Write like a senior consultant explaining things to a smart person who is new to the country.

| Instead of | Write |
|---|---|
| "We offer comprehensive end-to-end corporate solutions" | "We register your company, get your visas, and keep you compliant" |
| "Submit" | "Send inquiry" |
| "Your request has been processed successfully!" | "Inquiry sent. We'll reply within one business day." |
| "Invalid input" | "Enter a passport number with 8 or 9 characters" |
| "Oops! Something went wrong 😢" | "We couldn't upload this file. It's larger than 10 MB; compress it or upload pages separately." |

### 11.2 Rules

- Sentence case everywhere.
- Spell out acronyms on first use: "Bureau of Internal Revenue (BIR)".
- Give durations and costs as ranges with conditions, not promises: "Usually 3 to 4 weeks once we have your documents."
- Filipino words are welcome as warmth, always with meaning nearby: "Mabuhay! Welcome to FilePino." Use sparingly; the audience is international.
- Use "you" and "we". Avoid "the client" in client-facing copy.
- Errors explain what happened and how to fix it. They don't apologize and they're never vague.
- Empty states invite an action: "No clients match these filters. Clear filters to see all 1,240."
- An action keeps its name through a flow: "Upload documents" leads to "Documents uploaded".

### 11.3 Formats

| Thing | Format |
|---|---|
| Currency | `₱25,000` for peso; `USD 450` when showing foreign currency side by side |
| Dates (prose) | 12 November 2026 |
| Dates (tables) | 12 Nov 2026 |
| Time | 2:30 PM PHT (always state the timezone to foreign clients) |
| Phone | +63 2 8123 4567 |

---

## 12. Motion and accessibility

### 12.1 Motion

- One orchestrated moment per page at most: on the home page, facets of the hero dome settle into place on load (under 800ms total).
- Motion otherwise responds to actions: menus opening, a step facet filling when a step completes, a row highlighting after save.
- Durations: 120ms (hover/press), 200ms (menus, panels), 320ms (dialogs). Easing: `cubic-bezier(.2,.7,.2,1)`.
- Respect `prefers-reduced-motion`: disable the facet animation and all non-essential transitions.
- No scroll-triggered fade-ins on every section.

### 12.2 Accessibility (minimum bar)

- WCAG 2.2 AA throughout; see contrast table §3.5.
- Visible keyboard focus on every interactive element.
- Touch targets at least 44×44px on website and portal.
- Never convey status by color alone; chips have text, errors have icons.
- All facet illustrations are decorative (`aria-hidden="true"`) unless they convey progress, in which case provide text ("Step 3 of 5 complete").
- `lang` attributes on any Filipino-language text.
- Pages usable at 200% zoom and 320px width.

---

## 13. Tokens

### 13.1 CSS

```css
:root {
  /* Brand */
  --fp-red: #D22F36;
  --fp-blue: #1F8FD0;
  --fp-blue-deep: #0D5A9E;
  --fp-yellow: #F7C318;
  --fp-navy: #14275E;
  --fp-straw: #C9A66B;

  /* Neutrals */
  --fp-ink: #1C2233;
  --fp-ink-muted: #5A6274;
  --fp-ink-subtle: #8A92A3;
  --fp-line: #D9DEE7;
  --fp-line-soft: #EBEEF3;
  --fp-surface: #FFFFFF;
  --fp-surface-alt: #F4F6F9;
  --fp-straw-wash: #FAF6EE;

  /* Tints */
  --fp-red-50: #FDECEC;
  --fp-blue-50: #E8F3FB;
  --fp-yellow-50: #FEF7DC;
  --fp-green-50: #E7F5EC;

  /* Semantic */
  --fp-success: #1F7A45;
  --fp-warning-icon: #B58600;
  --fp-danger: #B3262C;
  --fp-info: var(--fp-blue-deep);

  /* Type */
  --fp-font-display: "Josefin Sans", "Century Gothic", "Avenir Next", sans-serif;
  --fp-font-text: "Source Sans 3", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --fp-font-mono: "Source Code Pro", ui-monospace, Menlo, Consolas, monospace;

  /* Space */
  --fp-space-1: 4px;  --fp-space-2: 8px;  --fp-space-3: 12px;
  --fp-space-4: 16px; --fp-space-5: 24px; --fp-space-6: 32px;
  --fp-space-7: 48px; --fp-space-8: 64px; --fp-space-9: 96px;
  --fp-space-10: 128px;

  /* Shape */
  --fp-radius-sm: 4px;
  --fp-radius-md: 8px;
  --fp-radius-pill: 999px;
  --fp-shadow-1: 0 1px 2px rgba(20, 39, 94, .08);
  --fp-shadow-2: 0 8px 24px rgba(20, 39, 94, .14);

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

/* Dark mode (internal tools and portal only; website stays light) */
@media (prefers-color-scheme: dark) {
  :root.fp-app {
    --fp-ink: #E8ECF3;
    --fp-ink-muted: #A9B1C2;
    --fp-ink-subtle: #7A8396;
    --fp-line: #2C3A63;
    --fp-line-soft: #23305A;
    --fp-surface: #172449;
    --fp-surface-alt: #0F1A3A;
    --fp-blue-deep: #6DB6EA;
    --fp-blue-50: #16345E;
    --fp-yellow-50: #3D3410;
    --fp-green-50: #143A2A;
    --fp-red-50: #43191E;
    --fp-danger: #F2777B;
    --fp-success: #6FCF97;
  }
}

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

Dark mode is derived from Flag Navy rather than neutral black, so it still feels like FilePino. Validate dark-mode contrast before shipping.

### 13.2 JSON (for non-web tools and design software)

```json
{
  "color": {
    "brand": {
      "red": "#D22F36", "blue": "#1F8FD0", "blueDeep": "#0D5A9E",
      "yellow": "#F7C318", "navy": "#14275E", "straw": "#C9A66B"
    },
    "neutral": {
      "ink": "#1C2233", "inkMuted": "#5A6274", "inkSubtle": "#8A92A3",
      "line": "#D9DEE7", "lineSoft": "#EBEEF3",
      "surface": "#FFFFFF", "surfaceAlt": "#F4F6F9", "strawWash": "#FAF6EE"
    },
    "tint": {
      "red50": "#FDECEC", "blue50": "#E8F3FB", "yellow50": "#FEF7DC", "green50": "#E7F5EC"
    },
    "semantic": {
      "success": "#1F7A45", "warningIcon": "#B58600", "danger": "#B3262C", "info": "#0D5A9E"
    }
  },
  "font": {
    "display": "Josefin Sans", "text": "Source Sans 3", "mono": "Source Code Pro"
  },
  "space": [0, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128],
  "radius": { "sm": 4, "md": 8, "pill": 999 },
  "status": {
    "inquiry":     { "bg": "#E8F3FB", "fg": "#0D5A9E" },
    "prospective": { "bg": "#FEF7DC", "fg": "#1C2233" },
    "current":     { "bg": "#E7F5EC", "fg": "#1F7A45" },
    "past":        { "bg": "#F4F6F9", "fg": "#5A6274" }
  }
}
```

Keep this file as the single source of truth in a shared repo; generate CSS, Tailwind config, and Python constants from it.

### 13.3 Tailwind (optional)

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        fp: {
          red: '#D22F36', blue: '#1F8FD0', 'blue-deep': '#0D5A9E',
          yellow: '#F7C318', navy: '#14275E', straw: '#C9A66B',
          ink: '#1C2233', muted: '#5A6274', line: '#D9DEE7',
          'surface-alt': '#F4F6F9',
        },
      },
      fontFamily: {
        display: ['"Josefin Sans"', '"Century Gothic"', 'sans-serif'],
        sans: ['"Source Sans 3"', '"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'],
        mono: ['"Source Code Pro"', 'ui-monospace', 'monospace'],
      },
      borderRadius: { sm: '4px', md: '8px' },
    },
  },
};
```

---

## 14. Review checklist

Before shipping any page or screen:

**Brand**
- [ ] The full tricolor appears only in the logo and at most one facet composition.
- [ ] Logo has clear space and is above minimum size.
- [ ] No tracked all-caps outside the wordmark.

**Clarity**
- [ ] A first-time foreign visitor can tell what this page offers within five seconds.
- [ ] Every local acronym is spelled out on first use.
- [ ] There is one obvious primary action.
- [ ] Durations, costs, and next steps are stated where relevant.

**Craft**
- [ ] Only tokens used; no one-off hex values.
- [ ] Display font used only at heading sizes.
- [ ] Numbers in tables use tabular figures and right alignment.

**Accessibility**
- [ ] Contrast passes AA (check yellow and Salakot Blue especially).
- [ ] Keyboard focus is visible everywhere.
- [ ] Works at 320px width and 200% zoom.
- [ ] Reduced motion respected.

**Internal tools**
- [ ] Sensitive identifiers masked by default.
- [ ] No personal data in URLs or tab titles.
- [ ] Red appears only for problems, never for a normal status.

---

## 15. Open items to confirm

1. Official hex values for the logo's red, blue, and yellow (replace the sampled values in §3 and §13).
2. The wordmark's actual typeface, and whether a licensed brand font exists.
3. Logo source files (SVG) in all four versions, plus a white-wordmark version for navy backgrounds.
4. Final service list and grouping for navigation (§8.1, §8.3).
5. Verified trust figures (clients served, years operating, accreditations).
6. Usage rights and additional poses for the salakot character illustration.
