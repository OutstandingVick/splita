import { AbsoluteFill } from "remotion";
import { C } from "../theme";

// The near-black page with a faint 48px grid, behind every scene.
export const Grid: React.FC<{ children?: React.ReactNode; opacity?: number }> = ({ children, opacity = 1 }) => (
  <AbsoluteFill style={{ backgroundColor: C.page }}>
    <AbsoluteFill
      style={{
        opacity,
        backgroundImage: `linear-gradient(${C.border}55 1px, transparent 1px), linear-gradient(90deg, ${C.border}55 1px, transparent 1px)`,
        backgroundSize: "48px 48px",
        maskImage: "radial-gradient(ellipse at center, black 40%, transparent 85%)",
      }}
    />
    {children}
  </AbsoluteFill>
);
