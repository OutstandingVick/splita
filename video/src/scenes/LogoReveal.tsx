import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Caption } from "../components/Caption";
import { Grid } from "../components/Grid";
import { LogoMark, Wordmark } from "../components/Logo";

// Scene 4: hard cut to black, then the mark and wordmark.
const BLACK = 12;

export const LogoReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - BLACK, fps, config: { damping: 200 }, durationInFrames: 30 });
  const grid = interpolate(frame, [BLACK, BLACK + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Grid opacity={grid}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 36, opacity: s, transform: `scale(${0.94 + 0.06 * s})`, paddingBottom: 80 }}>
          <LogoMark size={150} />
          <Wordmark size={150} />
        </div>
        <Caption text="Manual redaction, automated." delay={BLACK + 18} />
      </Grid>
    </AbsoluteFill>
  );
};
