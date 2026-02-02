import React from "react";
import Card from "./Card.jsx";

const TANG_PRESETS = {
  mild: { label: "Mild", baseHours: 6, description: "Gentle tang, creamy" },
  medium: { label: "Medium", baseHours: 8, description: "Balanced flavor" },
  tangy: { label: "Tangy", baseHours: 10, description: "Bold, tart" },
};

function calculateIncubationTime(tangLevel, tempF) {
  const preset = TANG_PRESETS[tangLevel];
  let hours = preset.baseHours;

  // Temperature adjustment: warmer = faster
  // Baseline is 110°F
  const tempDelta = tempF - 110;

  // Every 5°F changes time by ~15%
  const tempFactor = Math.pow(0.85, tempDelta / 5);
  hours = hours * tempFactor;

  return {
    hours: Math.max(4, Math.min(14, hours)),
    preset: preset,
  };
}

function formatHours(hours) {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

function addHours(date, hours) {
  return new Date(date.getTime() + hours * 3600000);
}

export default function YogurtIncubationTimer({ onLog }) {
  const [tangLevel, setTangLevel] = React.useState("medium");
  const [tempF, setTempF] = React.useState(110);
  const [milkType, setMilkType] = React.useState("whole milk");
  const [startTime, setStartTime] = React.useState(null);

  const calculation = React.useMemo(() => {
    return calculateIncubationTime(tangLevel, tempF);
  }, [tangLevel, tempF]);

  const endTime = React.useMemo(() => {
    if (!startTime) return null;
    return addHours(new Date(startTime), calculation.hours);
  }, [startTime, calculation.hours]);

  const [currentTime, setCurrentTime] = React.useState(Date.now());

  React.useEffect(() => {
    if (!startTime) return;
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, [startTime]);

  const remainingMs = endTime ? endTime.getTime() - currentTime : 0;
  const isDone = startTime && remainingMs <= 0;

  const handleStart = () => {
    setStartTime(new Date().toISOString());
  };

  const handleReset = () => {
    setStartTime(null);
  };

  const handleLogBatch = () => {
    if (onLog) {
      onLog({
        type: "yogurt",
        milk_type: milkType,
        temp_f: tempF,
        duration_h: calculation.hours,
        tang_level: tangLevel,
        started_at: startTime,
        notes: `Started ${new Date(startTime).toLocaleString()}, targeting ${calculation.preset.label} tang`,
      });
    }
  };

  return (
    <Card
      title="Yogurt Incubation Timer"
      right={
        <span
          className="badge"
          style={{
            background: isDone
              ? "rgb(16, 185, 129)"
              : startTime
                ? "rgb(59, 130, 246)"
                : "white",
            color: isDone || startTime ? "white" : "inherit",
          }}
        >
          {isDone ? "Done!" : startTime ? "Incubating" : "Ready"}
        </span>
      }
    >
      <div className="grid" style={{ gap: 10 }}>
        <div>
          <label>Milk type</label>
          <input
            className="input"
            value={milkType}
            onChange={(e) => setMilkType(e.target.value)}
            disabled={!!startTime}
          />
        </div>

        <div>
          <label>Target tang level</label>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 8,
              marginTop: 4,
            }}
          >
            {Object.entries(TANG_PRESETS).map(([key, preset]) => (
              <button
                key={key}
                className="btn"
                style={{
                  background:
                    tangLevel === key ? "rgb(59, 130, 246)" : "transparent",
                  color: tangLevel === key ? "white" : "inherit",
                  border:
                    tangLevel === key ? "none" : "1px solid rgba(0,0,0,0.2)",
                }}
                onClick={() => setTangLevel(key)}
                disabled={!!startTime}
              >
                <div style={{ fontWeight: 600 }}>{preset.label}</div>
                <div style={{ fontSize: 11, opacity: 0.8 }}>
                  {preset.baseHours}h base
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label>Incubation temp (°F)</label>
          <input
            className="input"
            type="number"
            value={tempF}
            onChange={(e) => setTempF(Number(e.target.value))}
            disabled={!!startTime}
          />
          <div className="small" style={{ marginTop: 4 }}>
            Sweet spot: 105-115°F. Higher = faster fermentation.
          </div>
        </div>

        <div
          style={{
            background: "rgba(139, 92, 246, 0.1)",
            padding: 12,
            borderRadius: 8,
            marginTop: 8,
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: 8 }}>
            {calculation.preset.label} — {calculation.preset.description}
          </div>

          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              marginBottom: 8,
              color: "rgb(139, 92, 246)",
            }}
          >
            {formatHours(calculation.hours)}
          </div>

          {startTime && endTime && (
            <>
              <div style={{ fontSize: 13, marginBottom: 4 }}>
                <strong>Started:</strong> {new Date(startTime).toLocaleString()}
              </div>
              <div style={{ fontSize: 13, marginBottom: 4 }}>
                <strong>Target finish:</strong> {endTime.toLocaleString()}
              </div>
              {!isDone && (
                <div
                  style={{
                    fontSize: 13,
                    color: "rgb(139, 92, 246)",
                    fontWeight: 600,
                  }}
                >
                  {formatHours(remainingMs / 3600000)} remaining
                </div>
              )}
              {isDone && (
                <div
                  style={{
                    marginTop: 8,
                    padding: 8,
                    background: "rgba(16, 185, 129, 0.2)",
                    borderRadius: 4,
                    fontWeight: 600,
                    color: "rgb(16, 185, 129)",
                  }}
                >
                  ✓ Yogurt is ready! Refrigerate to stop fermentation.
                </div>
              )}
            </>
          )}
        </div>

        <div className="row" style={{ gap: 8, marginTop: 8 }}>
          {!startTime ? (
            <button className="btn primary" onClick={handleStart}>
              Start Incubation
            </button>
          ) : (
            <>
              <button className="btn primary" onClick={handleLogBatch}>
                Log This Batch
              </button>
              <button className="btn" onClick={handleReset}>
                Reset
              </button>
            </>
          )}
        </div>

        <div className="small" style={{ marginTop: 4 }}>
          Tip: Taste-test after suggested time. You can always incubate longer
          for more tang.
        </div>
      </div>
    </Card>
  );
}
