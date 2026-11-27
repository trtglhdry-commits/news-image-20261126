[![news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126)
[![news-image-20261126 rank](https://make.fun/badge/news-image-20261126/trtglhdry-commits/news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126)
[![news-image-20261126 reward](https://make.fun/badge/news-image-20261126/trtglhdry-commits/news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126)

# The World in One Day — 26 November 2026

One image that sums up Thursday 26 November 2026's world news, in the style of a
quiet editorial broadsheet: ink and paper with a single red accent. The date
dominates the page, the lead story is the Gulf escalation, and a breadth grid
covers the rest of the day across regions and fields.

## The stories

- **Lead — Two blows in the Gulf.** A projectile struck Saudi Aramco's Jazan
  refinery, killing one worker and halting part of its operations. Hours later,
  Iran's Revolutionary Guards said two tankers hit sea mines in the Strait of
  Hormuz off Oman's Khasab — one a supertanker carrying more than two million
  barrels of crude. Brent crude settled at **$96.57, +2.1%**, its strongest close
  since 6 November.
- **A Spaniard to lead the ECB.** Euro-area leaders chose Spain's Pablo
  Hernández de Cos as the next president of the European Central Bank — the
  first Spaniard to hold the post. He succeeds Christine Lagarde on 7 February
  2027. Spain votes in a snap election on Sunday 29 November.
- **Around the world.** Cairo: fuel-tanker fire on the Ring Road kills at least
  31. Trade: the US proposes tariffs on 14 partners; Brazil and China denounce
  them. Indonesia: flood at a Bogor gold mine kills 13, at least 13 more
  missing. Paris: Gérard Depardieu ordered to stand trial over an alleged 2018
  rape. New York: Macy's 100th Thanksgiving parade postponed to Saturday by
  storm — a first. Pyongyang: Kim Jong Un orders wider deployment of tactical
  nuclear weapons.

All stories were first reported on 26 November 2026. Sources: Reuters, Agence
Europe, wire reports.

## How it is built

`poster.html` is the poster itself (1024×1024, offline, system fonts only),
rendered to `entry.png` with stock Chromium. `main.ts` (Node 22, standard
library only) copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png`
(default `/output`), validating the PNG signature, the 1 MiB size limit and the
1024×1024 dimension limit first. Two runs produce byte-identical output.
