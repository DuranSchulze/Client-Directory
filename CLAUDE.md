# Client Directory

Admin client directory. `filepino.md` is the design system (use §10, internal tools); it supersedes `mock/client-directory.html` for colour, type and branding, and the mock still shows layout. `BUILD.md` is the build spec (Next.js + Drizzle + Neon). Logos live in `src/assets/brand/` as static imports (cut from `assets/logo/`); `src/proxy.ts` redirects unauthenticated `public/` paths to /login, so do not put them in `public/`.

## UI work: always run the taste skill

Before writing or changing any UI (the mock, a page, a component, CSS), invoke the `taste-skill:design-taste-frontend` skill and apply its anti-slop rules. Do this even for small styling requests.

This is an admin tool, not a marketing site. Skip the skill's marketing pipeline (heroes, photographs, moments, `gate.mjs`), but keep these rules every time:

- **FilePino tokens only** (`filepino.md` §3, mapped in `src/app/globals.css`). The default theme is light, and dark is derived from Flag Navy. The sidebar is navy in both.
- **Deep Blue (`--primary`) is the main action and the selected state.** Sun Yellow is only for the active nav bar, attention counts and focus on navy. Red appears only for problems, never for a normal status.
- **Separate with tonal tiers and soft lines.** Table rows get a 1px `--lift` divider. Cards, chart cards and the table card get the thin `--edge` outline. No heavy rules.
- **Status is tinted, not filled.** Use `color-mix(... 16%, transparent)` with coloured text, and text on yellow is always ink. Client lifecycle uses neutral to positive colours (§10.2).
- **Type:** Source Sans 3 for UI, Josefin Sans (`font-heading`) for page titles only, Source Code Pro for IDs.
- **Real icons only.** Use inline SVG, never emoji or Unicode glyphs (✓ ⚠ ✕ ☰).
- **Hover micro-motion:** clickable cards lift 2px, buttons press on click, links draw an underline. Respect `prefers-reduced-motion`.
- **Copy:** no filler or stock phrases. Run `node <taste-skill>/scripts/copy-lint.mjs <file> --kind software` on changed pages.

After any UI change, check it in the browser in both themes at 1440 and 375 wide, with no sideways scroll, before saying it is done.

## Other rules

- The Scraper repo (`../Scraper`) is scrape-only. Never edit it from here.
- Mock data is made up. Never put real client names, emails or numbers in the mock.
