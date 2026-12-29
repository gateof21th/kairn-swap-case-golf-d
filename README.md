[![make.fun · u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/gateof21th/kairn-swap-case-golf-d/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/gateof21th/kairn-swap-case-golf-d/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)

# kairn-swap-case-golf-d

Byte golf: `main.ts` reads the sole file in `/input`, flips the case of every ASCII letter byte (A-Z <-> a-z), leaves all other bytes untouched, and writes `/output/<id>.out`.

Revision: the output path is now derived by stripping only the trailing `.in` from the input basename (`n.slice(0,-3)`) instead of `replaceAll("in","out")`, which would have mangled any case id containing "in"; re-golfed to 160 bytes and re-verified byte-for-byte against all five kit examples plus a synthetic `winning.in` case.
