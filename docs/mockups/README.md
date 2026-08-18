# Snag — UI mockups

Static, dependency-free HTML mockups for **Snag**, a bug reporting and issue tracking
application. Thirty screens covering the whole product surface.

## Open them

Double-click **`index.html`** — everything works over `file://`, no build step and no
server required. `index.html` is the navigation hub for all other pages.

If you prefer a server:

```bash
cd docs/mockups && python3 -m http.server 8791
# then open http://localhost:8791/
```

## Theming

Dark is the default (it matches the logo). Toggle with the sun/moon button in the top
bar, or force a theme with a query parameter for screenshots and demos:

```
dashboard.html?theme=light
dashboard.html?theme=dark
```

The choice persists in `localStorage`. Every page has full light/dark parity.

## Structure

```
index.html                 Navigation hub — start here
login.html                 Sign in: SSO, passkey, error states
register.html              Account creation
forgot-password.html       Recovery: request, sent, reset, 2FA (all four states)
onboarding.html            Five-step setup wizard

dashboard.html             Personal command centre
inbox.html                 Notification inbox
search.html                Global search + SnagQL query language

issues.html                The core issue list
issue-detail.html          A single bug, end to end
issue-new.html             Structured bug report composer
triage.html                Triage cockpit
board.html                 Kanban with WIP limits
cycles.html                Sprints and burndown
roadmap.html               Quarter timeline
releases.html              Versions, regressions, release gates
reports.html               Analytics

projects.html              Project portfolio
project-new.html           Register a project, connect repositories
project-settings.html      Workflow, labels, components, fields, SLA
team.html                  Members, groups, role matrix

integrations.html          GitHub, GitLab, Slack, Sentry, Figma…
automations.html           No-code rule builder
api.html                   REST/GraphQL explorer, tokens, webhooks
reporter-widget.html       Embeddable in-app bug reporter SDK

workspace-settings.html    Security, billing, residency, audit log
profile-settings.html      Profile, notifications, appearance, sessions

design-system.html         Brand marks, colour, type, components
mobile.html                Phone frames and responsive rules
gap-analysis.html          Feature matrix vs GitHub / GitLab / Jira / Linear

assets/
  snag.css                 The entire design system, one file, two themes
  nav.js                   Page registry — single source of truth for navigation
  shell.js                 Icon set, app shell injection, theme, ⌘K palette
  logo-dark.svg            Full lockup for dark surfaces
  logo-light.svg           Full lockup for light surfaces
  wordmark-dark.svg        Wordmark only, dark surfaces
  wordmark-light.svg       Wordmark only, light surfaces
  mark.svg                 Standalone hexagon mark
  favicon.svg              Rounded app tile
```

## Brand

Colours are sampled from `docs/snag1.webp`:

| Token | Hex | Use |
|---|---|---|
| Cyan | `#22F0E0` | Gradient start, highlights |
| Sky | `#28A8E8` | Primary interactive |
| Blue | `#3B7CF6` | Gradient end, links |
| Amber | `#FFB43C` | Accent, warnings |

Signature gradient: `linear-gradient(135deg, #22F0E0, #28A8E8 46%, #3B7CF6)`.

The mark is a vector reconstruction of the source logo: an angular hexagon enclosing an
angular "S", pierced diagonally by an arrow that cuts clean negative space through
whatever it crosses (an SVG mask, so it works on any background), with two amber
accents flanking the S.

## Adding a page

1. Create `your-page.html` following any existing app page (body carries
   `data-shell="app"` and `data-page="<id>"`; content goes in `<main class="main">`).
2. Add an entry to `assets/nav.js`. It appears in the sidebar, the ⌘K palette and the
   index gallery automatically.

## Notes

- No framework, no bundler, no component library — one CSS file and two small scripts.
- Icons are inline SVG from a dictionary in `shell.js`, written as `<i data-i="bug"></i>`
  and hydrated on load. Size them with `font-size`.
- Charts are hand-authored inline SVG; no charting library.
- Intended stack for the real build: Next.js + NestJS + PostgreSQL. See the bottom of
  `index.html` and `gap-analysis.html` for the implied build order.
