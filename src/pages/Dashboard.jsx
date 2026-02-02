import React from "react";
import StarterPeakTimer from "../components/StarterPeakTimer.jsx";
import YogurtIncubationTimer from "../components/YogurtIncubationTimer.jsx";
import JarSizeChecker from "../components/JarSizeChecker.jsx";
import BatchLogTable from "../components/BatchLogTable.jsx";
import BatchFormStarter from "../components/BatchFormStarter.jsx";
import BatchFormYogurt from "../components/BatchFormYogurt.jsx";
import CoachPanel from "../components/CoachPanel.jsx";
import { useBatches } from "../hooks/useBatches.js";

export default function Dashboard() {
  const { batches, addBatch, removeBatch, latestStarter, latestYogurt } =
    useBatches();

  return (
    <div className="grid grid-2">
      <div className="grid">
        <StarterPeakTimer onLog={addBatch} />
        <YogurtIncubationTimer onLog={addBatch} />
        <JarSizeChecker />

        <BatchFormStarter onAdd={addBatch} />
        <BatchFormYogurt onAdd={addBatch} />
      </div>

      <div className="grid">
        <CoachPanel latestStarter={latestStarter} latestYogurt={latestYogurt} />
        <BatchLogTable batches={batches} onRemove={removeBatch} />
      </div>
    </div>
  );
}
