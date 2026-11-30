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
