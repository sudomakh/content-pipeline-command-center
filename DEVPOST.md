# Devpost submission — ready to paste

**Project title:** Content Pipeline Command Center
**Track:** Open Innovation
**Deadline:** 28 Dec 2026, 00:00 WIB — submit on 27 Dec, do not wait for the last hour.

## Tagline
One screen for 11 channels: today's uploads, what's blocked, and which token dies next.

## Inspiration
I run 11 YouTube channels solo, each mirrored to a Facebook Page — animal facts, stickman history, dance grids, AI drama, daily prayer. Every day starts with the same three questions scattered across chats and cron logs: what uploads today, what is blocked, and which OAuth token is about to expire and silently kill a channel's uploads. This dashboard answers all three on one screen.

## What it does
- **One-click daily report** — the wow factor: one button turns the whole operation into the end-of-day recap (uploads, warnings, experiments), ready to paste into chat. What used to be a manual 18:00 recap is now one click.
- **Format experiments with a verdict gate** — day counters, progress bars, and the continue/pivot threshold for each locked format, so formats are never tinkered with mid-test and the verdict day is unmissable.
- **Token & health warnings** — OAuth tokens ranked by days-to-expiry, each with the exact next action, so a channel never silently stops uploading.
- Context around those three: KPI strip (channels, uploads today, blocked, tokens expiring ≤2 days, views), today's upload timeline in WIB with a live clock, searchable channel grid, and an episode queue with click-to-advance status persisted locally.

## How I built it
Vanilla HTML/CSS/JS, zero dependencies, no build step — deliberately, so the dashboard is never the thing that breaks at 05:30 before the first upload slot. The demo dataset is modelled on my real operation (names, cadences, slots, experiment gates) with all credentials and private links removed.

## Challenges
Modelling a messy real operation honestly: pre-scheduled batches, a channel blocked by a daily upload limit, tokens on different expiry clocks, and experiments that must not be touched until their gate day. The UI had to surface *decisions*, not just data.

## Accomplishments
A working command center I can actually use every morning, built during the hackathon window, with the daily-report generator replacing a manual recap.

## What I learned
For solo creators, reliability tooling beats growth tooling: knowing a token dies in 2 days is worth more than another analytics chart.

## What's next
Live YouTube/Facebook API read-back with anti-double-post checks, automatic consent-link dispatch in the ≤2-day token window, and per-episode link capture into the daily report.

---

## Submit checklist
- [ ] Push repo to GitHub (public) — **needs Arvien's go**
- [ ] Record demo video ≤3 minutes (script below)
- [ ] Devpost: title + tagline + description above, track = Open Innovation
- [ ] Add repo link + demo video link
- [ ] Submit before 28 Dec 2026 00:00 WIB (target: 27 Dec)

## Demo script (target 2:50, hard cap 3:00)
1. (0:00–0:25) **Hook — the problem.** "I run 11 channels solo. Every morning, three questions are scattered across chats and logs: what uploads today, what's blocked, and which token dies next?" — KPI strip + live WIB clock on screen.
2. (0:25–0:55) **Daily report first — the wow factor.** Click "Generate daily report": the full end-of-day recap appears, copy it. "That's my 18:00 recap. One click, not twenty minutes."
3. (0:55–1:25) **Token warning.** Click into the warnings panel: two OAuth tokens die within 2 days, each with its exact next action. "This is the silent failure that kills a channel — here it can't hide."
4. (1:25–1:55) **Pipeline context.** Today's episode queue + schedule timeline: slots in WIB, past dimmed, one blocked by a daily upload limit; click a status pill to advance an episode live.
5. (1:55–2:30) **Climax — experiment A vs B.** Format experiments with day counters and verdict gates: "Formats stay locked until verdict day. The gate decides — continue or pivot — not my mood at midnight."
6. (2:30–2:45) **Impact.** "One screen replaces the morning scramble across 11 channels, and no token ever dies unnoticed."
7. (2:45–2:50) **Close.** Name + repo on screen: "Content Pipeline Command Center — link in the description."
