import { C, MONO } from "../theme";

// A bordered app-style card with a small mono label on top.
export const Panel: React.FC<{ label?: string; labelColor?: string; width?: number | string; children: React.ReactNode; style?: React.CSSProperties }> = ({ label, labelColor = C.inkMuted, width, children, style }) => (
  <div style={{ width, background: C.panel, border: `1px solid ${C.border}`, borderRadius: 16, padding: "26px 30px", boxSizing: "border-box", ...style }}>
    {label && <div style={{ fontFamily: MONO, fontSize: 18, letterSpacing: 1.5, textTransform: "uppercase", color: labelColor, marginBottom: 18 }}>{label}</div>}
    {children}
  </div>
);
