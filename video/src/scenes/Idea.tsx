import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Caption } from "../components/Caption";
import { Grid } from "../components/Grid";
import { Morph } from "../components/Morph";
import { Panel } from "../components/Panel";
import { SPANS, Snippet } from "../components/Snippet";
import { C, MONO, SANS } from "../theme";

// Scene 5: the idea in three steps. Names become placeholders on the device, only the
// placeholders go to the cloud, and the real names come back on the device.
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const span = (key: string) => SPANS.find((s) => s.key === key)!;

// Beats, in frames from the scene start.
const T = { p1: 0, highlight: 24, toPlaceholder: 84, arrow1: 112, p2: 124, answer: 150, arrow2: 196, p3: 208, back: 232 };

const Arrow: React.FC<{ progress: number }> = ({ progress }) => (
  <svg width="64" height="40" viewBox="0 0 64 40" style={{ flexShrink: 0, opacity: progress }}>
    <line x1="4" y1="20" x2={4 + 48 * progress} y2="20" stroke={C.accent} strokeWidth="3" strokeLinecap="round" />
    <path d="M44 10 L58 20 L44 30" fill="none" stroke={C.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={progress > 0.8 ? 1 : 0} />
  </svg>
);

const Step: React.FC<{ n: string; title: string; enter: number; children: React.ReactNode; label: string; labelColor?: string }> = ({ n, title, enter, children, label, labelColor }) => (
  <div style={{ width: 500, opacity: enter, transform: `translateY(${(1 - enter) * 24}px)` }}>
    <div style={{ fontFamily: SANS, fontSize: 34, fontWeight: 600, color: C.ink, marginBottom: 16, letterSpacing: -0.5 }}>
      <span style={{ fontFamily: MONO, color: C.accent, marginRight: 14 }}>{n}</span>
      {title}
    </div>
    <Panel label={label} labelColor={labelColor} style={{ height: 420 }}>
      {children}
    </Panel>
  </div>
);

export const Idea: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = (at: number) => spring({ frame: frame - at, fps, config: { damping: 200 }, durationInFrames: 24 });
  const toPlaceholder = interpolate(frame, [T.toPlaceholder, T.toPlaceholder + 20], [0, 1], clamp);
  const answer = interpolate(frame, [T.answer, T.answer + 36], [0, 1], clamp);
  const back = interpolate(frame, [T.back, T.back + 24], [1, 0], clamp);

  const m = (key: string, highlightAt: number, toPh: number) => {
    const s = span(key);
    return <Morph real={s.text} placeholder={s.placeholder} detector={s.detector} highlight={interpolate(frame, [highlightAt, highlightAt + 10], [0, 1], clamp)} toPlaceholder={toPh} />;
  };
  const ph = (key: string) => {
    const s = span(key);
    return <span style={{ fontFamily: MONO, fontSize: "0.86em", color: s.detector === "rules" ? C.rules : C.nano }}>{s.placeholder}</span>;
  };

  return (
    <Grid>
      <div style={{ position: "absolute", top: 110, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
        <Step n="01" title="On device" label="Rules · Gemini Nano" enter={enter(T.p1)}>
          <Snippet
            fontSize={25}
            renderSpan={(key) => m(key, T.highlight + ["employee", "employer", "amount", "account", "address"].indexOf(key) * 9, toPlaceholder)}
          />
          <div style={{ display: "flex", gap: 22, marginTop: 26, fontFamily: MONO, fontSize: 17, color: C.inkMuted, opacity: interpolate(frame, [T.highlight, T.highlight + 20], [0, 1], clamp) }}>
            <span><span style={{ color: C.rules }}>■</span> rules</span>
            <span><span style={{ color: C.nano }}>■</span> Gemini Nano</span>
          </div>
        </Step>
        <Arrow progress={interpolate(frame, [T.arrow1, T.arrow1 + 14], [0, 1], clamp)} />
        <Step n="02" title="In the cloud" label="Gemini · reasoning only" labelColor={C.accent} enter={enter(T.p2)}>
          <div style={{ fontFamily: MONO, fontSize: 20, color: C.inkMuted, marginBottom: 14 }}>sees</div>
          <div style={{ fontFamily: SANS, fontSize: 25, lineHeight: 1.65, color: C.inkSoft }}>
            {ph("employee")} v. {ph("employer")} · salary {ph("amount")} · account {ph("account")} · lives at {ph("address")}
          </div>
          <div style={{ fontFamily: MONO, fontSize: 20, color: C.inkMuted, margin: "26px 0 14px", opacity: answer }}>answers</div>
          <div style={{ fontFamily: SANS, fontSize: 25, lineHeight: 1.65, color: C.ink, opacity: answer, clipPath: `inset(0 ${(1 - answer) * 100}% 0 0)` }}>
            {ph("employee")} has a claim against {ph("employer")} for {ph("amount")} a month.
          </div>
        </Step>
        <Arrow progress={interpolate(frame, [T.arrow2, T.arrow2 + 14], [0, 1], clamp)} />
        <Step n="03" title="Back on device" label="Names restored locally" enter={enter(T.p3)}>
          <div style={{ fontFamily: SANS, fontSize: 25, lineHeight: 1.75, color: C.inkSoft }}>
            {m("employee", T.p3, back)} has a claim against {m("employer", T.p3, back)} for {m("amount", T.p3, back)} a month, paid into {m("account", T.p3, back)}.
          </div>
        </Step>
      </div>
      <Caption text="The cloud never sees a real name." delay={T.p2} />
    </Grid>
  );
};
