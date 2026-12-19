# garry645.github.io

Personal site for Garrison Hatcher, served by GitHub Pages.

- `/` — home and projects
- `/claudes-factory/` — ClaudesFactory showcase (an AI agent that plays Satisfactory, live on [Twitch](https://www.twitch.tv/gamergarry645))
- `/runners-block/privacy/` — privacy policy for the Runner's Block Android app (linked from the app's Settings screen; keep this URL stable)

Plain HTML and CSS, with no build step.

## Look and app shell

- `assets/site.css` — shared styles, including the day and night themes.
- `assets/home.css` — home-page-only layout.
- `assets/theme.js` — picks day or night (by the time in Atlanta, or the visitor's choice), adds the header toggle, and registers the service worker. Every page loads it (and the stylesheets) with a `?v=` version tag, bumped when the CSS or JS changes so browsers don't keep an old copy; it goes in `<head>`, before the stylesheet, together with the manifest and icon tags; keep those lines on new pages (and in the daily log's head).
- `manifest.webmanifest`, `sw.js`, `assets/icons/`, `favicon.ico` — make the site installable as an app. The service worker is network-first, so pages are always fresh online and open from cache offline.
