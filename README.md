# Content Pipeline Command Center

**ForgeHacks December 2026 · Open Innovation track**

A one-screen command center for a solo creator running **11 YouTube channels, each mirrored to a Facebook Page** — daily upload slots, episode queue, OAuth-token expiry warnings, format-experiment gates, and a one-click daily report. Built from a real multi-channel operation where the daily questions are always the same: *what uploads today, what is blocked, and which token dies next?*

## Run it

No build step, no dependencies:

```bash
cd forgehacks-content-pipeline
python3 -m http.server 8000
# open http://localhost:8000
```

Or just open `index.html` in a browser.

Clean-clone test: `git clone <repo> && cd forgehacks-content-pipeline && python3 -m http.server 8000` — no install, no env vars, no API keys. Everything on screen works from the bundled demo data.

## Features

- **KPI strip** — channels, uploads today, blocked items, tokens expiring ≤2 days, views.
- **Today's schedule timeline** — every slot in WIB (Asia/Jakarta), past slots dimmed, live clock.
- **Token & health warnings** — OAuth tokens ranked by days-to-expiry with the exact next action; operational rules (e.g. Facebook uploads via Meta Business Suite only) surfaced where they matter.
- **Format experiments** — day counters with progress bars and the decision gate for each experiment (continue / pivot thresholds), so locked formats are not tinkered with mid-test.
- **Channel grid** — search + status filter, cadence, next episode, 7-day views sparkline, token health per channel.
- **Episode queue** — click a status pill to advance `queued → rendering → scheduled → live` (blocked items unblock to queued); persisted in `localStorage`.
- **Queue a new episode** — add channel/title/slot straight into today's schedule.
- **Daily report generator** — one click builds the end-of-day recap (uploads + warnings + experiments) ready to copy into chat.
- **7-day output chart** — aggregate views across all channels.

## Data

`data.js` contains a demo dataset modelled on the real operation (channel names, niches, cadences, slots, experiment gates). **No credentials, tokens, or private links** are included — only statuses and schedules, safe for a public repo.

## Tech

Vanilla HTML/CSS/JS. No frameworks, no build, runs anywhere — deliberately, so the dashboard is never the thing that breaks at 05:30 before the first upload slot.

## Roadmap

- Live YouTube Data API + Facebook Graph API status read-back (anti-double-post checks).
- Automatic consent-link dispatch when a token enters the ≤2-day window.
- Per-episode YT/FB link capture into the daily report.

## License

MIT — see [LICENSE](LICENSE).
