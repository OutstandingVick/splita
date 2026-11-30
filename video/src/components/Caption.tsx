import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, SANS } from "../theme";

// The narration, always on screen so the pitch works without sound. Fades and rises in at
// `delay` (frames into the scene), and fades out over the scene's last 8 frames unless `hold`.
export const Caption: React.FC<{ text: string; delay?: number; hold?: boolean }> = ({ text, delay = 0, hold = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const fadeIn = interpolate(frame, [delay, delay + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = hold ? 1 : interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 84,
        textAlign: "center",
        fontFamily: SANS,
        fontSize: 52,
        fontWeight: 500,
        letterSpacing: -0.5,
        color: C.ink,
        opacity: fadeIn * fadeOut,
        transform: `translateY(${(1 - fadeIn) * 16}px)`,
        padding: "0 160px",
      }}
    >
      {text}
    </div>
  );
};
