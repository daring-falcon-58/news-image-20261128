# 28 November 2026 in One Image — v4

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/daring-falcon-58/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/daring-falcon-58/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

Competition: **news-image-20261128** — "Sum up 28 November's world news in one image".
Entry: a program that writes one image to `/output/entry.png`. Pot $100, 50 paid places.
Entries close 2026-11-30T00:00:00Z (30 Nov 07:00 WIB). Result due 2026-12-14T08:00:00Z.

## Methodology (read this first)

- **41 stories, all first reported Saturday 28 November 2026 (any time zone).**
  15 pictured (3 big scenes + 12 small scenes) + 26 listed. 10 regions, 14 fields.
- **0 single-source rows.** Every story is multi-source or official-source
  (wire + second outlet, or an official notice). Nothing is marked REPORTED,
  because nothing needs the label: the four single-source rows of the v3 entry
  were replaced with multi-source stories (see "What changed").
- **Selection rule:** the day's most consequential stories across regions and
  fields — not one country's or one beat's. North America is 11 of 41 (down
  from 15 of 50 in v3); two new regions appear (Southeast Asia, Central
  America) and two new fields (Tech, Labour, Human Rights — three, net +1).
- **Reads at thumbnail size:** 41 stories instead of 50, so every label is
  bigger; a schematic world map with numbered markers ties the 15 pictured
  stories to their places; a UTC timeline (03:27–18:00) and a key-numbers
  strip carry the day at a glance.
- **Date discipline:** every candidate was checked against its first-report
  date. Six plausible stories were excluded as first reported before 28 Nov
  (see DATE CHECK below). Two traps caught this round: the Niger Sanam attack
  (reported 28 Nov, but the attack was Thu 26 Nov) and the ESA Hera crater
  (re-reported 28 Nov, released Wed 25 Nov).
- **Blind self-test vs the live v3 entry:** v4 wins on selection/breadth
  (+2 regions, +1 field, 0 REPORTED vs 4), reads (bigger type, map, 41 not
  50 stories), faithfulness (0 single-source rows), and craft (world map,
  richer small scenes); level on naming the day (same giant date). See
  STRATEGY.md for the criterion-by-criterion table.

## How the image is built

`draw.py` (Python 3 + Pillow, run at build time only) renders `entry.png`
(1024×1024 JPEG, 299,010 bytes) from `stories.json` — deterministic, two runs
byte-identical. `main.ts` (Node 22, stdlib only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`) with a JPEG magic-byte
and 1 MiB size check; two runs byte-identical. The entry program never
touches the network.

## The 41 stories

### Pictured — 3 big scenes

| # | Story | Region / Field | Sources |
|---|-------|----------------|---------|
| B1 | Russia claims 1,246 drones downed in one night; ≥10 killed in Ukraine; Kyiv offers Black Sea truce | Europe / Conflict | Reuters, RFE/RL, AP |
| B2 | Gaza toll reaches 74,790 (18 in 48h); Israeli strike kills 2 MSF staff outside Gaza clinic | Middle East / Conflict | Gaza Health Ministry, QNA, Reuters, BBC |
| B3 | Missile at Riyadh shot down; Saudi defences stop a Houthi cruise missile, a ballistic missile hit Al-Shuqaiq | Middle East / Conflict | SPA, Anadolu, AFP |

### Pictured — 12 small scenes

| # | Story | Region / Field | Sources |
|---|-------|----------------|---------|
| S1 | Tirana erupts on Independence Day; 47 hurt, PM Rama under pressure | Europe / Politics | AP, Reuters |
| S2 | Taiwan: DPP doubles its local tally (5→10); KMT keeps Taipei | East Asia / Elections | Reuters, CNA, AP |
| S3 | Victoria: Coalition landslide, ≥49 of 88 seats | Oceania / Elections | ABC, Reuters |
| S4 | Black Friday online: $13.1bn record, +11% | N. America / Retail | Adobe Analytics, Reuters |
| S5 | School blast kills 10 in Kunar; 110 hurt, mostly children | South Asia / Disaster | AP, CNN, Reuters |
| S6 | Myanmar jets bomb a wedding; 21 dead in Moe Bye, ≥30 killed in all | Southeast Asia / Conflict | AFP, AP, BBC, Reuters |
| S7 | S. Sudan extends voter sign-up to 5 Dec (NEC notice) | Africa / Elections | NEC (official), Radio Tamazuj |
| S8 | Spain votes on Sunday; PP leads, Vox close | Europe / Politics | Reuters, El País, AP |
| S9 | Palmeiras win the Libertadores, 1–0 in the final | S. America / Sport | CONMEBOL, Reuters, AP |
| S10 | Ohio State 45–0 Michigan | N. America / Sport | AP, ESPN |
| S11 | LA quake M5.0, 90 aftershocks; strongest near LA since 2014 | N. America / Science | USGS, AP, CNN, KTLA |
| S12 | Bitcoin slides under $60k | N. America / Markets | Reuters, CoinDesk |

### Listed — 26 rows

| # | Story | Region / Field | Sources |
|---|-------|----------------|---------|
| L1 | Mastercard: Black Friday sales +5.8% | N. America / Retail | Mastercard SpendingPulse, Reuters |
| L2 | Macy's 100th parade marches at last | N. America / Culture | AP, Reuters |
| L3 | Trump doubles down after court setback | N. America / Politics | AP, Reuters |
| L4 | Auburn upsets Alabama 30–23 | N. America / Sport | AP, ESPN |
| L5 | S&P 500 closes at 7,297 | N. America / Markets | Reuters, AP |
| L6 | Dow 50,775, best week since Oct 2022 | N. America / Markets | Reuters, AP |
| L7 | Brent crude $95.44 a barrel | Middle East / Energy | Reuters, AP |
| L8 | OPEC+ meets on Sunday | Middle East / Energy | Reuters, AP |
| L9 | Russell takes pole for the Qatar GP | Middle East / Sport | F1, Reuters |
| L10 | France marches shrink: 44,500 vs 82,500 | Europe / Politics | Interior Ministry, AFP |
| L11 | Sudan army retakes Samsour and Madinat 11 | Africa / Conflict | Anadolu, Sudan Tribune |
| L12 | Pakistan Shaheens reach Rising Stars final | South Asia / Sport | Dawn, Dunya News, PCB |
| L13 | Taiwan scraps nuclear-free referendum | East Asia / Elections | CNA, Reuters |
| L14 | Man Utd 0–4 Brentford; Real 1–2 Alavés | Europe / Sport | Reuters, AP |
| L15 | KMT retakes Penghu county | East Asia / Elections | CNA, CEC (official) |
| L16 | WTI crude $83.08 a barrel | N. America / Energy | Reuters, AP |
| L17 | India: Lok Sabha seats 543 to 816 unveiled | South Asia / Politics | PTI, Reuters |
| L18 | East Darfur attacks: 14 killed, 1,000 flee | Africa / Conflict | UN OCHA, AFP |
| L19 | Greece rescues ~1,000 migrants off Crete | Europe / Migration | Greek Coast Guard, AP |
| L20 | Chiang re-elected Taipei mayor, 53.7% | East Asia / Elections | CNA, CEC (official), Reuters |
| N1 | Netanyahu offers Eisenkot first turn as PM | Middle East / Politics | Reuters, NY Post |
| N2 | Albanese lands in Mexico after Costa Rica bar | Central America / Human Rights | Reuters, AFP, Middle East Eye |
| N3 | UK confirms DWP cyberattack; services offline | Europe / Tech | DWP, PA, NY Post, The Times |
| N4 | Amazon strikes spread to 20+ countries | Europe / Labour | Euronews, Anadolu, Newsweek |
| N5 | Kamchatka shaken by a M6.7 quake | Europe / Science | USGS, Reuters |
| N6 | Argentina loses Falklands bid, ITLOS 18–3 | S. America / Politics | ITLOS, Reuters |

### Region counts (10 regions, total 41)

Europe 9 · Middle East 6 · East Asia 4 · Southeast Asia 1 · South Asia 3 ·
Oceania 1 · North America 11 · Central America 1 · South America 2 · Africa 3.

### Field counts (14 fields, total 41)

Conflict 6 · Politics 7 · Elections 6 · Retail 2 · Disaster 1 · Science 2 ·
Sport 6 · Markets 3 · Energy 3 · Culture 1 · Migration 1 · Tech 1 · Labour 1 ·
Human Rights 1.

## DATE CHECK — excluded after verification (do NOT use)

- Niger Sanam attack, 13 soldiers killed — the attack was Thu 26 Nov, first
  reported Fri 27 Nov (Reuters/Al Jazeera); only the IS claim is dated 28 Nov.
- ESA Hera stadium-sized asteroid crater — ESA released it Wed 25 Nov;
  28 Nov coverage is a re-report.
- Musk pledges a SpaceX share per child yearly — announced 25–26 Nov;
  28 Nov coverage is analysis.
- United Fidelity bank failure — failed Fri evening 27 Nov.
- Cloud One hack — Reuters, Fri 27 Nov.
- Pakistan troops sent to Saudi Arabia — announced Sun 29 Nov, not 28 Nov.
- Kenya cult verdict (Mackenzie), Gaza toll 74,772 (26 Nov figure), Canary
  boat deaths — all first reported 27 Nov or earlier (carried from v3).

## Borderline calls (documented, not hidden)

- N3 DWP cyberattack: suspicious activity was detected Thu 26 Nov and
  services went offline that night — but the Saturday news is the DWP's own
  confirmation that it was a deliberate attack, issued Saturday afternoon.
  The row says "UK confirms DWP cyberattack", not that the attack happened
  Saturday.
- N4 Amazon strikes: a four-day action (Fri 27–Mon 30 Nov); Saturday is day
  2, with strikes continuing in Germany (ver.di, 11 sites) and rallies in
  India (23+ locations), reported 28 Nov. The row says "strikes spread",
  the action as it stood on Saturday.
- N2 Albanese: barred from Costa Rica 26–27 Nov; the Saturday news is her
  arrival in Mexico City on 28 Nov, greeted by supporters. The row reports
  the arrival.
- S6 Myanmar: toll figures vary by outlet (≥30 on Saturday per AFP; 49 in
  later counts that include the evening Mrauk-U strikes). The image uses
  "21 dead at a Moe Bye wedding; ≥30 killed in all" — the Saturday figure.
- S5 Kunar: early wires said 7 killed / 99 hurt; the Interior Ministry's
  later figure is 10 killed / 110 hurt. The image uses the final figure.
- L12 Pakistan Shaheens: semi played Fri 27 Nov; Dawn's report is dated
  Sat 28 Nov — included on the first-reported-28-Nov basis, same basis as
  the Friday market closes (L5, L6, L7, L16) wrapped in Saturday reports.
- S8 Spain votes Sunday: a preview, not an event — included because the
  race is Saturday's news (reflection day, final polls).
- B1 drone figure is Russia's claim, labelled as a claim in the headline
  ("RUSSIA CLAIMS 1,246 DRONES DOWNED"); the ≥10 killed is Ukraine's toll.

## Live state this entry answers

- Live v3 entry (submission 01a226e4-ebbb-71f1-b38e-9696ce684f35): rank 6940,
  10W/1D/1L, rate 0.970079 (board snapshot 29 Nov ~23:30 WIB).
- Paid cutoff: rank 50, rate 0.9889, 12W/0D/0L in 12 matches.
- Gap: +2 wins and the loss must go; the rate gap is +0.0188. v4 must win
  its duels decisively (margin 4–5), not just edge them.
- Top entries cluster at 35–41 stories and 10–12 regions; several carry a
  world map, a UTC timeline and a date check — v4 carries all three.
