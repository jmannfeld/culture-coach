import React from "react";
import Card from "./Card.jsx";

function calculateJarSize(starterGrams, expectedRise) {
  const finalVolume = starterGrams * expectedRise;

  // Assume density ~1.2 g/mL for starter
  const finalVolumeMl = finalVolume / 1.2;

  // Recommend 30% headroom for safety
  const recommendedMl = finalVolumeMl * 1.3;

  // Common jar sizes in oz
  const jarSizes = [4, 8, 12, 16, 24, 32];
  const recommendedOz = recommendedMl / 29.5735; // mL to oz

  const suggestedJar =
    jarSizes.find((size) => size >= recommendedOz) ||
    jarSizes[jarSizes.length - 1];

  return {
    starterVolumeMl: starterGrams / 1.2,
    finalVolumeMl: finalVolumeMl,
    recommendedMl: recommendedMl,
    recommendedOz: recommendedOz,
    suggestedJarOz: suggestedJar,
    headroomPct: 30,
  };
}

export default function JarSizeChecker() {
  const [starterG, setStarterG] = React.useState(20);
  const [waterG, setWaterG] = React.useState(60);
  const [flourG, setFlourG] = React.useState(60);
  const [expectedRise, setExpectedRise] = React.useState(2.0);

  const totalStarterG =
    (Number(starterG) || 0) + (Number(waterG) || 0) + (Number(flourG) || 0);

  const result = React.useMemo(() => {
    return calculateJarSize(totalStarterG, Number(expectedRise) || 2.0);
  }, [totalStarterG, expectedRise]);

  const isSafe = (jarOz) => {
    const jarMl = jarOz * 29.5735;
    return jarMl >= result.recommendedMl;
  };

  return (
    <Card title="Jar Size Checker">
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
            />
          </div>
        </div>

        <div>
          <label>Expected rise (e.g., 2.0x = double)</label>
          <input
            className="input"
            type="number"
            step="0.1"
            min="1.5"
            max="4"
            value={expectedRise}
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
              const val = e.target.value;
              setExpectedRise(val === "" ? "" : parseFloat(val) || "");
            }}
          />
        </div>

        <div
          style={{
            background: "rgba(16, 185, 129, 0.1)",
            padding: 12,
            borderRadius: 8,
            marginTop: 8,
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: 8 }}>
            Volume Analysis
          </div>

          <div style={{ fontSize: 13, marginBottom: 12 }}>
            <div
              className="row"
              style={{ justifyContent: "space-between", marginBottom: 4 }}
            >
              <span>Total starter:</span>
              <strong>
                {totalStarterG}g ({Math.round(result.starterVolumeMl)}mL)
              </strong>
            </div>
            <div
              className="row"
              style={{ justifyContent: "space-between", marginBottom: 4 }}
            >
              <span>After {expectedRise}x rise:</span>
              <strong>{Math.round(result.finalVolumeMl)}mL</strong>
            </div>
            <div
              className="row"
              style={{ justifyContent: "space-between", marginBottom: 4 }}
            >
              <span>With 30% headroom:</span>
              <strong style={{ color: "rgb(16, 185, 129)" }}>
                {Math.round(result.recommendedMl)}mL
              </strong>
            </div>
          </div>

          <div
            style={{
              borderTop: "1px solid rgba(0,0,0,0.1)",
              paddingTop: 12,
              marginTop: 8,
            }}
          >
            <div style={{ fontWeight: 600, marginBottom: 8 }}>
              Jar Recommendations
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 6,
                fontSize: 13,
              }}
            >
              {[8, 12, 16, 24, 32].map((oz) => {
                const safe = isSafe(oz);
                const ml = Math.round(oz * 29.5735);
                return (
                  <div
                    key={oz}
                    style={{
                      padding: "6px 8px",
                      background: safe
                        ? "rgba(16, 185, 129, 0.2)"
                        : "rgba(239, 68, 68, 0.1)",
                      borderRadius: 4,
                      textAlign: "center",
                      border:
                        oz === result.suggestedJarOz
                          ? "2px solid rgb(16, 185, 129)"
                          : "none",
                    }}
                  >
                    <div style={{ fontWeight: 600 }}>{oz}oz</div>
                    <div className="small">{ml}mL</div>
                    <div className="small">
                      {safe ? "✓ Safe" : "✗ Too small"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              marginTop: 12,
              padding: 8,
              background: "rgba(16, 185, 129, 0.2)",
              borderRadius: 4,
              textAlign: "center",
              fontWeight: 600,
            }}
          >
            Recommended: {result.suggestedJarOz}oz jar or larger
          </div>
        </div>

        <div className="small" style={{ marginTop: 4 }}>
          Tip: 30% headroom prevents overflow. Active starter can grow quickly!
        </div>
      </div>
    </Card>
  );
}
