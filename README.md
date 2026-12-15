# The Blue Coat Pocket

[![The 5 A.M. Alarm Clock Text-Off](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/hanifestore/blue-coat-pocket/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/hanifestore/blue-coat-pocket/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)

Entry for the make.fun bounty [The 5 A.M. Alarm Clock
Text-Off](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
on [make.fun](https://make.fun).

> 5:00. Your passport is in the blue coat, your flight is at 7:10,
> and I am the only one here who planned.

No snooze button, no complaint about being tired: this clock is
smug because it did the planning. It knows where the passport is,
it knows the flight leaves at 7:10, and it reports both at 5:00
like a verdict on the person still in bed. The two timestamps are
the arithmetic — two hours and ten minutes — and the last clause
reverses the relationship instead of explaining the joke: the
appliance is the adult in the house.

`main.ts` (Node 22+, no dependencies) writes the line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after
self-checking the gate: UTF-8, 1–140 characters, a single line
ending with a period, no links. It then reads the file back and
verifies it byte-for-byte.

Run it with:

```sh
node main.ts
```
