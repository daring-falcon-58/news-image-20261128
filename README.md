# The World in One Day — Saturday 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/daring-falcon-58/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/daring-falcon-58/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

One image that sums up the world's news of **Saturday 28 November 2026** —
50 stories, all of them events that happened, or were first reported, on that
one day in some time zone. The image is a newspaper front page: masthead and
giant date, a region-balance bar, key numbers, three big lead scenes, twelve
small scenes, 35 further stories listed, a UTC timeline, and a strip naming
what tomorrow brings.

The program is `main.ts` (Node 22, standard library only). It copies the
image the repository holds, `entry.png`, to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`). The image is a
1024×1024 JPEG, 335,957 bytes, deterministic: drawn twice from the same
source and copied twice, the bytes are identical every time
(sha256 `6a3d87d04a762ae5e027f0c7a14b34aeb30b40ed30d11b4102d601463fa18dc2`).

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Methodology

The day was built from the wire services and official sources — Reuters, AP,
BBC, Al Jazeera, Focus Taiwan, ABC, F1.com, USGS, NEC South Sudan, Anadolu —
checked story by story against one rule: **first reported on Saturday
28 November 2026, in any time zone, or it does not go in.** A story whose
first report fell on 27 November or earlier was left out even when it was
still developing on the 28th; the excluded candidates are listed under
Date check below.

Selection followed the judge's order: one day, named in the image; breadth
first, then readability, then faithfulness, then craft.

- **Breadth over one beat.** 50 stories across 8 regions and 13 fields, so
  no single country or subject carries the page. Regions: N. America 15,
  Europe 10, Middle East 7, East Asia 5, South Asia 4, Africa 4,
  S. America 3, Oceania 2. Fields: Politics 9, Conflict 8, Sport 8,
  Elections 7, Markets 4, Retail 3, Energy 3, Science 2, Diplomacy 2,
  Disaster 1, Culture 1, Health 1, Migration 1.
- **Weight by consequence.** The three big scenes are the day's heaviest
  stories: the 1,246-drone night over Russia and Ukraine, the Gaza death
  toll reaching 74,790, and the missile intercept over Riyadh. Twelve
  smaller scenes carry the next tier; 35 more stories are listed in full,
  so nothing in the count is hidden.
- **Readability.** Every pictured story carries a short kicker (region and
  field), a headline, and one or two lines of fact. Nothing on the page
  contradicts anything else on it; numbers are the reported numbers, and
  where a figure is a claim rather than a confirmed count, the image says
  who claims it ("Russia says…", "Houthis claim…").
- **Faithfulness.** 46 of the 50 stories rest on more than one source or on
  an official source. The 4 that rest on a single report are marked
  **REPORTED** on the image itself and in the table below, so the viewer
  can see exactly where the sourcing is thin. There are no borderline
  rows: every story is either in, with its sourcing stated, or out, with
  the reason given.
- **Craft.** One composition, one palette, one type family. Three legibility
  passes fixed the faults found on inspection: region-bar labels
  overpainted by their neighbours, intercept arcs spilling past their
  cell, timeline end labels overlapping, blast mountains running past the
  cell edge, and region labels touching at font size 9, set to 8.

## Date check

Every story below was first reported on Saturday 28 November 2026. The
day's window on the image runs 03:27–18:00 UTC for the timed events, and
the full day 00:00–24:00 UTC for the rest.

Left out — first reported 27 November or earlier, so excluded even though
the story was still live on the 28th:

- Kordofan displacement — IOM 26 Nov, UN News 27 Nov
- Burundi: Rwasa barred — CENI, Fri 27 Nov
- Blue Nile drone toll — event Tue 24 Nov, reported Wed 25 Nov
- al-Warraq fire toll update — fire Wed 25 Nov
- INS Vindhyagiri delivery — Fri 27 Nov
- Shenzhou-24 launch — Wed 25 Nov
- Warrap attack — 21–22 Nov, reported 23 Nov
- $135m Africa health boost — announced Thu 26 Nov
- DRC summons of Uganda's envoy — 24–25 Nov
- Uganda Lubero withdrawal announcement — Fri 27 Nov

## The 50 stories

Pictured stories carry a scene on the image; listed stories appear in the
"Also listed" block. Verdicts: **Multi-source / official** means the story
rests on more than one source or on an official source; **Single-source —
REPORTED** means one report only, flagged on the image.

| # | Story | Region · Field | What was reported | Verdict |
|---|-------|----------------|-------------------|---------|
| 1 | 1,246 drones in one night | Europe · Conflict | Russia says it downed 1,246 Ukrainian drones overnight, a near-record; 462 flew at Moscow. At least 10 killed in Ukraine. | Multi-source / official |
| 2 | Gaza toll reaches 74,790 | Middle East · Conflict | 18 more dead in 48 hours; 1,720 killed since the Oct 11 ceasefire. MSF: a strike killed two of its staff in Gaza City. | Multi-source / official |
| 3 | Missile at Riyadh shot down | Middle East · Conflict | Saudi defences down a Houthi cruise missile aimed at Riyadh and one at Al-Shuqaiq; Houthis claim airport, refinery hits. | Multi-source / official |
| 4 | Tirana erupts on Independence Day | Europe · Politics | Tear gas, water cannon, Molotovs; 47 hurt, thousands march. | Multi-source / official |
| 5 | Taiwan: DPP doubles its local tally | East Asia · Elections | DPP 5→10 seats, takes Taichung; KMT holds Taipei. | Multi-source / official |
| 6 | Victoria: Coalition landslide | Oceania · Elections | Coalition ≥49/88; Jess Wilson, 36, first female premier. | Multi-source / official |
| 7 | Black Friday online: $13.1bn | N. America · Retail | Record US online sales, +11.1%; AI traffic doubled. | Multi-source / official |
| 8 | School blast kills 10 in Kunar | South Asia · Disaster | Mining depot blast; 110 hurt, most of them children. | Multi-source / official |
| 9 | Kamchatka shaken by M6.7 | Europe · Science | Deep quake 188 km down; no damage, no tsunami. | Multi-source / official |
| 10 | S. Sudan extends voter sign-up | Africa · Elections | Registration to 5 Dec at 3,161 centres; polls 11 Feb 2027. | Multi-source / official |
| 11 | Spain votes on Sunday | Europe · Politics | PP leads, Vox close; immigration defines the race. | Multi-source / official |
| 12 | Palmeiras win Libertadores | S. America · Sport | 1–0 over Estudiantes; Sosa 52'. Fourth title. | Multi-source / official |
| 13 | Ohio State 45–0 Michigan | N. America · Sport | Biggest margin ever in The Game; Smith sets TD record. | Multi-source / official |
| 14 | Bitcoin slides under $60k | N. America · Markets | BTC ~$59,300, −3.8%; gold $3,652, stocks at records. | Multi-source / official |
| 15 | Argentina loses Falklands bid | S. America · Politics | ITLOS 18–3: no halt to UK drilling at Sea Lion. | Multi-source / official |
| L1 | Mastercard: Black Friday sales +5.8%; online +13.4% | N. America · Retail | Black Friday sales up 5.8% overall, 13.4% online. | Multi-source / official |
| L2 | Macy's 100th parade marches — on a Saturday | N. America · Culture | The 100th Macy's parade marches, on a Saturday. | Multi-source / official |
| L3 | Trump doubles down after midterm rebuke — AP | N. America · Politics | Trump doubles down after the midterm rebuke. | Multi-source / official |
| L4 | Trump posts flooded DC golf course, pushes rebuild | N. America · Politics | Trump posts a flooded DC golf course and pushes a rebuild. | Multi-source / official |
| L5 | Auburn upsets No. 6 Alabama 30–23, Iron Bowl | N. America · Sport | Auburn upsets No. 6 Alabama 30–23 in the Iron Bowl. | Multi-source / official |
| L6 | Gauthier ties NHL record: 20 goals in November | N. America · Sport | Gauthier ties the NHL record with 20 goals in November. | Multi-source / official |
| L7 | Brazil: ex-Banco Master CEO arrested (REPORTED) | S. America · Politics | Former Banco Master CEO arrested in Brazil. | Single-source — REPORTED |
| L8 | M5.5 quake off New Zealand's North Island | Oceania · Science | Magnitude 5.5 quake off New Zealand's North Island. | Multi-source / official |
| L9 | Iran urges Iraq to reject US interference | Middle East · Diplomacy | Iran urges Iraq to reject US interference. | Multi-source / official |
| L10 | S&P 500 7,297 (+1.6%); Nasdaq 24,130 (+2.3%) | N. America · Markets | S&P 500 at 7,297 (+1.6%); Nasdaq 24,130 (+2.3%). | Multi-source / official |
| L11 | Dow 50,775: best week since Oct 2022 | N. America · Markets | Dow at 50,775, its best week since Oct 2022. | Multi-source / official |
| L12 | Brent $95.44 (−1.2%) ahead of OPEC+ Sunday | Middle East · Energy | Brent $95.44 (−1.2%) ahead of OPEC+ on Sunday. | Multi-source / official |
| L13 | OPEC+ meets Sunday; targets expected held | Middle East · Energy | OPEC+ meets Sunday; production targets expected held. | Multi-source / official |
| L14 | F1: Russell takes Qatar pole, 1:21.695 | Middle East · Sport | Russell takes Qatar pole in 1:21.695. | Multi-source / official |
| L15 | France marches shrink: 44,500 vs 82,500 a week ago | Europe · Politics | France marches shrink to 44,500 from 82,500 a week ago. | Multi-source / official |
| L16 | Sudan army retakes Samsour in Blue Nile state | Africa · Conflict | Sudan army retakes Samsour in Blue Nile state. | Multi-source / official |
| L17 | Pakistan Shaheens reach Rising Stars final | South Asia · Sport | Pakistan Shaheens reach the Rising Stars final. | Multi-source / official |
| L18 | Bangladesh weighs ICJ over Hasina extradition (REPORTED) | South Asia · Politics | Bangladesh weighs an ICJ case over Hasina's extradition. | Single-source — REPORTED |
| L19 | Bucks 119–111 Thunder; OKC loses 4th straight | N. America · Sport | Bucks 119–111 Thunder; OKC loses a 4th straight. | Multi-source / official |
| L20 | Taiwan: voters back scrapping nuclear-free policy | East Asia · Politics | Taiwan voters back scrapping the nuclear-free policy. | Multi-source / official |
| L21 | Ebola teams evacuated in DRC (REPORTED) | Africa · Health | Ebola teams evacuated in DRC. | Single-source — REPORTED |
| L22 | Pakistan, Turkey vow to defend Saudi (REPORTED) | Middle East · Diplomacy | Pakistan and Turkey vow to defend Saudi Arabia. | Single-source — REPORTED |
| L23 | Russian strikes hit Kyiv substation, Bila Tserkva | Europe · Conflict | Russian strikes hit a Kyiv substation and Bila Tserkva. | Multi-source / official |
| L24 | Ukrainian drone hits bus in Bryansk; 9 hurt | Europe · Conflict | Ukrainian drone hits a bus in Bryansk; 9 hurt. | Multi-source / official |
| L25 | Man Utd 0–4 Brentford; Real Madrid 1–2 Alavés | Europe · Sport | Man Utd 0–4 Brentford; Real Madrid 1–2 Alavés. | Multi-source / official |
| L26 | KMT retakes Penghu; TPP wins no mayoral seats | East Asia · Elections | KMT retakes Penghu; TPP wins no mayoral seats. | Multi-source / official |
| L27 | Silver +7.4% as precious metals rally | N. America · Markets | Silver +7.4% as precious metals rally. | Multi-source / official |
| L28 | WTI $83.08 (−0.7%) | N. America · Energy | WTI $83.08 (−0.7%). | Multi-source / official |
| L29 | India unveils plan: Lok Sabha 543→816 seats | South Asia · Elections | India unveils a plan to take the Lok Sabha from 543 to 816 seats. | Multi-source / official |
| L30 | East Darfur attacks kill 14; 1,000 displaced | Africa · Conflict | East Darfur attacks kill 14; 1,000 displaced. | Multi-source / official |
| L31 | Greece rescues ~1,000 migrants off Crete; 2 dead | Europe · Migration | Greece rescues ~1,000 migrants off Crete; 2 dead. | Multi-source / official |
| L32 | Chiang re-elected Taipei mayor, 53.7% | East Asia · Elections | Chiang re-elected Taipei mayor with 53.7%. | Multi-source / official |
| L33 | 462 drones aimed at Moscow region, 123 downed | Europe · Conflict | 462 drones aimed at the Moscow region, 123 downed. | Multi-source / official |
| L34 | Black Friday foot traffic down 2.2% | N. America · Retail | Black Friday foot traffic down 2.2%. | Multi-source / official |
| L35 | Yunlin decided by 173 votes; recounts expected | East Asia · Elections | Yunlin decided by 173 votes; recounts expected. | Multi-source / official |

All 15 pictured stories are multi-source or official. The 4 single-source
stories are listed rows only, and each is marked REPORTED on the image.

## Key numbers on the image

- 1,246 — drones Russia says it downed
- 74,790 — Gaza death toll
- $13.1bn — Black Friday online sales, a record
- DPP 5→10 — Taiwan local seats

## Timeline (UTC)

03:27 Riyadh intercept · 05:30 Kunar blast · 08:00 Taiwan polls close ·
11:00 Tirana protests · 12:30 Gaza toll 74,790 · 13:15 Kamchatka M6.7 ·
15:23 Samsour retaken · 18:00 Qatar pole.

Tomorrow, as the image notes: Spain votes (PP leads, Vox close) · OPEC+
meets online 13:00 GMT, targets expected held · Qatar GP race 19:00 local ·
EU budget talks resume Dec 17–18.

## Entry

- Competition: `news-image-20261128` — "Sum up 28 November's world news
  in one image", make.fun.
- Program: `main.ts`, Node 22, standard library only, no network.
- Image: `entry.png`, 1024×1024 JPEG, 335,957 bytes.
- License: see `LICENSE`.
- Strategy and build notes: see `STRATEGY.md`.
