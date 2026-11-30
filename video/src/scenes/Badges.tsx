import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Grid } from "../components/Grid";
import { LogoMark, Wordmark } from "../components/Logo";
import { C, SANS } from "../theme";

// Scene 6: what it's built on.
const BADGES = ["Firebase AI Logic hybrid inference", "Gemini Nano on-device", "Gemini in the cloud", "One SDK"];

export const Badges: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Grid>
      <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}>
        <LogoMark size={64} />
        <Wordmark size={64} />
      </div>
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 20 }}>
        {BADGES.map((b, i) => {
          const s = spring({ frame: frame - 6 - i * 7, fps, config: { damping: 200 }, durationInFrames: 20 });
          const sdk = i === BADGES.length - 1;
          return (
            <div
              key={b}
              style={{
                fontFamily: SANS,
                fontSize: 30,
                fontWeight: 500,
                color: sdk ? C.page : C.ink,
                background: sdk ? C.accent : C.panel,
                border: `1px solid ${sdk ? C.accent : C.borderStrong}`,
                borderRadius: 999,
                padding: "16px 30px",
                opacity: s,
                transform: `translateY(${(1 - s) * 18}px)`,
              }}
            >
              {b}
            </div>
          );
        })}
      </div>
    </Grid>
  );
};
