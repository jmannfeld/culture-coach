import React from "react";
import Card from "./Card.jsx";

export default function BatchFormYogurt({ onAdd }) {
  const [milkType, setMilkType] = React.useState("whole milk");
  const [tempF, setTempF] = React.useState(110);
  const [duration, setDuration] = React.useState(8);
  const [setScore, setSetScore] = React.useState(4);
  const [notes, setNotes] = React.useState("");

  return (
    <Card title="Log a yogurt batch">
      <div
        className="grid"
        style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }}
      >
        <div>
          <label>Milk type</label>
          <input
            className="input"
            value={milkType}
            onChange={(e) => setMilkType(e.target.value)}
          />
        </div>
        <div>
          <label>Temp (°F)</label>
          <input
            className="input"
            type="number"
            value={tempF}
            onChange={(e) => setTempF(Number(e.target.value))}
          />
        </div>
        <div>
          <label>Duration (hours)</label>
          <input
            className="input"
            type="number"
            step="0.5"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
          />
        </div>

        <div>
          <label>Set score (1–5)</label>
          <input
            className="input"
            type="number"
            min="1"
            max="5"
            value={setScore}
            onChange={(e) => setSetScore(Number(e.target.value))}
          />
        </div>

        <div style={{ gridColumn: "1 / -1" }}>
          <label>Notes</label>
          <textarea
            className="input"
            rows="3"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      </div>

      <div
        className="row"
        style={{ marginTop: 12, justifyContent: "flex-end" }}
      >
        <button
          className="btn primary"
          onClick={() => {
            onAdd({
              type: "yogurt",
              milk_type: milkType,
              temp_f: tempF,
              duration_h: duration,
              set_score: setScore,
              notes,
            });
            setNotes("");
          }}
        >
          Save
        </button>
      </div>
    </Card>
  );
}
