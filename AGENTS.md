# ATSiege Homepage

## Project purpose

This repository is the long-term official homepage and content archive for ATSiege, an independent Chinese Rainbow Six Siege video channel that no longer publishes regular updates. The site also provides support content for email addresses under `atsiege.com`.

Do not describe ATSiege as a company, studio, commercial organization, or active media operation. Do not invent founding dates, team size, audience numbers, partnerships, awards, or an official Ubisoft relationship. Keep the independent-project disclaimer intact.

## Architecture and deployment

- The project is a dependency-free static site: HTML, CSS, and small vanilla JavaScript files only.
- Cloudflare Pages publishes the repository root directly.
- There is no build command and the output directory is `/`.
- `/index.html` is the ATSiege archive and domain-identity homepage.
- `/mail-setup/index.html` is the email-client configuration guide served at `/mail-setup/`.
- `_headers` contains Cloudflare Pages response headers.
- `robots.txt` and `sitemap.xml` must include every public route.
- `og.png` is the 1200×630 social card for the homepage. Detail routes must provide their own metadata and must not claim the homepage image unless it accurately represents that route.

Keep paths static-host friendly. Do not add a framework, package manager, external font, analytics, tracking, cookie banner, database, or remote runtime dependency without an explicit requirement.

## Visual systems

The repository intentionally has two related but distinct visual treatments:

- The homepage uses a dark, tactical, restrained editorial archive style defined in `/styles.css`.
- Support and instructional pages use `DESIGN.md` as their design source: warm paper canvas, white hairline cards, a single structural blue, one deep-indigo hero, tight system typography, subtle elevation, and restrained decorative sticker colors.

Do not globally restyle the archive homepage to match `DESIGN.md` unless explicitly requested. New support pages should follow `DESIGN.md` and must support light and dark modes.

The mail guide theme implementation lives in `mail-setup/styles.css` and `mail-setup/theme.js`:

- No saved choice means automatic `prefers-color-scheme` behavior.
- Manual choices set `data-theme="light"` or `data-theme="dark"` on `<html>`.
- The preference is stored under `atsiege-mail-theme`.
- Every theme control and dialog must remain keyboard accessible.
- Respect `prefers-reduced-motion`.

## Mail setup domain model

The mail guide documents a split receive/send architecture:

```text
Incoming:
ATSiege address -> Cloudflare Email Routing -> user's real mailbox -> mail client

Outgoing:
mail client -> Amazon SES SMTP -> ATSiege sender identity
```

Important invariants:

- ATSiege does not provide an IMAP server. Users add their real receiving mailbox instead of adding `@atsiege.com` as a complete mailbox account.
- The primary SMTP host is `email-smtp.us-east-1.amazonaws.com`.
- The primary SMTP configuration is port `2587`, `STARTTLS`, normal-password authentication.
- The documented fallback is port `2465` with `SSL/TLS`, used only after checking the primary settings or contacting the administrator.
- Amazon SES SMTP Username and SMTP Password are administrator-provided credentials. They are not the ATSiege address, the user's mailbox password, or an AWS sign-in password.
- Never place real credentials, authorization codes, or user secrets in source, examples, AI prompts, logs, or screenshots.
- The AI-help prompt must remain client-agnostic, ask for the user's OS/client/mailbox type first, and explicitly warn users not to send secrets to an AI assistant.

## Content and interaction conventions

- Preserve the supplied Chinese setup procedure and all server parameters exactly unless the owner provides updated values.
- Use semantic headings, lists, definition lists, `details`/`summary`, accessible labels, and visible keyboard focus.
- Use system font stacks and code-native shapes; avoid unnecessary image assets.
- External links open in a new tab with `rel="noopener noreferrer"`.
- Copy actions must use the Clipboard API with a graceful fallback and visible success/failure feedback.
- Every `.checklist li` must have exactly two direct grid children: `.checklist-number` and one `.checklist-text` wrapper containing the complete sentence. Direct text and inline elements become separate anonymous grid items and can fall into the number column.
- The global `code` rule allows long SMTP hostnames to wrap. Short domains inside `.checklist` deliberately override that behavior with `white-space: nowrap`; retain this override so `@atsiege.com` is not split character by character.
- CSS and JavaScript are cached for one day by `_headers`. When changing a deployed asset, bump its query-string version in the consuming HTML so returning visitors do not keep stale behavior or styling.
- Mobile layouts must not introduce horizontal overflow at 320px and above.

## Verification

For every page change:

1. Run `git diff --check`.
2. Run `node --check mail-setup/theme.js` when its JavaScript changes.
3. Serve the repository root with a static server and verify `/`, `/mail-setup/`, their CSS/JS assets, and `sitemap.xml` return successfully.
4. Check that all local references and fragment targets exist.
5. Verify light, dark, and automatic theme behavior when theme code or colors change.
6. For visual changes, check desktop, tablet, and mobile widths and confirm there is no horizontal overflow.

Do not commit generated probe files or local preview artifacts.
