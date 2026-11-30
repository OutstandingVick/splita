import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Caption } from "../components/Caption";
import { Grid } from "../components/Grid";
import { Panel } from "../components/Panel";
import { SPANS, Snippet } from "../components/Snippet";
import { C, MONO } from "../theme";

// Scene 2: redacting by hand. One span at a time, slowly, while the clock runs.
const ORDER = SPANS.map((s) => s.key);
const PER = 36; // frames per span
const FIRST = 24;

export const Chore: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const enter = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp" });
  // The clock runs far faster than real time: 00:00 → 00:41+ minutes of tedium.
  const seconds = Math.floor(interpolate(frame, [0, durationInFrames], [0, 52]));
  const clock = `00:${String(seconds).padStart(2, "0")}`;
  const active = Math.min(ORDER.length - 1, Math.max(0, Math.floor((frame - FIRST) / PER)));

  return (
    <Grid>
      <div style={{ position: "absolute", top: 120, left: 200, right: 200, opacity: enter }}>
        <Panel label="client_file_ogunleye.docx" style={{ position: "relative" }}>
          <div style={{ position: "absolute", top: 22, right: 30, fontFamily: MONO, fontSize: 30, color: C.rules }}>⏱ {clock}</div>
          <Snippet
            renderSpan={(key, text) => {
              const i = ORDER.indexOf(key);
              const p = interpolate(frame, [FIRST + i * PER, FIRST + i * PER + PER * 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <span style={{ position: "relative", display: "inline-block", color: C.ink }}>
                  {text}
                  <span style={{ position: "absolute", left: -2, top: "12%", height: "76%", width: `calc(${p * 100}% + 4px)`, background: "#000", borderRadius: 3, outline: p > 0 ? `1px solid ${C.borderStrong}` : "none" }} />
                  {i === active && p > 0 && p < 1 && (
                    <span style={{ position: "absolute", left: `${p * 100}%`, top: "-6%", height: "112%", width: 3, background: C.ink, boxShadow: `0 0 0 1px ${C.page}` }} />
                  )}
                </span>
              );
            }}
          />
        </Panel>
      </div>
      <Caption text="Her firm bans pasting client files into AI. So she redacts by hand." delay={10} />
    </Grid>
  );
};
