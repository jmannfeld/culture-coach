import React from "react";
import BatchList from "../components/BatchList.jsx";
import Card from "../components/Card.jsx";
import { useBatches } from "../hooks/useBatches.js";

export default function Logbook() {
  const { batches, removeBatch, clearAll } = useBatches();
  const [filter, setFilter] = React.useState("all");

  const shown = React.useMemo(() => {
    if (filter === "all") return batches;
    return batches.filter((b) => b.type === filter);
  }, [batches, filter]);

  return (
    <div className="grid">
      <Card
        title="Filters"
        right={
          <button className="btn" onClick={clearAll}>
            Clear all
          </button>
        }
      >
        <div className="row">
          <button
            className={`btn ${filter === "all" ? "primary" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`btn ${filter === "starter" ? "primary" : ""}`}
            onClick={() => setFilter("starter")}
          >
            Starter
          </button>
          <button
            className={`btn ${filter === "yogurt" ? "primary" : ""}`}
            onClick={() => setFilter("yogurt")}
          >
            Yogurt
          </button>
        </div>
      </Card>

      <BatchList batches={shown} onRemove={removeBatch} />
    </div>
  );
}
