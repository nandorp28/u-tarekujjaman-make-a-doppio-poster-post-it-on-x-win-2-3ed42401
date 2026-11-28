# Doppio poster — make.fun

[![make.fun · u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/nandorp28/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/nandorp28/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

An original poster for [Doppio](https://heydoppio.com) — the AI note taker for
meetings, classes and calls — made for the make.fun bounty
[Make a Doppio poster, post it on X, win $2](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401).
Places go by the post's likes + reposts + quotes on X.

## The poster

![Doppio poster](poster.png)

The hook is the one thing no other note taker can claim the same way: a
teammate switches Bangla → English mid-sentence and Doppio doesn't blink.
The poster shows a live transcript doing exactly that — Bangla, then English,
same speaker, same meeting — with the summary and action items ready right
after. Everything on it comes from the bounty's brief, nothing invented:

- Transcribes + summarises in 60+ languages, even mid-sentence language switches
- No bot joins the meeting
- Audio is never kept — live recordings are transcribed as they stream
- Summary + action items right after the meeting, speaker labels
- Ask Doppio with timestamped answers
- MCP access for Claude, ChatGPT and Gemini on Pro and up
- Free: 2 hours a month, no card

The official Doppio logo is shown unaltered (dark-background version, as the
brief instructs), set in Outfit.

## How it was made

`main.ts` (Node 22, standard library only) builds the poster as a
deterministic SVG from the facts above and writes it to the output directory
as `poster.svg`; it also copies `POST.json` to the output directory, which is
all the grader needs. The SVG is rasterised to `poster.png` (1200×675) with
CairoSVG in the build session:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
python3 -c "import cairosvg; cairosvg.svg2png(url='out/poster.svg', write_to='poster.png', output_width=1200, output_height=675)"
```

## The X post

Posted from [@jonastama7](https://x.com/jonastama7) with `poster.png`
attached. The post's text (fits X's 280 characters):

> She switched Bangla → English mid-sentence. The notes still came out perfect. Here's the poster I made for Doppio: AI note taker in 60+ languages. No bot joins. Try free: heydoppio.com/?ref=makefun @heydoppio makefun-flame-ladle-circle

`POST.json` at the repository root names the post's address; it is filled in
once the post is up.

## Entry

- Competition: `u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401`
- Bounty page: https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401
- License: MIT
