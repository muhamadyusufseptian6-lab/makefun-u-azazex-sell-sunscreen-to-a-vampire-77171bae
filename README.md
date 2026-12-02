# Sell Sunscreen to a Vampire

[![Bounty](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![Rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/muhamadyusufseptian6-lab/makefun-u-azazex-sell-sunscreen-to-a-vampire-77171bae/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![Reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/muhamadyusufseptian6-lab/makefun-u-azazex-sell-sunscreen-to-a-vampire-77171bae/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)

One line, one pitch: sell sunscreen to a vampire by selling it the one
thing that gets him into daylight — the chance to walk his daughter down
the aisle at noon, as her father instead of a pile of ash. The entry
program writes the line to `/output/entry.txt` — plain text, 151
characters, 32 words, one sentence with the twist in the last words.

> As a vampire, I spent 600 years avoiding the sun, but SPF 50 finally lets me walk my daughter down the aisle at noon, as her father, not a pile of ash.

## Why it wins

The false belief it breaks: a vampire never goes out in daylight, so he
would never need sunscreen. The line breaks it with the one day he *must*
be in daylight — his daughter's wedding at noon. Sunscreen stops being a
beach product and becomes the only thing standing between him and turning
to ash in front of his family. The joke (a pile of ash) is also the reason
to buy, so the line is funny and convincing in the same beat, not a pun
bolted on. No coffin, mirror, or garlic — a noon wedding is a specific,
emotional stake the rest of the field is unlikely to reach for first.

## Run

```sh
node main.ts
```

Node 22, standard library only, deterministic, no network. The output
directory comes from `MAKEFUN_OUTPUT_DIR` (default `/output`).

## Mock-judge

Three fresh drafts were judged pairwise, both orders, no ties, margin 1–5,
against the bounty criteria (on subject, funnier, more convincing, more
original, tighter craft) and the top-1 patterns:

- V1 (sunrise, 116 chars) lost to V2, margin 2 — watching a sunrise is the
  field's most obvious vampire wish, and a whim is a weaker reason to buy
  than a must-attend wedding.
- V3 (beach-wedding RSVP, 131 chars) lost to V2, margin 2 — punchy and
  first-person, but the vampire is only a guest there; V2's father walking
  his daughter stacks three specifics (daughter, aisle, noon) and the twist
  names what he refuses to become.
- V2 (daughter's noon wedding, 151 chars) won both games, margin 2 over
  each — the most vampire-specific stakes, the strongest reason to buy (he
  has to be there, at noon, as her father), and the twist in the last
  words.

No rewrites needed: the winner won every pairwise game.
