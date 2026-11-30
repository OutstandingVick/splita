// Every scene's start and length, in seconds. Retime here; the composition and the
// voiceover table in README.md read from this file.
export const FPS = 30;

export const SCENES = {
  meet: { start: 0, duration: 6 },
  chore: { start: 6, duration: 8 },
  backByHand: { start: 14, duration: 5 },
  logo: { start: 19, duration: 4 },
  idea: { start: 23, duration: 11 },
  badges: { start: 34, duration: 4 },
  handoff: { start: 38, duration: 2 },
} as const;

export type SceneName = keyof typeof SCENES;

export const sec = (s: number) => Math.round(s * FPS);
export const TOTAL_FRAMES = sec(SCENES.handoff.start + SCENES.handoff.duration);
