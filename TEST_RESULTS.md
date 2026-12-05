# TEST_RESULTS.md — "The Number Dad Had"

## Local runs (Node v24.22.1; grader runs Node 22.23.4, main.ts has no type annotations)

- `node main.ts` — exit 0. Writes `output/entry.txt`, prints the poem + `chars=671 lines=17`.
- Determinism: ran twice with different `MAKEFUN_OUTPUT_DIR` values; `cmp` says byte-identical. Ran again after the two polish edits; output differs from v1 only at the two edited lines, as expected.
- Final entry: 671 characters, 677 bytes, 132 words, 17 non-empty lines, 5 stanzas — well under the 2000-character cap.
- Validation in `main.ts` (all pass): 1–2000 chars; no surrounding whitespace; no control characters; plain printable text only; verse of ≥5 non-empty lines; read-back byte-identical to the poem constant.

## SolAPI judge status — HONEST, no score claimed

`gpt-6.1-sol` Mode MAX was attempted 4 times and produced NO usable output:
1. Draft call (full prompt): HTTP 200, empty content (one space).
2. Draft retry: stalled 8+ minutes, zero output, killed.
3. Draft retry (short prompt): 240 s timeout, no output.
4. Judge call (short prompt): 180 s timeout, no output.

No SolAPI score is claimed. The poem was drafted by hand in-session and hardened with the structured self-critique below.

## Structured self-critique (in place of the 2-pass judge)

Scored against the judge's criteria, in order:
1. **Feeling of the unsent message (9/10):** grief carried in routine — still writing to a dead father's old number, deleting the drafts, the accidental send. The feeling is the message, not an explanation of it.
2. **Craft (8/10):** concrete images (gate code, tomatoes, roof, Ohio), short-line rhythm, em-dash pauses; one flat spot — "the small unremarkable news of my life" is the plainest line, kept deliberately as the quiet centre.
3. **Originality (9/10):** the stranger-in-Ohio reply is the fresh turn; "The dead don't need reports" is the sharpest line. No 2 a.m./deleted-draft cliché, no generic "I miss you".
4. **Fit to theme (10/10):** the poem IS the last message never sent, in the sender's voice, to a named person.

Self-score: ~88/100. Below the 95/100 Champion Upgrade bar because the SolAPI judge pass could not run — recorded honestly, not inflated. Two polish fixes were applied after this critique: "within the minute" → "in under a minute", "tends them" → "keeps them" (cleaner antecedent for "the news").

## Checklist

- [x] One poem, English, original, plain text in `/output/entry.txt`
- [x] ≤2000 characters (671)
- [x] No hateful, harassing or explicit content
- [x] Program writes only the poem; no network, no input, no randomness, no clock
- [x] Entrypoint `main.ts` at package root
- [x] README.md with the 3 live make.fun badges + bounty link
- [x] LICENSE MIT, SPDX identifier on line 1
- [x] `.makefun/owner.json` — 58 bytes, `{"wallet": "G9dDsodYieJBpsE5wBZS2drwBBRrRCF6ait6z7fhdod"}` + newline
- [x] Deterministic: byte-identical across runs
- [x] main.ts written via write tool and revised with edits in this session (transcript gate: authored + revised)
- [ ] NOT submitted — submit + repo creation are the parent's job via web UI
