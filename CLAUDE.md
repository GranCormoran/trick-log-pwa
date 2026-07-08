# Project context for Claude Code

**What this is:** "Trick Log" — a personal PWA for tracking skateboarding
trick progression. Single-user, no backend. Categories: Flatground and
Transition. Tricks are pre-seeded and difficulty-ordered into three tiers
(Foundations / Building up / Going for it). User taps a trick to log it with
today's date (editable), can un-log, and can add custom tricks. Custom
(user-added) tricks can also be renamed (inline `edit`) or removed (`del`);
the seeded trick list is fixed. "Next up"
surfaces the lowest unlanded tricks in the active category.

**Stack:** Plain HTML/CSS/JS, no framework, no build step. Persistence via
`localStorage` (key `skatelog:v1`, shape `{ landed: {id: "YYYY-MM-DD"}, custom: [{id,name,cat,tier}] }`).
PWA via `manifest.json` + `sw.js`.

**Design language (keep it):** griptape-dark background (#141310), chalk
off-white text (#ece7d8), marker-orange accent (#f04e23), lime "landed" tint
(#cfe06b). Display font Anton, body Space Grotesk, data/labels Space Mono.
Mobile-first, single column, max-width 440px.

**The goal:** make it installable on the user's phone (add to home screen),
open fullscreen, and work offline.

## Likely tasks
1. Serve locally (`python3 -m http.server 8000`) and verify it renders + logs.
2. Deploy to a free static HTTPS host so it can be installed on a phone.
3. Verify the manifest + service worker (Lighthouse "installable" check).
4. (Optional) Self-host the fonts for true offline; add JSON export/import.

## Conventions
- No build tooling unless the user asks for it — keep it a static site.
- Bump `CACHE` in `sw.js` when assets change.
- Preserve the existing palette, fonts, and trick list ordering.
