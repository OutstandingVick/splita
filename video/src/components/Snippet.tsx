import { C, SANS } from "../theme";

// The demo fixture (apps/clerk/lib/fixtures.ts), trimmed to the five details the pitch follows.
export type SpanKey = "employee" | "employer" | "amount" | "account" | "address";

export const SPANS: Array<{ key: SpanKey; text: string; placeholder: string; detector: "rules" | "nano" }> = [
  { key: "employee", text: "Mr. Adebayo Ogunleye", placeholder: "EMPLOYEE_1", detector: "nano" },
  { key: "employer", text: "Zenith Bank Plc", placeholder: "EMPLOYER_1", detector: "nano" },
  { key: "amount", text: "₦850,000", placeholder: "AMOUNT_NGN_MID_1", detector: "rules" },
  { key: "account", text: "0123456789", placeholder: "ACCOUNT_1", detector: "rules" },
  { key: "address", text: "12 Adeola Odeku Street", placeholder: "ADDRESS_1", detector: "rules" },
];

// Text segments between the spans, in reading order.
const LINES: Array<Array<string | SpanKey>> = [
  ["I act for ", "employee", ", who was employed by ", "employer", " as a relationship manager on a monthly salary of ", "amount", "."],
  ["His salary account is ", "account", ". He lives at ", "address", ", Victoria Island."],
];

// Renders the snippet; `renderSpan` decides how each sensitive span looks at this moment.
export const Snippet: React.FC<{ fontSize?: number; renderSpan: (key: SpanKey, text: string) => React.ReactNode }> = ({ fontSize = 34, renderSpan }) => (
  <div style={{ fontFamily: SANS, fontSize, lineHeight: 1.65, color: C.inkSoft }}>
    {LINES.map((line, i) => (
      <p key={i} style={{ margin: i ? "18px 0 0" : 0 }}>
        {line.map((part, j) => {
          const span = SPANS.find((s) => s.key === part);
          return span ? <span key={j}>{renderSpan(span.key, span.text)}</span> : <span key={j}>{part}</span>;
        })}
      </p>
    ))}
  </div>
);
