import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Grid } from "../components/Grid";
import { C, MONO, SANS } from "../theme";

// Scene 1: who Tolu is. A line-drawn desk and laptop, no faces.
export const Meet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const draw = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 40 });
  const title = spring({ frame: frame - 18, fps, config: { damping: 200 } });
  const sub = spring({ frame: frame - 34, fps, config: { damping: 200 } });
  const out = interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });
  const blink = Math.floor(frame / 15) % 2 === 0 ? 1 : 0;

  return (
    <Grid>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 120, opacity: out }}>
        <svg width="560" height="420" viewBox="0 0 560 420" style={{ opacity: draw }}>
          {/* desk */}
          <line x1="20" y1="360" x2={20 + 520 * draw} y2="360" stroke={C.borderStrong} strokeWidth="2" />
          {/* laptop screen */}
          <rect x="110" y={110 + (1 - draw) * 30} width="340" height="220" rx="14" fill={C.panel} stroke={C.borderStrong} strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="140" y={150 + i * 30 + (1 - draw) * 30} width={[240, 200, 260, 160, 220][i] * draw} height="10" rx="5" fill={i === 2 ? C.accent + "88" : C.border} />
          ))}
          <rect x="140" y={300 + (1 - draw) * 30} width="10" height="18" fill={C.accent} opacity={blink} />
          {/* laptop base */}
          <path d="M80 340 H480 L500 360 H60 Z" fill={C.panelRaised} stroke={C.borderStrong} strokeWidth="2" />
          {/* mug */}
          <rect x="470" y="300" width="40" height="52" rx="6" fill="none" stroke={C.borderStrong} strokeWidth="2" />
          <path d="M510 314 q18 0 18 14 q0 14 -18 14" fill="none" stroke={C.borderStrong} strokeWidth="2" />
        </svg>
        <div style={{ fontFamily: SANS, color: C.ink, width: 760 }}>
          <div style={{ fontSize: 120, fontWeight: 600, letterSpacing: -4, opacity: title, transform: `translateY(${(1 - title) * 24}px)` }}>Meet Tolu.</div>
          <div style={{ fontSize: 52, color: C.inkSoft, marginTop: 12, opacity: sub, transform: `translateY(${(1 - sub) * 18}px)` }}>Junior associate, Lagos.</div>
          <div style={{ fontFamily: MONO, fontSize: 22, color: C.inkMuted, marginTop: 36, opacity: sub }}>employment · litigation · 14 client files open</div>
        </div>
      </div>
    </Grid>
  );
};
