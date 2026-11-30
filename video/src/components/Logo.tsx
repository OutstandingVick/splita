import { C, SANS } from "../theme";

// brand/splita-logo.svg, drawn inline, plus the wordmark.
export const LogoMark: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 512 512">
    <rect width="512" height="512" rx="112" fill="#000" stroke={C.borderStrong} strokeWidth="6" />
    <g fill="none" stroke="#fff" strokeWidth="48">
      <path d="M171 151 A50 50 0 1 0 128 226 A50 50 0 1 1 85 301" />
      <path d="M213 102 V410" />
      <circle cx="313" cy="226" r="100" />
    </g>
  </svg>
);

export const Wordmark: React.FC<{ size: number }> = ({ size }) => (
  <span style={{ fontFamily: SANS, fontSize: size, fontWeight: 600, letterSpacing: -size * 0.03, color: C.ink }}>splita</span>
);
