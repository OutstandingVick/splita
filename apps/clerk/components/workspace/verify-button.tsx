"use client";

import { type Receipt, type ReceiptCheck, verifyReceipt } from "@splita/core";
import { WebCryptoHasher } from "@splita/web";
import { useState } from "react";

/**
 * Recomputes sha256 of the exact anonymized payload shown in Cloud's view and the receipt's own
 * hash, in this browser, and compares them with what was stored.
 */
export function VerifyButton({ receipt, payload }: { receipt: Receipt; payload: string }) {
  const [check, setCheck] = useState<ReceiptCheck | "checking" | null>(null);

  async function verify() {
    setCheck("checking");
    setCheck(await verifyReceipt(receipt, payload, new WebCryptoHasher()));
  }

  if (check && check !== "checking") {
    const ok = check.payloadMatches && check.hashMatches;
    return (
      <span
        role="status"
        data-testid="verify-result"
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs ${ok ? "border-accent-600/50 text-accent-800" : "border-red-300 text-red-800"}`}
        title="sha256 of the payload in Cloud's view, recomputed in this browser"
      >
        <span aria-hidden>{ok ? "✓" : "✗"}</span>
        {ok ? "Payload matches · receipt intact" : !check.payloadMatches ? "Payload does not match" : "Receipt was altered"}
      </span>
    );
  }
  return (
    <button
      type="button"
      onClick={() => void verify()}
      disabled={check === "checking"}
      className="rounded-full bg-accent-600 px-5 py-2 text-xs font-medium text-stone-50 hover:bg-accent-800 disabled:opacity-60"
    >
      {check === "checking" ? "Verifying…" : "Verify"}
    </button>
  );
}
