import React from "react";
import Card from "./Card.jsx";
import { coach } from "../lib/coachApi.js";

export default function CoachPanel({ latestStarter, latestYogurt }) {
  const [goal, setGoal] = React.useState("stronger-starter");
  const [message, setMessage] = React.useState("");
  const [result, setResult] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  async function onAsk() {
    setLoading(true);
    try {
      const payload = {
        goal,
        userMessage: message,
        context: { lastStarter: latestStarter, lastYogurt: latestYogurt },
      };
      const res = await coach(payload);
      setResult(res);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card title="Coach">
      <div className="grid" style={{ gap: 10 }}>
        <div>
          <label>Goal</label>
          <select
            className="input"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          >
            <option value="stronger-starter">Make starter stronger</option>
            <option value="predict-peak">Predict starter peak</option>
            <option value="plan-bake-day">Plan a bake day</option>
            <option value="fix-yogurt">Fix yogurt issues</option>
          </select>
        </div>

        <div>
          <label>Message</label>
          <textarea
            className="input"
            rows="3"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="e.g., My starter only rose ~1.5x at 70°F. What should I do next?"
          />
        </div>

        <div className="row" style={{ justifyContent: "space-between" }}>
          <div className="small">
            Context: {latestStarter ? "starter ✅" : "starter —"} /{" "}
            {latestYogurt ? "yogurt ✅" : "yogurt —"}
          </div>
          <button className="btn primary" onClick={onAsk} disabled={loading}>
            {loading ? "Thinking…" : "Ask Coach"}
          </button>
        </div>

        {result ? (
          <>
            <div className="hr" />
            <div style={{ fontWeight: 900, marginBottom: 6 }}>Summary</div>
            <div>{result.summary}</div>

            <div className="hr" />
            <div style={{ fontWeight: 900, marginBottom: 6 }}>Next steps</div>
            <div className="grid" style={{ gap: 8 }}>
              {(result.next_steps || []).map((s, idx) => (
                <div
                  key={idx}
                  style={{
                    border: "1px solid #e5e7eb",
                    borderRadius: 12,
                    padding: 10,
                  }}
                >
                  <div style={{ fontWeight: 900 }}>{s.title}</div>
                  <div className="small">{s.detail}</div>
                </div>
              ))}
            </div>

            <div className="hr" />
            <div className="row">
              <span className="badge">
                Peak window:{" "}
                {(result.estimates?.peak_window_hours || []).join("–")}h
              </span>
              <span className="badge">
                Overflow risk: {result.estimates?.overflow_risk || "unknown"}
              </span>
            </div>

            {result.followups?.length ? (
              <>
                <div className="hr" />
                <div style={{ fontWeight: 900, marginBottom: 6 }}>
                  Follow-ups
                </div>
                <div className="grid" style={{ gap: 8 }}>
                  {result.followups.map((q, idx) => (
                    <button
                      key={idx}
                      className="btn"
                      onClick={() =>
                        setMessage((prev) => (prev ? prev + "\n" : "") + q)
                      }
                    >
                      + {q}
                    </button>
                  ))}
                </div>
              </>
            ) : null}
          </>
        ) : null}
      </div>
    </Card>
  );
}
