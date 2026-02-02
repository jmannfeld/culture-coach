import React from "react";
import Card from "./Card.jsx";

export default function BatchFormStarter({ onAdd }) {
  const [starter, setStarter] = React.useState(20);
  const [water, setWater] = React.useState(60);
  const [flour, setFlour] = React.useState(60);
  const [ryePct, setRyePct] = React.useState(20);
  const [tempF, setTempF] = React.useState(78);
  const [riseFactor, setRiseFactor] = React.useState(2.0);
  const [timeToPeak, setTimeToPeak] = React.useState(8);
  const [notes, setNotes] = React.useState("");

  return (
    <Card title="Log a starter feeding">
      <div
        className="grid"
        style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }}
      >
        <div>
          <label>Starter (g)</label>
          <input
            className="input"
            type="number"
            value={starter}
            onChange={(e) => setStarter(Number(e.target.value))}
          />
        </div>
        <div>
          <label>Water (g)</label>
          <input
            className="input"
            type="number"
            value={water}
            onChange={(e) => setWater(Number(e.target.value))}
          />
        </div>
        <div>
          <label>Flour (g)</label>
          <input
            className="input"
            type="number"
            value={flour}
            onChange={(e) => setFlour(Number(e.target.value))}
          />
        </div>

        <div>
          <label>Rye % of flour</label>
          <input
            className="input"
            type="number"
            min="0"
            max="100"
            value={ryePct}
            onChange={(e) => setRyePct(Number(e.target.value))}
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
          <label>Rise factor (e.g., 2.0)</label>
          <input
            className="input"
            type="number"
            step="0.1"
            value={riseFactor}
            onChange={(e) => setRiseFactor(Number(e.target.value))}
          />
        </div>

        <div>
          <label>Time to peak (hours)</label>
          <input
            className="input"
            type="number"
            step="0.5"
            value={timeToPeak}
            onChange={(e) => setTimeToPeak(Number(e.target.value))}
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
        style={{ marginTop: 12, justifyContent: "space-between" }}
      >
        <div className="small">
          Ratio is implied by grams: {starter}:{water}:{flour}
        </div>
        <button
          className="btn primary"
          onClick={() => {
            onAdd({
              type: "starter",
              starter_g: starter,
              water_g: water,
              flour_g: flour,
              rye_pct: ryePct,
              temp_f: tempF,
              rise_factor: riseFactor,
              time_to_peak_h: timeToPeak,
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
