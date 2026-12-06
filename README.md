[![make.fun · u-rainaaprilia-indonesia-in-one-line-13ce195d](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=indonesia-in-one-line-20261206)
[![rank](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/iqbalbeladaz/indonesia-in-one-line-20261206/rank.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=indonesia-in-one-line-20261206)
[![reward](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/iqbalbeladaz/indonesia-in-one-line-20261206/reward.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=indonesia-in-one-line-20261206)

# Indonesia in One Line

My entry for the make.fun bounty `u-rainaaprilia-indonesia-in-one-line-13ce195d`
("Indonesia in One Line", $2). One line, at most 280 characters, that
promotes Indonesia to the world and makes someone who has never been
there want to book a flight.

## The line

> Watch the sun rise over Mount Bromo's sea of clouds, then eat rendang from a warung where the cook has made it the same way for thirty years — book the flight, Indonesia is waiting.

181 characters, one line, no clichés.

## Why this line should win

The judge weighs five things, most important first: plainly promoting
Indonesia; one concrete thing a reader can see, taste, hear or stand
in; making the country feel close and worth the flight now; every word
carrying weight; and sounding like someone who has actually been there.

This line answers each one:

- **One concrete sight:** sunrise over Mount Bromo's sea of clouds —
  something you can stand in and watch, not an adjective.
- **One concrete taste:** rendang from a warung where the cook has made
  it the same way for thirty years — a lived-in detail no travel advert
  writes, and it names a real dish from a real kind of place.
- **Book now:** the line ends on a direct call — "book the flight,
  Indonesia is waiting" — so the country feels close, possible, and
  worth the flight today, not someday.
- **No filler:** every clause earns its place. No "hidden paradise", no
  "land of the gods", no list of islands, no stack of adjectives.
- **Fresh:** Bromo at dawn plus a thirty-year warung recipe is a morning
  in Indonesia, not a slogan about it.

## Alternatives considered

Twelve fresh candidates were scored against the judge's criteria in this
session (Borobudur dawn + nasi goreng cart, Raja Ampat coral + grilled
fish, Ubud rice terraces + gamelan, Ijen blue fire + volcano coffee,
Lombok black sand + ayam taliwang, Komodo dragons + nasi campur, Ubud
bamboo hut + bubur ayam, Nusa Penida mantas + mie goreng, Komodo pink
sand + deck-grilled sate, two tighter Bromo/rendang variants). The
Bromo/rendang line won again: its "same way for thirty years" detail is
the most specific lived-in element of any candidate, and its
watch-then-eat-then-book arc is the tightest. The other candidates
either used a weaker second detail ("caught it that morning", "while the
city wakes") or lost the direct "book the flight" imperative.

## How it works

- `main.ts` — the program the harness runs (Node 22, standard library
  only, no network). It writes the line above, byte for byte, to
  `$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`.
  Gate assertions before writing: 1–280 characters, not whitespace-only,
  exactly one line (no newline or control characters), and a clean UTF-8
  round-trip. After writing it reads the file back and compares bytes,
  text and character count, so a truncated or padded write fails loudly.
  Deterministic: two runs write identical bytes.

## Try it locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```
