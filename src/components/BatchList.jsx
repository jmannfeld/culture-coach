import React from "react";
import Card from "./Card.jsx";
import { fmtDate } from "../lib/format.js";

export default function BatchList({ batches, onRemove }) {
  return (
    <Card
      title="Batches"
      right={<span className="badge">{batches.length} total</span>}
    >
      {batches.length === 0 ? (
        <div className="small">
          No entries yet. Add a starter feeding or yogurt batch.
        </div>
      ) : (
        <div className="grid" style={{ gap: 10 }}>
          {batches.map((b) => (
            <div
              key={b.id}
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: 12,
                padding: 12,
                background: "#fff",
              }}
            >
              <div className="row" style={{ justifyContent: "space-between" }}>
                <div style={{ fontWeight: 900 }}>
                  {b.type === "starter" ? "Starter feeding" : "Yogurt batch"}
                  <span className="badge" style={{ marginLeft: 8 }}>
                    {fmtDate(b.createdAt)}
                  </span>
                </div>
                <button className="btn" onClick={() => onRemove(b.id)}>
                  Delete
                </button>
              </div>

              <div className="small" style={{ marginTop: 6 }}>
                {b.type === "starter" ? (
                  <>
                    {b.starter_g}:{b.water_g}:{b.flour_g} • rye {b.rye_pct}% •{" "}
                    {b.temp_f}°F • peak {b.time_to_peak_h}h • rise{" "}
                    {b.rise_factor}x
                  </>
                ) : (
                  <>
                    {b.milk_type} • {b.temp_f}°F • {b.duration_h}h • set{" "}
                    {b.set_score}/5
                  </>
                )}
              </div>

              {b.notes ? <div style={{ marginTop: 8 }}>{b.notes}</div> : null}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
