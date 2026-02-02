import React from "react";
import { useLocalStorage } from "./useLocalStorage.js";

function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

export function useBatches() {
  const [batches, setBatches] = useLocalStorage("batches", []);

  const addBatch = React.useCallback(
    (batch) => {
      const now = new Date().toISOString();
      const record = {
        id: uid(),
        createdAt: now,
        ...batch,
      };
      setBatches((prev) => [record, ...prev]);
      return record;
    },
    [setBatches],
  );

  const removeBatch = React.useCallback(
    (id) => {
      setBatches((prev) => prev.filter((b) => b.id !== id));
    },
    [setBatches],
  );

  const clearAll = React.useCallback(() => setBatches([]), [setBatches]);

  const latestStarter = React.useMemo(
    () => batches.find((b) => b.type === "starter") || null,
    [batches],
  );
  const latestYogurt = React.useMemo(
    () => batches.find((b) => b.type === "yogurt") || null,
    [batches],
  );

  return {
    batches,
    addBatch,
    removeBatch,
    clearAll,
    latestStarter,
    latestYogurt,
  };
}
