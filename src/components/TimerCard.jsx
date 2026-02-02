import React from "react";
import Card from "./Card.jsx";

function pad2(n) {
  return String(n).padStart(2, "0");
}

function formatMs(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${pad2(h)}:${pad2(m)}:${pad2(s)}`;
}

export default function TimerCard({ title, initialMinutes = 30 }) {
  const [minutes, setMinutes] = React.useState(initialMinutes);
  const [running, setRunning] = React.useState(false);
  const [endsAt, setEndsAt] = React.useState(null);

  React.useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {}, 250);
    return () => clearInterval(id);
  }, [running]);

  const remainingMs = React.useMemo(() => {
    if (!running || !endsAt) return minutes * 60 * 1000;
    return endsAt - Date.now();
  }, [running, endsAt, minutes]);

  const done = running && remainingMs <= 0;

  return (
    <Card
      title={title}
      right={
        <span className="badge">
          {done ? "Done" : running ? "Running" : "Ready"}
        </span>
      }
    >
      <div style={{ fontSize: 34, fontWeight: 900, marginBottom: 10 }}>
        {formatMs(remainingMs)}
      </div>

      <div className="row">
        <div style={{ width: 120 }}>
          <label>Minutes</label>
          <input
            className="input"
            type="number"
            min="1"
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value || 1))}
            disabled={running}
          />
        </div>

        <button
          className="btn primary"
          onClick={() => {
            setEndsAt(Date.now() + minutes * 60 * 1000);
            setRunning(true);
          }}
          disabled={running}
        >
          Start
        </button>

        <button
          className="btn"
          onClick={() => {
            setRunning(false);
            setEndsAt(null);
          }}
        >
          Reset
        </button>
      </div>

      <div className="small" style={{ marginTop: 10 }}>
        Tip: you can create separate timers for starter peak checks and yogurt
        incubation.
      </div>
    </Card>
  );
}
