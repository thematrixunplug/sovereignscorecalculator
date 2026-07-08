import { useState, useEffect, useRef } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { tierByTag } from "../lib/quizData";

export default function Results() {
  const router = useRouter();
  const { score, tag } = router.query;

  const [displayScore, setDisplayScore] = useState(0);
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | error
  const [errorMsg, setErrorMsg] = useState("");
  const raf = useRef(null);

  const pct = Math.max(0, Math.min(100, parseInt(score, 10) || 0));
  const tier = tierByTag(tag);

  // Count-up animation once the score is known.
  useEffect(() => {
    if (!router.isReady) return;
    clearInterval(raf.current);
    const start = Date.now();
    const dur = 1300;
    raf.current = setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayScore(Math.round(eased * pct));
      if (p >= 1) {
        clearInterval(raf.current);
        setDisplayScore(pct);
      }
    }, 30);
    return () => clearInterval(raf.current);
  }, [router.isReady, pct]);

  // If someone lands here without valid quiz data, send them to the start.
  useEffect(() => {
    if (router.isReady && !tier) {
      router.replace("/");
    }
  }, [router.isReady, tier]);

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: firstName.trim(),
          email: email.trim(),
          archetype: tier.tag, // PRISONER | SEEKER | SOVEREIGN
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      router.push(`/thank-you?tag=${tier.tag}`);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  }

  if (!tier) {
    return (
      <div className="shell">
        <div className="fx-overlay" />
        <div className="stage">
          <div className="col" style={{ color: "var(--dim)" }}>Loading…</div>
        </div>
      </div>
    );
  }

  return (
    <div className="shell">
      <Head>
        <title>{tier.name} · Your Sovereign Score</title>
      </Head>
      <div className="fx-overlay" />

      <header className="bar">
        <div className="brand">
          <span className="glyph">❖</span>
          <span>Sovereign Score</span>
        </div>
      </header>

      <div className="stage">
        <div className="col fade">
          <div className="eyebrow" style={{ marginBottom: 4 }}>Your archetype</div>
          <h1 className="display name">{tier.name}</h1>

          <div className="score-wrap">
            <div className="score">
              {displayScore}
              <span className="score-max">/100</span>
            </div>
            <div className="eyebrow">Sovereign Score</div>
          </div>
          <div className="meter">
            <div className="meter-fill" style={{ width: `${displayScore}%` }} />
          </div>

          <p className="blurb">{tier.blurb}</p>

          <form className="capture" onSubmit={onSubmit}>
            <div className="hook-label">Your next move</div>
            <p className="hook">{tier.hook}</p>
            <div className="fields">
              <input
                type="text"
                name="firstName"
                placeholder="First name"
                autoComplete="given-name"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button className="cta" type="submit" disabled={status === "submitting"}>
              {status === "submitting" ? "Sending…" : "Send it to my inbox →"}
            </button>
            {status === "error" && <div className="err">{errorMsg}</div>}
            <div className="privacy">No spam. Unsubscribe anytime.</div>
          </form>

          <Link href="/" className="restart">↺ Run it again</Link>
        </div>
      </div>

      <style jsx>{`
        .bar {
          position: sticky;
          top: 0;
          z-index: 10;
          display: flex;
          align-items: center;
          padding: 16px 22px;
          border-bottom: 1px solid var(--border);
          background: color-mix(in srgb, var(--bg) 82%, transparent);
          backdrop-filter: blur(10px);
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--dim);
        }
        .glyph {
          color: var(--accent);
          font-size: 14px;
        }
        .name {
          font-size: clamp(40px, 8.5vw, 70px);
          line-height: 1;
          margin: 6px 0 26px;
          letter-spacing: -0.02em;
          color: var(--accent);
          text-wrap: balance;
        }
        .score-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          margin-bottom: 16px;
        }
        .score {
          font-family: var(--display);
          font-size: 56px;
          font-weight: 600;
          line-height: 1;
          font-variant-numeric: tabular-nums;
        }
        .score-max {
          font-size: 24px;
          color: var(--dim);
          margin-left: 2px;
        }
        .meter {
          height: 4px;
          width: 100%;
          max-width: 300px;
          margin: 0 auto 30px;
          background: var(--border);
          border-radius: 3px;
          overflow: hidden;
        }
        .meter-fill {
          height: 100%;
          background: var(--accent);
          border-radius: 3px;
          transition: width 0.12s linear;
        }
        .blurb {
          font-size: 17px;
          line-height: 1.6;
          color: var(--fg);
          opacity: 0.9;
          max-width: 470px;
          margin: 0 auto 30px;
          text-wrap: pretty;
        }
        .capture {
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 24px 22px;
          max-width: 470px;
          margin: 0 auto 28px;
          background: var(--panel);
          text-align: left;
        }
        .hook-label {
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 10px;
        }
        .hook {
          font-size: 15.5px;
          line-height: 1.55;
          color: var(--fg);
          opacity: 0.92;
          margin: 0 0 18px;
          text-wrap: pretty;
        }
        .fields {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 12px;
        }
        .fields input {
          appearance: none;
          width: 100%;
          border: 1px solid var(--border);
          background: color-mix(in srgb, var(--bg) 60%, transparent);
          color: var(--fg);
          font-size: 15px;
          padding: 14px 15px;
          border-radius: 10px;
          outline: none;
          transition: border-color 0.18s;
        }
        .fields input::placeholder {
          color: var(--dim);
        }
        .fields input:focus {
          border-color: var(--accent);
        }
        .cta {
          appearance: none;
          width: 100%;
          border: 1px solid var(--accent);
          background: var(--accent);
          color: var(--bg);
          font-size: 15px;
          font-weight: 600;
          letter-spacing: 0.02em;
          padding: 15px 20px;
          border-radius: 11px;
          cursor: pointer;
          transition: opacity 0.2s;
        }
        .cta:hover {
          opacity: 0.9;
        }
        .cta:disabled {
          opacity: 0.6;
          cursor: default;
        }
        .err {
          margin-top: 12px;
          font-size: 13.5px;
          color: #ff8585;
          line-height: 1.4;
        }
        .privacy {
          margin-top: 12px;
          font-size: 12px;
          color: var(--dim);
          text-align: center;
        }
        .restart {
          display: inline-block;
          border: 1px solid var(--border);
          background: transparent;
          color: var(--fg);
          font-size: 14px;
          padding: 13px 24px;
          border-radius: 11px;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.2s;
        }
        .restart:hover {
          border-color: var(--accent);
        }
      `}</style>
    </div>
  );
}
