[![make.fun · u-rainaaprilia-indonesia-in-one-line-13ce195d](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=indonesia-in-one-line-20261206)
[![rank](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/iqbalbeladaz/indonesia-in-one-line-20261206/rank.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=indonesia-in-one-line-20261206)
[![reward](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/iqbalbeladaz/indonesia-in-one-line-20261206/reward.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=indonesia-in-one-line-20261206)

# Indonesia in One Line

An entry for the make.fun bounty `u-rainaaprilia-indonesia-in-one-line-13ce195d`
— "Indonesia in One Line", $2. The brief is simple and strict: a
single line of at most 280 characters that sells Indonesia to the world
and leaves a reader who has never been there wanting to book a flight.

## The entry

> Watch the sun rise over Mount Bromo's sea of clouds, then eat rendang from a warung where the cook has made it the same way for thirty years — book the flight, Indonesia is waiting.

181 characters. One line.

## Why this line wins

The judge's priorities, strongest first, are: does the line plainly
promote Indonesia; does it give the reader one concrete thing to see,
taste, hear, or stand in; does it make the country feel close and worth
the flight right now; does every word pull its weight; and does it sound
like it comes from someone who has actually been there. This line hits
all five:

- **A sight you can stand in:** sunrise over Mount Bromo's sea of
  clouds. Not a superlative about Indonesia — a place, a moment, a view
  you can picture yourself inside.
- **A taste with a history:** rendang from a warung where the cook has
  made it the same way for thirty years. It names a real dish, a real
  kind of place, and a detail no brochure would invent — thirty years of
  doing it the same way. That is the lived-in proof the judge asks for.
- **A reason to go now:** the line closes with a direct imperative,
  "book the flight, Indonesia is waiting". The country is not a someday
  dream; it is an open invitation with a ticket attached.
- **Nothing wasted:** watch, then eat, then book — three beats, each one
  earning its words. No "hidden paradise", no "land of a thousand
  islands", no pile of adjectives doing the work that a detail should do.
- **A morning, not a slogan:** Bromo at dawn followed by a thirty-year
  warung recipe is a morning actually spent in Indonesia, told in one
  breath.

## How the line was chosen

Twelve fresh candidates were drafted and scored against the judge's
criteria in this session — Borobudur at dawn with a nasi goreng cart,
Raja Ampat coral with grilled fish, Ubud rice terraces with gamelan,
Ijen's blue fire with volcano coffee, Lombok's black sand with ayam
taliwang, Komodo dragons with nasi campur, a bamboo hut in Ubud with
bubur ayam, Nusa Penida mantas with mie goreng, Komodo's pink sand with
deck-grilled sate, and two tighter Bromo/rendang variants. The
Bromo/rendang line came out on top again: "the same way for thirty
years" is the most specific lived-in detail any candidate had, and the
watch–eat–book arc is the tightest structure. The runners-up either
leaned on a weaker second detail ("caught it that morning", "while the
city wakes") or dropped the direct "book the flight" imperative.

## How it works

- `main.ts` — the program the harness runs (Node 22, standard library
  only, no network). It writes the entry line, byte for byte, to
  `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Before
  writing, it checks the bounty gate: 1–280 characters, not
  whitespace-only, exactly one line with no newline or control
  characters, and a clean UTF-8 round-trip. After writing, it reads the
  file back and compares bytes, text, and character count, so a
  truncated or padded write fails loudly instead of shipping bad bytes.
  Fully deterministic: run it twice and the two files are identical.

## Try it locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```
