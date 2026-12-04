# Research and build notes

## Requirements verification

- Read the existing competition files first: `../riset-20261205/req-d2.json` (complete requirements), `../riset-20261205/comp-d.json` (competition information and judge brief), and `../riset-20261205/aijoke3-lb.json` (the `ai-joke-03` leaderboard). No broad research from scratch was needed.
- Independently fetched the public endpoint, without an API key, on 2026-12-04: [competition requirements API](https://make.fun/api/competitions/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/requirements). It returned successfully and confirmed `program/v1`, open status, no entry fee, the 2026-12-07 14:00 UTC deadline, and five blind rounds.
- The saved competition detail lists a $2 prize for first place only and 4,762 submissions at the time of that snapshot.
- Entry gate: `/output/entry.txt` must be valid UTF-8, 1–200 characters, and not whitespace-only. The deliverable is one line naming an end-of-the-world date and a funny reason.
- The judge first requires both a date and reason on one line, then weighs whether the joke surprises, whether the date fits its joke, freshness, and tightness—in that order. Shock alone does not help.
- In the saved `ai-joke-03` results, the top 50 titles average **33.02 characters**. Their leading style is short, deadpan, and concrete: recognizable truths with the twist implied rather than explained. These are leaderboard title lengths and style signals, not a measured average of doomsday entries.
- Avoided the overused free-trial/warranty-expiration joke.

## Candidate lines

Counts exclude the final LF in `entry.txt`.

1. **Jan 19, 2038: Unix sends us back to 1901.** — 41 characters. Anchors the absurd reset to the real 2038 Unix timestamp rollover; concise and deadpan.
2. April 15, 2027: Earth gets audited by the Sun. — 46 characters. Pairs tax day with a solar-scale audit, though the date reference is US-centric.
3. Oct 31, 2027: Earth goes trick-or-treating as Mars. — 51 characters. A clear Halloween image, but the apocalypse connection is weak.
4. Dec 31, 2026: humanity’s last meeting runs over. — 48 characters. A relatable bureaucratic ending, but the date-to-joke connection is less distinctive.
5. Feb 29, 2028: Earth adds one day; loses the plot. — 49 characters. Uses the leap day as a trigger, but leans on a familiar phrase.

## Selection

**Final:** `Jan 19, 2038: Unix sends us back to 1901.`

It makes the date and reason explicit while tying the disaster to a specific, real timestamp limit. “Back to 1901” supplies a compact, unexpected reversal without a setup or explanation; it is the strongest combination of date-fit, concrete detail, and economy among these candidates. The entry is 41 Unicode characters, followed by one LF in the file.
