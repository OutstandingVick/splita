import { interpolate, useCurrentFrame } from "remotion";
import { Grid } from "../components/Grid";
import { C, SANS } from "../theme";

// Scene 7: the cut point to the screen demo. Fades in over 8 frames, then holds perfectly still.
export const Handoff: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Grid>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontSize: 110, fontWeight: 600, letterSpacing: -3, color: C.ink, opacity: o }}>
        Let’s see it live.
      </div>
    </Grid>
  );
};
