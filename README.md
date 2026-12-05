[![make.fun · u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![rank](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/tukiyatlampu/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/rank.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![reward](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/tukiyatlampu/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/reward.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)

# The Number Dad Had

**Entry (671 chars / 677 bytes, 132 words, 17 lines):** a poem that IS the last message never sent — written to Dad's old number, pressed send by mistake, and answered by a stranger in Ohio.

> I still write to the number you had
> before the hospital — the one I know
> by heart, the way I still know our old gate code,
> years after we moved house.

## How it works

`main.ts` holds the poem as a constant, validates the kit gate (1–2000 characters, plain printable text, no surrounding whitespace, no control characters, verse of ≥5 non-empty lines), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, reads it back, and requires a byte-identical match. No input, no randomness, no network, no clock — the output is identical on every run.

## Why this poem

- **Sender's voice:** first person throughout, the poem is the message itself, not a poem about a message.
- **Concrete anchors:** the old gate code, tomatoes that came up, last Tuesday, a woman in Ohio — one per stanza.
- **Second beat:** a stranger answers the accidental send ("wrong number — but the tomatoes sound lovely. Tell him I said well done.").
- **Recontextualizing close:** "You never got a single word. And yet — someone, somewhere, is listening." The message finally gets heard, by the wrong person, and that is enough.

## Files

- `main.ts` — entrypoint (Node 22+, TypeScript, no type annotations)
- `LICENSE` — MIT
- `TEST_RESULTS.md` — QA proof
- `prompt.txt` — build prompt

## Test

```sh
node main.ts
```

Writes `output/entry.txt` (677 bytes, byte-identical on every run).
