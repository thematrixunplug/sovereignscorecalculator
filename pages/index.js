import { useState, useEffect, useRef } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { questions, scoreToPercent, tierForPercent } from "../lib/quizData";

export default function Home() {
  const router = useRouter();
  const [stage, setStage] = useState("intro"); // intro | quiz | scoring
  const [qi, setQi] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [scanNum, setScanNum] = useState(0);
  const timers = useRef({});

  useEffect(() => {
    return () => {
      clearInterval(timers.current.scan);
      clearTimeout(timers.current.done);
    };
  }, []);

  function begin() {
    setAnswers([]);
    setQi(0);
    setStage("quiz");
  }

  function pick(score) {
    const next = [...answers];
    next[qi] = score;
    setAnswers(next);
    if (qi + 1 < questions.length) {
      setQi(qi + 1);
    } else {
      startScoring(next);
    }
  }

  function startScoring(finalAnswers) {
    setStage("scoring");
    timers.current.scan = setInterval(() => {
      setScanNum(Math.floor(Math.random() * 100));
    }, 55);
    timers.current.done = setTimeout(() => {
      clearInterval(timers.current.scan);
      const pct = scoreToPercent(finalAnswers);
      const tier = tierForPercent(pct);
      router.push(`/results?score=${pct}&tag=${tier.tag}`);
    }, 2200);
  }

  const current = questions[qi] || questions[0];
  const total = questions.length;
  const progress = Math.round((qi / total) * 100);

  return (
    <div className="shell">
      <Head>
        <title>Sovereign Score · Diagnostic</title>
        <meta
          name="description"
          content="A 5-question read on how much of your life you actually govern."
        />
      </Head>
      <div className="fx-overlay" />

      <header className="bar">
        <div className="brand">
          <span className="glyph">❖</span>
          <span>Sovereign Score</span>
        </div>
      </header>

      <div className="stage">
        <div className="col">
          {stage === "intro" && (
            <div className="fade">
              <div className="hero-glyph">❖</div>
              <div className="eyebrow" style={{ marginBottom: 20 }}>
                Sovereign Score · Diagnostic
              </div>
              <h1 className="display" style={{ fontSize: "clamp(34px,6.5vw,58px)", lineHeight: 1.02, margin: "0 0 20px", textWrap: "balance" }}>
                Where Do You Actually Stand?
              </h1>
              <p className="lede">
                A 5-question read on how much of your life you actually govern — and how
                much is running on someone else&apos;s autopilot.
              </p>
              <button className="cta" onClick={begin}>
                Begin the diagnostic <span aria-hidden>→</span>
              </button>
              <div className="fineprint">5 questions · ~60 seconds · first instinct wins</div>
            </div>
          )}

          {stage === "quiz" && (
            <div className="fade" key={qi}>
              <div className="qmeta">
                <span>
                  Question {String(qi + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
                <span>{progress}% in</span>
              </div>
              <div className="track">
                <div className="track-fill" style={{ width: `${progress}%` }} />
              </div>
              <h2 className="display" style={{ fontSize: "clamp(22px,4vw,32px)", lineHeight: 1.18, margin: "0 0 30px", textWrap: "pretty" }}>
                {current.q}
              </h2>
              <div className="opts">
                {current.options.map((o, i) => (
                  <button key={i} className="opt" onClick={() => pick(o.score)}>
                    <span className="opt-letter">{"ABC"[i]}</span>
                    <span>{o.label}</span>
                  </button>
                ))}
              </div>
              <div className="fineprint up">Answer fast — first instinct wins</div>
            </div>
          )}

          {stage === "scoring" && (
            <div className="fade">
              <div className="eyebrow" style={{ marginBottom: 6 }}>Compiling</div>
              <div className="scan">{String(scanNum).padStart(2, "0")}</div>
              <div style={{ fontSize: 18, marginBottom: 10 }}>
                Calculating your Sovereign Score…
              </div>
              <div style={{ fontSize: 13, color: "var(--dim)", letterSpacing: "0.04em" }}>
                Cross-referencing 5 signals against the sovereignty index
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .bar {
          position: sticky;
          top: 0;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: space-between;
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
        .hero-glyph {
          font-size: 46px;
          color: var(--accent);
          margin-bottom: 22px;
          filter: drop-shadow(0 0 20px var(--accent-soft));
        }
        .lede {
          font-size: 17px;
          line-height: 1.55;
          color: var(--dim);
          max-width: 440px;
          margin: 0 auto 34px;
          text-wrap: pretty;
        }
        .cta {
          appearance: none;
          border: 1px solid var(--accent);
          background: var(--accent-soft);
          color: var(--fg);
          font-size: 15px;
          letter-spacing: 0.02em;
          padding: 15px 28px;
          border-radius: 11px;
          cursor: pointer;
          display: inline-flex;
          gap: 10px;
          align-items: center;
          transition: all 0.2s;
        }
        .cta:hover {
          background: var(--accent);
          color: var(--bg);
        }
        .fineprint {
          margin-top: 24px;
          font-size: 12.5px;
          letter-spacing: 0.05em;
          color: var(--dim);
          opacity: 0.8;
        }
        .fineprint.up {
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        .qmeta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--dim);
          margin-bottom: 14px;
        }
        .track {
          height: 3px;
          width: 100%;
          background: var(--border);
          border-radius: 2px;
          overflow: hidden;
          margin-bottom: 38px;
        }
        .track-fill {
          height: 100%;
          background: var(--accent);
          border-radius: 2px;
          transition: width 0.45s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .opts {
          display: flex;
          flex-direction: column;
          gap: 12px;
          text-align: left;
        }
        .opt {
          appearance: none;
          display: flex;
          align-items: center;
          gap: 16px;
          width: 100%;
          border: 1px solid var(--border);
          background: var(--panel);
          color: var(--fg);
          font-size: 16px;
          line-height: 1.4;
          padding: 17px 19px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.18s;
          text-align: left;
        }
        .opt:hover {
          border-color: var(--accent);
          background: var(--accent-soft);
          transform: translateX(4px);
        }
        .opt-letter {
          flex: none;
          width: 30px;
          height: 30px;
          border-radius: 8px;
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          color: var(--dim);
          font-family: var(--display);
        }
        .scan {
          font-family: var(--display);
          font-size: clamp(70px, 18vw, 130px);
          font-weight: 600;
          color: var(--accent);
          line-height: 1;
          margin: 14px 0 24px;
          font-variant-numeric: tabular-nums;
          filter: drop-shadow(0 0 26px var(--accent-soft));
          animation: pulse 1.2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
