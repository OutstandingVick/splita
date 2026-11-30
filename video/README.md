# Splita pitch video (part 1)

The pitch half of the Splita demo video, made with [Remotion](https://www.remotion.dev). It ends on a
still "Let's see it live." frame, the cut point to the separately recorded screen demo (part 2).

Standalone: its own `package.json` and lockfile, outside the pnpm workspace (`packages/*`, `apps/*`),
so app builds and tests never touch it.

```bash
cd video
npm install
npm run dev                                              # Remotion Studio, to preview and scrub
npx remotion render SplitaPitch out/splita-pitch.mp4     # 1920x1080, 30fps, 40s
```

## Scenes

Retime in [src/timing.ts](src/timing.ts); every scene reads its start and length from there.

| # | Scene | Start | End | Caption |
|---|---|---|---|---|
| 1 | Meet Tolu | 0:00 | 0:06 | "Meet Tolu. Junior associate, Lagos." |
| 2 | The chore | 0:06 | 0:14 | "Her firm bans pasting client files into AI. So she redacts by hand." |
| 3 | Back by hand | 0:14 | 0:19 | "…then puts every name back by hand." |
| 4 | Logo | 0:19 | 0:23 | "Manual redaction, automated." |
| 5 | The idea | 0:23 | 0:34 | "The cloud never sees a real name." |
| 6 | Badges | 0:34 | 0:38 | (badge row, no caption) |
| 7 | Handoff | 0:38 | 0:40 | "Let's see it live." (still from 0:38.27) |

Captions fade in a fraction of a second after each scene starts (scene 5's caption comes in with
panel 02, at 0:27.1).

## Style

Matches the app (`apps/clerk/app/globals.css`): near-black page with a faint grid, 1px borders,
the sage accent `#8fbe8e`, amber `#fcd34d` for spans found by rules and violet `#c4b5fd` for spans
found by Gemini Nano. Snippet text is the app's demo fixture (`apps/clerk/lib/fixtures.ts`). Fonts
fall back to the system sans and mono, so there are no font downloads.

## Voiceover

`public/voiceover.mp3` (40.16s) plays from 0:00, recorded to the scene table above; its last 0.16s
is silence and falls past the end. To replace it, overwrite the file and re-render. If you retime
scenes in `src/timing.ts`, the voiceover doesn't move with them.
