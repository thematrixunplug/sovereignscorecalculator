import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { tierByTag } from "../lib/quizData";

export default function ThankYou() {
  const router = useRouter();
  const tier = tierByTag(router.query.tag);

  return (
    <div className="shell">
      <Head>
        <title>Check your inbox · Sovereign Score</title>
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
          <div className="mark">✓</div>
          <div className="eyebrow" style={{ marginBottom: 16 }}>You&apos;re in</div>
          <h1 className="display title">Check your inbox.</h1>
          <p className="lede">
            {tier ? (
              <>
                Your <strong style={{ color: "var(--accent)" }}>{tier.name}</strong> path is on
                its way. Open the email we just sent and follow the first step inside —
                it only works if you actually do it.
              </>
            ) : (
              <>
                It&apos;s on its way. Open the email we just sent and follow the first step
                inside — it only works if you actually do it.
              </>
            )}
          </p>
          <div className="note">
            Don&apos;t see it within a few minutes? Check spam or promotions, and add us to
            your contacts so the rest lands in your inbox.
          </div>
          <Link href="/" className="restart">↺ Back to the start</Link>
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
        .mark {
          width: 72px;
          height: 72px;
          margin: 0 auto 22px;
          border-radius: 50%;
          border: 1px solid var(--accent);
          background: var(--accent-soft);
          color: var(--accent);
          font-size: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          filter: drop-shadow(0 0 20px var(--accent-soft));
        }
        .title {
          font-size: clamp(34px, 7vw, 58px);
          line-height: 1.02;
          margin: 0 0 18px;
          text-wrap: balance;
        }
        .lede {
          font-size: 18px;
          line-height: 1.6;
          color: var(--fg);
          opacity: 0.92;
          max-width: 460px;
          margin: 0 auto 22px;
          text-wrap: pretty;
        }
        .note {
          font-size: 14px;
          line-height: 1.55;
          color: var(--dim);
          max-width: 420px;
          margin: 0 auto 30px;
        }
        .restart {
          display: inline-block;
          border: 1px solid var(--border);
          background: transparent;
          color: var(--fg);
          font-size: 14px;
          padding: 13px 24px;
          border-radius: 11px;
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
