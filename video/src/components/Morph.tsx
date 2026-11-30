import { C, MONO } from "../theme";

// A sensitive span that can be highlighted by its detector and cross-fade between the real
// text and its placeholder. Both layers share one grid cell, so the line never jumps.
export const Morph: React.FC<{ real: string; placeholder: string; detector: "rules" | "nano"; highlight: number; toPlaceholder: number }> = ({ real, placeholder, detector, highlight, toPlaceholder }) => {
  const color = detector === "rules" ? C.rules : C.nano;
  return (
    <span
      style={{
        display: "inline-grid",
        justifyItems: "center",
        verticalAlign: "bottom",
        borderRadius: 6,
        padding: "0 6px",
        background: `${color}${Math.round(highlight * 0x2e).toString(16).padStart(2, "0")}`,
        boxShadow: `inset 0 0 0 ${highlight}px ${color}`,
      }}
    >
      <span style={{ gridArea: "1 / 1", color: C.ink, opacity: 1 - toPlaceholder, filter: `blur(${toPlaceholder * 4}px)` }}>{real}</span>
      <span style={{ gridArea: "1 / 1", fontFamily: MONO, fontSize: "0.86em", color, opacity: toPlaceholder, filter: `blur(${(1 - toPlaceholder) * 4}px)`, whiteSpace: "nowrap" }}>{placeholder}</span>
    </span>
  );
};
