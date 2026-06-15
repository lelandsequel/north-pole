"use client";

// CodeGate — a soft, client-side access gate. The access code is NOT in the
// source as plaintext: only its SHA-256 digest lives here, and the code you type
// is hashed before comparison — so nobody reading this repo sees the code at a
// glance. Know the limit, though: a client-side gate can be bypassed in devtools,
// and a short numeric code's hash is brute-forceable. This is a courtesy lock for
// sharing demo links, NOT real security. For real, validate server-side with the
// code in an env var. 🐦‍⬛ + 🔑

import { useEffect, useState } from "react";

// SHA-256 of the access code (digits only; any dashes or spaces are stripped before hashing).
const CODE_DIGEST =
  "68487dc295052aa79c530e283ce698b8c6bb1b42ff0944252e1910dbecdc5425";
const KEY = "jl_unlock_v2";

async function sha256Hex(input: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const T = {
  bg: "#0c0e15",
  ink: "#e7e7ea",
  muted: "#9aa0ac",
  accent: "#9fb4ff",
  border: "#2a2d3a",
  red: "#f08a8a",
  mono: "var(--font-mono, ui-monospace, monospace)",
  sans: "var(--font-sans, Inter, system-ui, sans-serif)",
};

export default function CodeGate() {
  // Default LOCKED (covers the server-rendered content with no flash); on mount,
  // unlock immediately if this browser already cleared the gate.
  const [locked, setLocked] = useState(true);
  const [code, setCode] = useState("");
  const [err, setErr] = useState(false);

  useEffect(() => {
    try {
      // we persist the digest (never the code itself) once unlocked.
      if (localStorage.getItem(KEY) === CODE_DIGEST) setLocked(false);
    } catch {
      /* private mode — gate just stays up, still usable */
    }
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const digest = await sha256Hex(code.replace(/\D/g, ""));
      if (digest === CODE_DIGEST) {
        try {
          localStorage.setItem(KEY, CODE_DIGEST);
        } catch {
          /* ignore */
        }
        setLocked(false);
      } else {
        setErr(true);
      }
    } catch {
      // crypto.subtle unavailable (insecure context) — fail closed.
      setErr(true);
    }
  }

  if (!locked) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        background: T.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        fontFamily: T.sans,
      }}
    >
      <form onSubmit={(e) => void submit(e)} style={{ width: "min(380px, 92vw)", textAlign: "center" }}>
        <div
          style={{
            fontFamily: T.mono,
            fontSize: 13,
            letterSpacing: "0.18em",
            color: T.accent,
            fontWeight: 700,
            marginBottom: 30,
          }}
        >
          JOURDANLABS
        </div>
        <div style={{ color: T.muted, fontSize: "0.95rem", marginBottom: 18 }}>
          Enter your access code
        </div>
        <input
          autoFocus
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setErr(false);
          }}
          placeholder="• • • – • • •"
          inputMode="numeric"
          aria-label="Access code"
          style={{
            width: "100%",
            boxSizing: "border-box",
            textAlign: "center",
            fontFamily: T.mono,
            fontSize: "1.4rem",
            letterSpacing: "0.2em",
            padding: "0.85rem 1rem",
            background: "#11131c",
            border: `1px solid ${err ? T.red : T.border}`,
            borderRadius: 12,
            color: T.ink,
            outline: "none",
          }}
        />
        <button
          type="submit"
          style={{
            marginTop: 14,
            width: "100%",
            padding: "0.85rem",
            background: T.accent,
            color: "#0a0c14",
            border: "none",
            borderRadius: 12,
            fontWeight: 800,
            fontFamily: T.mono,
            letterSpacing: "0.08em",
            cursor: "pointer",
          }}
        >
          ENTER
        </button>
        {err && (
          <div style={{ color: T.red, fontSize: "0.85rem", marginTop: 12 }}>
            Wrong code — try again.
          </div>
        )}
      </form>
    </div>
  );
}
