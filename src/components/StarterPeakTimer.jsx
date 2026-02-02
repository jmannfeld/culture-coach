import React from "react";
import Card from "./Card.jsx";

function calculatePeakWindow(tempF, ratio, ryePct) {
  // Base time at 78°F
  let baseHours = 8;

  // Temperature adjustment: every 5°F changes time by ~20%
  const tempDelta = tempF - 78;
  const tempFactor = Math.pow(0.8, tempDelta / 5);

  // Ratio adjustment: higher ratios (more food) = slower
  const totalRatio = ratio.water + ratio.flour;
  const ratioFactor = totalRatio / 120; // baseline 1:3:3 = 120g

  // Rye adjustment: rye ferments faster
  const ryeFactor = 1 - (ryePct / 100) * 0.2;

  baseHours = baseHours * tempFactor * ratioFactor * ryeFactor;

  // Return window (early, peak)
  return {
    earlyHours: Math.max(2, baseHours * 0.75),
    peakHours: baseHours,
    lateHours: baseHours * 1.25,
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

export default function StarterPeakTimer({ onLog }) {
  const [starterG, setStarterG] = React.useState(() => {
    const stored = localStorage.getItem("starterPeakTimer_starterG");
    return stored ? Number(stored) : 10;
  });
  const [waterG, setWaterG] = React.useState(() => {
    const stored = localStorage.getItem("starterPeakTimer_waterG");
    return stored ? Number(stored) : 40;
  });
  const [flourG, setFlourG] = React.useState(() => {
    const stored = localStorage.getItem("starterPeakTimer_flourG");
    return stored ? Number(stored) : 40;
  });
  const [ryePct, setRyePct] = React.useState(() => {
    const stored = localStorage.getItem("starterPeakTimer_ryePct");
    return stored ? Number(stored) : 0;
  });
  const [tempF, setTempF] = React.useState(() => {
    const stored = localStorage.getItem("starterPeakTimer_tempF");
    return stored ? Number(stored) : 68;
  });
  const [startTime, setStartTime] = React.useState(() => {
    return localStorage.getItem("starterPeakTimer_startTime") || null;
  });
  const [adjustedHours, setAdjustedHours] = React.useState(() => {
    const stored = localStorage.getItem("starterPeakTimer_adjustedHours");
    return stored ? Number(stored) : 0;
  });
  const [showAdjust, setShowAdjust] = React.useState(false);
  const [adjustInput, setAdjustInput] = React.useState("");
  const [currentTime, setCurrentTime] = React.useState(Date.now());

  // Save timer state to localStorage
  React.useEffect(() => {
    if (startTime) {
      localStorage.setItem("starterPeakTimer_startTime", startTime);
      localStorage.setItem("starterPeakTimer_starterG", starterG.toString());
      localStorage.setItem("starterPeakTimer_waterG", waterG.toString());
      localStorage.setItem("starterPeakTimer_flourG", flourG.toString());
      localStorage.setItem("starterPeakTimer_ryePct", ryePct.toString());
      localStorage.setItem("starterPeakTimer_tempF", tempF.toString());
      localStorage.setItem(
        "starterPeakTimer_adjustedHours",
        adjustedHours.toString(),
      );
    } else {
      localStorage.removeItem("starterPeakTimer_startTime");
      localStorage.removeItem("starterPeakTimer_adjustedHours");
    }
  }, [startTime, starterG, waterG, flourG, ryePct, tempF, adjustedHours]);

  // Update current time periodically when timer is active
  React.useEffect(() => {
    if (!startTime) return;
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 60000); // Update every minute
    return () => clearInterval(interval);
  }, [startTime]);

  const window = React.useMemo(() => {
    return calculatePeakWindow(
      Number(tempF) || 68,
      { water: Number(waterG) || 0, flour: Number(flourG) || 0 },
      Number(ryePct) || 0,
    );
  }, [tempF, waterG, flourG, ryePct]);

  const times = React.useMemo(() => {
    const start = startTime ? new Date(startTime) : new Date();
    // Subtract adjusted hours from the start time to account for late start
    const adjustedStart = new Date(start.getTime() - adjustedHours * 3600000);
    return {
      early: addHours(adjustedStart, window.earlyHours),
      peak: addHours(adjustedStart, window.peakHours),
      late: addHours(adjustedStart, window.lateHours),
    };
  }, [startTime, window, adjustedHours]);

  const elapsed = React.useMemo(() => {
    if (!startTime) return null;
    const totalMs =
      Date.now() - new Date(startTime).getTime() + adjustedHours * 3600000;
    const hours = Math.floor(totalMs / 3600000);
    const minutes = Math.floor((totalMs % 3600000) / 60000);
    return { hours, minutes, text: `${hours}h ${minutes}m` };
  }, [startTime, adjustedHours, currentTime]);

  const handleStart = () => {
    setStartTime(new Date().toISOString());
  };

  const handleReset = () => {
    setStartTime(null);
    setAdjustedHours(0);
    setShowAdjust(false);
    setAdjustInput("");
  };

  const handleAdjust = () => {
    const hours = parseFloat(adjustInput) || 0;
    setAdjustedHours(hours);
    setShowAdjust(false);
    setAdjustInput("");
  };

  const handleLogBatch = () => {
    if (onLog) {
      onLog({
        type: "starter",
        starter_g: starterG,
        water_g: waterG,
        flour_g: flourG,
        rye_pct: ryePct,
        temp_f: tempF,
        expected_peak_h: window.peakHours,
        started_at: startTime,
        notes: `Started ${new Date(startTime).toLocaleString()}`,
      });
    }
  };

  return (
    <Card
      title="Starter Peak Timer"
      right={<span className="badge">{startTime ? "Active" : "Ready"}</span>}
    >
      <div className="grid" style={{ gap: 10 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 8,
          }}
        >
          <div>
            <label>Starter (g)</label>
            <input
              className="input"
              type="number"
              value={starterG}
              onFocus={(e) => e.target.select()}
              onChange={(e) => {
                const val = e.target.value;
                setStarterG(val === "" ? "" : parseInt(val, 10) || "");
              }}
              disabled={!!startTime}
            />
          </div>
          <div>
            <label>Water (g)</label>
            <input
              className="input"
              type="number"
              value={waterG}
              onFocus={(e) => e.target.select()}
              onChange={(e) => {
                const val = e.target.value;
                setWaterG(val === "" ? "" : parseInt(val, 10) || "");
              }}
              disabled={!!startTime}
            />
          </div>
          <div>
            <label>Flour (g)</label>
            <input
              className="input"
              type="number"
              value={flourG}
              onFocus={(e) => e.target.select()}
              onChange={(e) => {
                const val = e.target.value;
                setFlourG(val === "" ? "" : parseInt(val, 10) || "");
              }}
              disabled={!!startTime}
            />
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: 8,
          }}
        >
          <div>
            <label>Rye %</label>
            <input
              className="input"
              type="number"
              min="0"
              max="100"
              value={ryePct}
              onFocus={(e) => e.target.select()}
              onChange={(e) => {
                const val = e.target.value;
                setRyePct(val === "" ? "" : parseInt(val, 10) || "");
              }}
              disabled={!!startTime}
            />
          </div>
          <div>
            <label>Temp (°F)</label>
            <input
              className="input"
              type="number"
              value={tempF}
              onFocus={(e) => e.target.select()}
              onChange={(e) => {
                const val = e.target.value;
                setTempF(val === "" ? "" : parseInt(val, 10) || "");
              }}
              disabled={!!startTime}
            />
          </div>
        </div>

        <div
          style={{
            background: "rgba(59, 130, 246, 0.1)",
            padding: 12,
            borderRadius: 8,
            marginTop: 8,
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: 8 }}>
            Expected Peak Window
          </div>
          {startTime && elapsed && (
            <div style={{ marginBottom: 12, fontSize: 13 }}>
              <strong>Elapsed:</strong> {elapsed.text}
              {!showAdjust && (
                <button
                  className="btn"
                  style={{
                    marginLeft: 8,
                    padding: "2px 8px",
                    fontSize: 12,
                  }}
                  onClick={() => {
                    setShowAdjust(true);
                    setAdjustInput(adjustedHours.toString());
                  }}
                >
                  Adjust
                </button>
              )}
              {showAdjust && (
                <div
                  style={{
                    marginTop: 8,
                    display: "flex",
                    gap: 8,
                    alignItems: "center",
                  }}
                >
                  <input
                    className="input"
                    type="number"
                    step="0.5"
                    placeholder="Hours already elapsed"
                    value={adjustInput}
                    onChange={(e) => setAdjustInput(e.target.value)}
                    style={{ flex: 1, padding: "4px 8px", fontSize: 13 }}
                    autoFocus
                  />
                  <button
                    className="btn primary"
                    style={{ padding: "4px 12px", fontSize: 12 }}
                    onClick={handleAdjust}
                  >
                    Save
                  </button>
                  <button
                    className="btn"
                    style={{ padding: "4px 12px", fontSize: 12 }}
                    onClick={() => {
                      setShowAdjust(false);
                      setAdjustInput("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 8,
              fontSize: 13,
            }}
          >
            <div>
              <div className="small">Check Early</div>
              <div style={{ fontWeight: 600 }}>
                {formatHours(window.earlyHours)}
              </div>
              <div className="small">
                {times.early.toLocaleTimeString([], {
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </div>
            </div>
            <div>
              <div className="small">Peak</div>
              <div style={{ fontWeight: 700, color: "rgb(59, 130, 246)" }}>
                {formatHours(window.peakHours)}
              </div>
              <div className="small">
                {times.peak.toLocaleTimeString([], {
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </div>
            </div>
            <div>
              <div className="small">Latest</div>
              <div style={{ fontWeight: 600 }}>
                {formatHours(window.lateHours)}
              </div>
              <div className="small">
                {times.late.toLocaleTimeString([], {
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="row" style={{ gap: 8, marginTop: 8 }}>
          {!startTime ? (
            <button className="btn primary" onClick={handleStart}>
              Start Timer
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
          Tip: Ratio is {starterG || 0}:{waterG || 0}:{flourG || 0} (1:
          {((Number(waterG) || 0) / (Number(starterG) || 1)).toFixed(0)}:
          {((Number(flourG) || 0) / (Number(starterG) || 1)).toFixed(0)})
        </div>
      </div>
    </Card>
  );
}
