import React from "react";
import Card from "./Card.jsx";

function formatDate(isoString) {
  const date = new Date(isoString);
  return (
    date.toLocaleDateString() +
    " " +
    date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  );
}

export default function BatchLogTable({ batches, onRemove }) {
  const [filter, setFilter] = React.useState("all"); // all, starter, yogurt

  const filteredBatches = React.useMemo(() => {
    if (filter === "all") return batches;
    return batches.filter((b) => b.type === filter);
  }, [batches, filter]);

  if (batches.length === 0) {
    return (
      <Card title="Batch History">
        <div
          style={{
            textAlign: "center",
            padding: "40px 20px",
            color: "rgba(0,0,0,0.4)",
          }}
        >
          <div style={{ fontSize: 48, marginBottom: 12 }}>📝</div>
          <div>No batches logged yet</div>
          <div className="small" style={{ marginTop: 8 }}>
            Use the forms above to log your starter and yogurt batches
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card
      title="Batch History"
      right={
        <span className="badge">
          {filteredBatches.length} batch
          {filteredBatches.length !== 1 ? "es" : ""}
        </span>
      }
    >
      <div className="grid" style={{ gap: 10 }}>
        <div className="row" style={{ gap: 8 }}>
          <button
            className="btn"
            style={{
              background:
                filter === "all" ? "rgb(59, 130, 246)" : "transparent",
              color: filter === "all" ? "white" : "inherit",
              border: filter === "all" ? "none" : "1px solid rgba(0,0,0,0.2)",
            }}
            onClick={() => setFilter("all")}
          >
            All ({batches.length})
          </button>
          <button
            className="btn"
            style={{
              background:
                filter === "starter" ? "rgb(59, 130, 246)" : "transparent",
              color: filter === "starter" ? "white" : "inherit",
              border:
                filter === "starter" ? "none" : "1px solid rgba(0,0,0,0.2)",
            }}
            onClick={() => setFilter("starter")}
          >
            Starter ({batches.filter((b) => b.type === "starter").length})
          </button>
          <button
            className="btn"
            style={{
              background:
                filter === "yogurt" ? "rgb(59, 130, 246)" : "transparent",
              color: filter === "yogurt" ? "white" : "inherit",
              border:
                filter === "yogurt" ? "none" : "1px solid rgba(0,0,0,0.2)",
            }}
            onClick={() => setFilter("yogurt")}
          >
            Yogurt ({batches.filter((b) => b.type === "yogurt").length})
          </button>
        </div>

        <div
          style={{
            maxHeight: 500,
            overflowY: "auto",
            border: "1px solid rgba(0,0,0,0.1)",
            borderRadius: 8,
          }}
        >
          {filteredBatches.map((batch) => (
            <div
              key={batch.id}
              style={{
                padding: 12,
                borderBottom: "1px solid rgba(0,0,0,0.05)",
                background: "white",
              }}
            >
              <div
                className="row"
                style={{ justifyContent: "space-between", marginBottom: 8 }}
              >
                <div className="row" style={{ gap: 8 }}>
                  <span
                    className="badge"
                    style={{
                      background:
                        batch.type === "starter"
                          ? "rgb(16, 185, 129)"
                          : "rgb(139, 92, 246)",
                      color: "white",
                    }}
                  >
                    {batch.type === "starter" ? "🍞 Starter" : "🥛 Yogurt"}
                  </span>
                  <span className="small" style={{ color: "rgba(0,0,0,0.5)" }}>
                    {formatDate(batch.createdAt)}
                  </span>
                </div>
                {onRemove && (
                  <button
                    className="btn"
                    style={{
                      padding: "2px 8px",
                      fontSize: 12,
                      color: "rgb(239, 68, 68)",
                    }}
                    onClick={() => onRemove(batch.id)}
                  >
                    Remove
                  </button>
                )}
              </div>

              {batch.type === "starter" && (
                <div style={{ fontSize: 13 }}>
                  <div className="row" style={{ gap: 16, flexWrap: "wrap" }}>
                    <span>
                      <strong>Ratio:</strong> {batch.starter_g}:{batch.water_g}:
                      {batch.flour_g}
                    </span>
                    {batch.rye_pct > 0 && (
                      <span>
                        <strong>Rye:</strong> {batch.rye_pct}%
                      </span>
                    )}
                    <span>
                      <strong>Temp:</strong> {batch.temp_f}°F
                    </span>
                    {batch.time_to_peak_h && (
                      <span>
                        <strong>Peak:</strong> {batch.time_to_peak_h}h
                      </span>
                    )}
                    {batch.rise_factor && (
                      <span>
                        <strong>Rise:</strong> {batch.rise_factor}x
                      </span>
                    )}
                    {batch.expected_peak_h && (
                      <span>
                        <strong>Expected peak:</strong>{" "}
                        {batch.expected_peak_h.toFixed(1)}h
                      </span>
                    )}
                  </div>
                </div>
              )}

              {batch.type === "yogurt" && (
                <div style={{ fontSize: 13 }}>
                  <div className="row" style={{ gap: 16, flexWrap: "wrap" }}>
                    <span>
                      <strong>Milk:</strong> {batch.milk_type}
                    </span>
                    <span>
                      <strong>Temp:</strong> {batch.temp_f}°F
                    </span>
                    <span>
                      <strong>Duration:</strong> {batch.duration_h}h
                    </span>
                    {batch.set_score && (
                      <span>
                        <strong>Set score:</strong> {batch.set_score}/5
                      </span>
                    )}
                    {batch.tang_level && (
                      <span>
                        <strong>Tang:</strong> {batch.tang_level}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {batch.notes && (
                <div
                  style={{
                    marginTop: 8,
                    fontSize: 13,
                    fontStyle: "italic",
                    color: "rgba(0,0,0,0.6)",
                    paddingLeft: 8,
                    borderLeft: "2px solid rgba(0,0,0,0.1)",
                  }}
                >
                  {batch.notes}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
