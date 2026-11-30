import { describe, expect, it } from "vitest";
import { PAYLOAD, parsePayload, STATS, standInStats } from "./landing-content";

describe("parsePayload", () => {
  it("separates stand-ins from text", () => {
    expect(parsePayload("Hi EMPLOYEE_1, from CITY_NG_2.")).toEqual([
      { kind: "text", text: "Hi " },
      { kind: "standin", text: "EMPLOYEE_1" },
      { kind: "text", text: ", from " },
      { kind: "standin", text: "CITY_NG_2" },
      { kind: "text", text: "." },
    ]);
  });

  it("leaves public terms like courts as text", () => {
    const standins = parsePayload(PAYLOAD).filter((s) => s.kind === "standin").map((s) => s.text);
    expect(standins).not.toContain("National");
    expect(standins).toContain("AMOUNT_NGN_MID_1");
  });

  it("round-trips the original text", () => {
    expect(parsePayload(PAYLOAD).map((s) => s.text).join("")).toBe(PAYLOAD);
  });
});

describe("standInStats", () => {
  it("counts repeats once for distinct", () => {
    expect(standInStats(parsePayload(PAYLOAD))).toEqual({ total: 6, distinct: 5 });
  });
  it("is zero for plain text", () => {
    expect(standInStats(parsePayload("National Industrial Court"))).toEqual({ total: 0, distinct: 0 });
  });
});

describe("STATS", () => {
  it("has four labelled values for the stat band", () => {
    expect(STATS).toHaveLength(4);
    for (const s of STATS) expect(s.value && s.label).toBeTruthy();
  });
});
