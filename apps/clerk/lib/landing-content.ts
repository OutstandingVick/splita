/** Copy and data for the landing page. Kept apart from the components so it can be tested. */

export const GITHUB_URL = "https://github.com/OutstandingVick/splita";

export const HERO = {
  title: "Manual redaction, automated.",
  sub: "Use cloud AI on client files. The cloud never sees a real name.",
} as const;

export const STEPS = [
  {
    n: "01",
    tag: "on-device",
    title: "Detect on device",
    body: "Rules and Gemini Nano find names, companies, amounts, accounts and addresses, then swap each for a stand-in.",
    from: "Mr. Adebayo Ogunleye",
    to: "EMPLOYEE_1",
  },
  {
    n: "02",
    tag: "cloud",
    title: "Reason in the cloud",
    body: "Gemini reads only stand-ins. A leak guard checks every request before it leaves, and fails closed.",
    from: "Zenith Bank Plc",
    to: "EMPLOYER_1",
  },
  {
    n: "03",
    tag: "on-device",
    title: "Restore on device",
    body: "Real values come back from the local vault. The cloud never held them, so it never has to forget them.",
    from: "EMPLOYER_1",
    to: "Zenith Bank Plc",
  },
  {
    n: "04",
    tag: "sealed · receipt",
    title: "Prove it",
    body: "Every answer writes a hash-chained receipt of exactly what was sent. Anyone can verify the chain.",
    from: "payloadHash",
    to: "verified ✓",
  },
] as const;

/** What the cloud receives for the demo matter (from the README), stand-ins and all. */
export const PAYLOAD =
  "I act for EMPLOYEE_1 (the Employee), who was employed by EMPLOYER_1 as a relationship manager from March 2019. " +
  "EMPLOYEE_1 was born on DOB_1 and earned a monthly salary of AMOUNT_NGN_MID_1. … " +
  "Please advise on a claim at the National Industrial Court in CITY_NG_2.";

export type Segment = { kind: "text"; text: string } | { kind: "standin"; text: string };

const STAND_IN = /\b[A-Z]+(?:_[A-Z0-9]+)+\b/g;

/** Splits text into plain runs and stand-ins (EMPLOYEE_1, AMOUNT_NGN_MID_1, …) so the page can highlight them. */
export function parsePayload(text: string): Segment[] {
  const out: Segment[] = [];
  let last = 0;
  for (const m of text.matchAll(STAND_IN)) {
    if (m.index > last) out.push({ kind: "text", text: text.slice(last, m.index) });
    out.push({ kind: "standin", text: m[0] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ kind: "text", text: text.slice(last) });
  return out;
}

/** Totals shown under the sample payload: every stand-in, and how many different identities they cover. */
export function standInStats(segments: Segment[]): { total: number; distinct: number } {
  const names = segments.filter((s) => s.kind === "standin").map((s) => s.text);
  return { total: names.length, distinct: new Set(names).size };
}

/** Facts about the build, not marketing claims: each one is checkable in the repo or the app. */
export const STATS = [
  { value: "0", unit: "", label: "Real names sent to the cloud" },
  { value: "4", unit: "of 6", label: "Pipeline stages on your device" },
  { value: "<5", unit: "s", label: "Warm on-device detection" },
  { value: "330", unit: "", label: "Automated tests" },
] as const;
