import React from "react";
import CoachPanel from "../components/CoachPanel.jsx";
import Card from "../components/Card.jsx";
import { useBatches } from "../hooks/useBatches.js";

export default function Coach() {
  const { latestStarter, latestYogurt } = useBatches();

  return (
    <div className="grid grid-2">
      <CoachPanel latestStarter={latestStarter} latestYogurt={latestYogurt} />
      <Card title="How to use this">
        <ul>
          <li>Log a starter feeding and/or yogurt batch first (Dashboard).</li>
          <li>Then ask the Coach for your next step or a bake-day plan.</li>
          <li>
            Later, you can replace the mock response with a real PydanticAI
            backend at <code>/api/coach</code>.
          </li>
        </ul>
      </Card>
    </div>
  );
}
