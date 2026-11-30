import { interpolate, useCurrentFrame } from "remotion";
import { Caption } from "../components/Caption";
import { Grid } from "../components/Grid";
import { Panel } from "../components/Panel";
import { C, MONO, SANS } from "../theme";

// Scene 3: the AI's answer comes back full of [REDACTED], and she types the names back in.
const Redacted: React.FC<{ fill?: string; progress?: number }> = ({ fill, progress = 0 }) => {
  const typed = fill ? fill.slice(0, Math.round(fill.length * progress)) : "";
  return typed ? (
    <span style={{ color: C.ink, borderBottom: `2px dashed ${C.rules}` }}>{typed}</span>
  ) : (
    <span style={{ fontFamily: MONO, fontSize: "0.8em", background: "#000", color: C.inkMuted, border: `1px solid ${C.borderStrong}`, borderRadius: 4, padding: "2px 10px" }}>[REDACTED]</span>
  );
};

export const BackByHand: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp" });
  const p1 = interpolate(frame, [40, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p2 = interpolate(frame, [80, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Grid>
      <div style={{ position: "absolute", top: 140, left: 200, right: 200, opacity: enter, transform: `translateY(${(1 - enter) * 20}px)` }}>
        <Panel label="AI answer">
          <div style={{ fontFamily: SANS, fontSize: 36, lineHeight: 1.8, color: C.inkSoft }}>
            <Redacted fill="Mr. Adebayo Ogunleye" progress={p1} /> has a strong claim against <Redacted fill="Zenith Bank Plc" progress={p2} />. Claim <Redacted /> per month in unpaid salary, paid into account <Redacted />, and serve notice at <Redacted />.
          </div>
        </Panel>
      </div>
      <Caption text="…then puts every name back by hand." delay={8} />
    </Grid>
  );
};
