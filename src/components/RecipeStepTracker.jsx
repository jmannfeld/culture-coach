import React from "react";
import Card from "./Card.jsx";

function formatDuration(minutes) {
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}

function formatTime(isoString) {
  return new Date(isoString).toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getElapsedTime(startTime) {
  const elapsed = Date.now() - new Date(startTime).getTime();
  const hours = Math.floor(elapsed / 3600000);
  const minutes = Math.floor((elapsed % 3600000) / 60000);
  return `${hours}h ${minutes}m`;
}

function getAdjustedElapsedTime(
  startTime,
  stepTimers,
  currentStepIndex,
  recipe,
) {
  // Start with the base elapsed time
  let totalElapsedMs = Date.now() - new Date(startTime).getTime();

  // Check if current step has an adjusted timer
  if (recipe && recipe.steps && currentStepIndex < recipe.steps.length) {
    const currentStepId = recipe.steps[currentStepIndex].id;
    const timer = stepTimers[currentStepId];

    if (timer) {
      // Calculate how much time was "added" by the timer adjustment
      const timerElapsed = Date.now() - timer.startTime;
      const actualRecipeElapsed = Date.now() - new Date(startTime).getTime();

      // If timer was adjusted to show more elapsed time than actual recipe time,
      // use the timer's elapsed time instead
      if (timerElapsed > actualRecipeElapsed) {
        totalElapsedMs = timerElapsed;
      }
    }
  }

  const hours = Math.floor(totalElapsedMs / 3600000);
  const minutes = Math.floor((totalElapsedMs % 3600000) / 60000);
  return `${hours}h ${minutes}m`;
}

export default function RecipeStepTracker({
  instance,
  recipe,
  onUpdateStep,
  onComplete,
  onDelete,
}) {
  const [notes, setNotes] = React.useState(instance.notes || "");
  const [currentTime, setCurrentTime] = React.useState(Date.now());
  const [stepTimers, setStepTimers] = React.useState(() => {
    const stored = localStorage.getItem(`recipeTimers_${instance.id}`);
    return stored ? JSON.parse(stored) : {};
  });
  const [editingTimer, setEditingTimer] = React.useState(null);
  const [elapsedInput, setElapsedInput] = React.useState("");

  // Save timers to localStorage whenever they change
  React.useEffect(() => {
    localStorage.setItem(
      `recipeTimers_${instance.id}`,
      JSON.stringify(stepTimers),
    );
  }, [stepTimers, instance.id]);

  // Update current time more frequently when timers are active
  React.useEffect(() => {
    const hasActiveTimers = Object.keys(stepTimers).length > 0;
    const interval = setInterval(
      () => {
        setCurrentTime(Date.now());
      },
      hasActiveTimers ? 1000 : 60000,
    ); // 1s when timers active, 1min otherwise
    return () => clearInterval(interval);
  }, [stepTimers]);

  const startStepTimer = (stepId, durationMinutes, elapsedMinutes = 0) => {
    const now = Date.now();
    const adjustedStartTime = now - elapsedMinutes * 60000;
    const endTime = adjustedStartTime + durationMinutes * 60000;
    setStepTimers((prev) => ({
      ...prev,
      [stepId]: {
        startTime: adjustedStartTime,
        endTime,
        duration: durationMinutes,
      },
    }));
  };

  const adjustTimer = (stepId, elapsedHours) => {
    const timer = stepTimers[stepId];
    if (!timer) return;

    const now = Date.now();
    const elapsedMinutes = elapsedHours * 60;
    const adjustedStartTime = now - elapsedMinutes * 60000;
    const endTime = adjustedStartTime + timer.duration * 60000;

    setStepTimers((prev) => ({
      ...prev,
      [stepId]: { ...timer, startTime: adjustedStartTime, endTime },
    }));
    setEditingTimer(null);
    setElapsedInput("");
  };

  const stopStepTimer = (stepId) => {
    setStepTimers((prev) => {
      const newTimers = { ...prev };
      delete newTimers[stepId];
      return newTimers;
    });
  };

  const getTimerProgress = (stepId) => {
    const timer = stepTimers[stepId];
    if (!timer) return null;

    const now = Date.now();
    const totalDuration = timer.endTime - timer.startTime;
    const elapsed = now - timer.startTime;
    const remaining = timer.endTime - now;

    return {
      percent: Math.min(100, (elapsed / totalDuration) * 100),
      remainingMs: Math.max(0, remaining),
      isComplete: remaining <= 0,
    };
  };

  if (!recipe) {
    return (
      <Card title="Recipe not found">
        <p>This recipe template no longer exists.</p>
        <button className="btn" onClick={() => onDelete(instance.id)}>
          Remove
        </button>
      </Card>
    );
  }

  const currentStep = instance.currentStep;
  const isComplete = instance.isComplete || currentStep >= recipe.steps.length;
  const progress = Math.round((currentStep / recipe.steps.length) * 100);

  const handleCompleteRecipe = () => {
    if (onComplete) {
      onComplete(instance.id, notes);
    }
  };

  return (
    <Card
      title={recipe.name}
      right={
        <span
          className="badge"
          style={{
            background: isComplete ? "rgb(16, 185, 129)" : "rgb(59, 130, 246)",
            color: "white",
          }}
        >
          {isComplete ? "✓ Complete" : `${progress}% done`}
        </span>
      }
    >
      <div className="grid" style={{ gap: 12 }}>
        {/* Progress bar */}
        <div>
          <div
            className="row"
            style={{
              justifyContent: "space-between",
              marginBottom: 6,
              fontSize: 13,
            }}
          >
            <span>
              Step {Math.min(currentStep + 1, recipe.steps.length)} of{" "}
              {recipe.steps.length}
            </span>
            <span className="small">
              Started {formatTime(instance.startedAt)}
            </span>
          </div>
          <div
            style={{
              height: 8,
              background: "rgba(0,0,0,0.1)",
              borderRadius: 4,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: isComplete
                  ? "rgb(16, 185, 129)"
                  : "rgb(59, 130, 246)",
                transition: "width 0.3s ease",
              }}
            />
          </div>
          {!isComplete && (
            <div
              className="small"
              style={{ marginTop: 4, color: "rgba(0,0,0,0.5)" }}
            >
              Elapsed:{" "}
              {getAdjustedElapsedTime(
                instance.startedAt,
                stepTimers,
                currentStep,
                recipe,
              )}
            </div>
          )}
        </div>

        {/* Steps list */}
        <div style={{ display: "grid", gap: 8 }}>
          {recipe.steps.map((step, index) => {
            const isPast = index < currentStep;
            const isCurrent = index === currentStep;
            const isFuture = index > currentStep;

            return (
              <div
                key={step.id}
                style={{
                  padding: 12,
                  border: isCurrent
                    ? "2px solid rgb(59, 130, 246)"
                    : "1px solid rgba(0,0,0,0.1)",
                  borderRadius: 8,
                  background: isPast
                    ? "rgba(16, 185, 129, 0.05)"
                    : isCurrent
                      ? "rgba(59, 130, 246, 0.05)"
                      : "white",
                  opacity: isFuture ? 0.6 : 1,
                }}
              >
                <div
                  className="row"
                  style={{ justifyContent: "space-between", marginBottom: 6 }}
                >
                  <div className="row" style={{ gap: 8 }}>
                    <span
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        background: isPast
                          ? "rgb(16, 185, 129)"
                          : isCurrent
                            ? "rgb(59, 130, 246)"
                            : "rgba(0,0,0,0.1)",
                        color:
                          isPast || isCurrent ? "white" : "rgba(0,0,0,0.4)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      {isPast ? "✓" : index + 1}
                    </span>
                    <strong>{step.title}</strong>
                  </div>
                  {step.duration && (
                    <span className="badge">
                      {formatDuration(step.duration)}
                    </span>
                  )}
                </div>

                <p
                  style={{
                    margin: "8px 0",
                    fontSize: 14,
                    color: "rgba(0,0,0,0.7)",
                  }}
                >
                  {step.description}
                </p>

                {step.ingredients && step.ingredients.length > 0 && (
                  <div
                    style={{
                      marginTop: 8,
                      padding: 8,
                      background: "rgba(59, 130, 246, 0.05)",
                      borderRadius: 4,
                      border: "1px solid rgba(59, 130, 246, 0.2)",
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 12,
                        marginBottom: 4,
                        color: "rgb(59, 130, 246)",
                      }}
                    >
                      Ingredients for this step:
                    </div>
                    <ul
                      style={{
                        margin: 0,
                        paddingLeft: 20,
                        fontSize: 13,
                      }}
                    >
                      {step.ingredients.map((ing, i) => (
                        <li key={i} style={{ marginBottom: 2 }}>
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Timer for long steps */}
                {isCurrent &&
                  !isComplete &&
                  step.duration >= 60 &&
                  (() => {
                    const timerProgress = getTimerProgress(step.id);
                    const hasTimer = stepTimers[step.id];
                    const isEditing = editingTimer === step.id;

                    return (
                      <div style={{ marginTop: 12 }}>
                        {!hasTimer ? (
                          <div>
                            <button
                              className="btn"
                              onClick={() =>
                                startStepTimer(step.id, step.duration)
                              }
                              style={{
                                background: "rgba(139, 92, 246, 0.1)",
                                border: "1px solid rgba(139, 92, 246, 0.3)",
                                color: "rgb(139, 92, 246)",
                                fontWeight: 600,
                              }}
                            >
                              ⏱️ Start {formatDuration(step.duration)} Timer
                            </button>
                            <div
                              className="small"
                              style={{ marginTop: 6, color: "rgba(0,0,0,0.5)" }}
                            >
                              Started late? You can adjust the timer after
                              starting.
                            </div>
                          </div>
                        ) : (
                          <div
                            style={{
                              padding: 12,
                              background: timerProgress.isComplete
                                ? "rgba(16, 185, 129, 0.1)"
                                : "rgba(139, 92, 246, 0.1)",
                              borderRadius: 6,
                              border: `1px solid ${timerProgress.isComplete ? "rgba(16, 185, 129, 0.3)" : "rgba(139, 92, 246, 0.3)"}`,
                            }}
                          >
                            <div
                              className="row"
                              style={{
                                justifyContent: "space-between",
                                marginBottom: 8,
                              }}
                            >
                              <span style={{ fontWeight: 600, fontSize: 13 }}>
                                {timerProgress.isComplete
                                  ? "✓ Timer Complete!"
                                  : "Timer Running"}
                              </span>
                              <div className="row" style={{ gap: 6 }}>
                                {!isEditing && !timerProgress.isComplete && (
                                  <button
                                    className="btn"
                                    onClick={() => {
                                      setEditingTimer(step.id);
                                      const timer = stepTimers[step.id];
                                      const elapsedMinutes = Math.floor(
                                        (Date.now() - timer.startTime) / 60000,
                                      );
                                      const elapsedHours = (
                                        elapsedMinutes / 60
                                      ).toFixed(1);
                                      setElapsedInput(elapsedHours);
                                    }}
                                    style={{
                                      padding: "2px 8px",
                                      fontSize: 12,
                                      color: "rgb(139, 92, 246)",
                                    }}
                                  >
                                    Adjust
                                  </button>
                                )}
                                <button
                                  className="btn"
                                  onClick={() => stopStepTimer(step.id)}
                                  style={{
                                    padding: "2px 8px",
                                    fontSize: 12,
                                    color: "rgba(0,0,0,0.6)",
                                  }}
                                >
                                  Reset
                                </button>
                              </div>
                            </div>

                            {isEditing ? (
                              <div style={{ marginBottom: 8 }}>
                                <label
                                  style={{
                                    fontSize: 13,
                                    display: "block",
                                    marginBottom: 4,
                                  }}
                                >
                                  How many hours have already elapsed?
                                </label>
                                <div className="row" style={{ gap: 8 }}>
                                  <input
                                    className="input"
                                    type="number"
                                    min="0"
                                    max={step.duration / 60}
                                    step="0.5"
                                    value={elapsedInput}
                                    onChange={(e) =>
                                      setElapsedInput(e.target.value)
                                    }
                                    style={{ width: 100 }}
                                    placeholder="Hours"
                                  />
                                  <button
                                    className="btn primary"
                                    onClick={() =>
                                      adjustTimer(step.id, Number(elapsedInput))
                                    }
                                    style={{ fontSize: 12 }}
                                  >
                                    Update
                                  </button>
                                  <button
                                    className="btn"
                                    onClick={() => {
                                      setEditingTimer(null);
                                      setElapsedInput("");
                                    }}
                                    style={{ fontSize: 12 }}
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <>
                                {!timerProgress.isComplete && (
                                  <>
                                    <div
                                      style={{
                                        height: 8,
                                        background: "rgba(0,0,0,0.1)",
                                        borderRadius: 4,
                                        overflow: "hidden",
                                        marginBottom: 6,
                                      }}
                                    >
                                      <div
                                        style={{
                                          height: "100%",
                                          width: `${timerProgress.percent}%`,
                                          background: "rgb(139, 92, 246)",
                                          transition: "width 0.5s ease",
                                        }}
                                      />
                                    </div>
                                    <div
                                      style={{
                                        fontSize: 13,
                                        color: "rgba(0,0,0,0.6)",
                                      }}
                                    >
                                      {formatDuration(
                                        Math.ceil(
                                          timerProgress.remainingMs / 60000,
                                        ),
                                      )}{" "}
                                      remaining
                                    </div>
                                  </>
                                )}

                                {timerProgress.isComplete && (
                                  <div
                                    style={{
                                      fontSize: 13,
                                      color: "rgb(16, 185, 129)",
                                      fontWeight: 600,
                                    }}
                                  >
                                    Ready to move to the next step!
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                {isCurrent && !isComplete && (
                  <button
                    className="btn primary"
                    onClick={() => onUpdateStep(instance.id, index)}
                    style={{ marginTop: 8 }}
                  >
                    {index === recipe.steps.length - 1
                      ? "Complete Recipe"
                      : "Mark Complete & Next Step"}
                  </button>
                )}

                {isPast && instance.stepHistory && (
                  <div
                    className="small"
                    style={{ marginTop: 8, color: "rgba(0,0,0,0.5)" }}
                  >
                    Completed:{" "}
                    {formatTime(
                      instance.stepHistory.find((h) => h.step === index)
                        ?.completedAt || instance.startedAt,
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Notes section */}
        {(isComplete || currentStep >= recipe.steps.length) && (
          <div
            style={{
              borderTop: "1px solid rgba(0,0,0,0.1)",
              paddingTop: 12,
              marginTop: 8,
            }}
          >
            <label
              style={{ fontWeight: 600, display: "block", marginBottom: 6 }}
            >
              Recipe Notes
            </label>
            <textarea
              className="input"
              rows="3"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="How did it turn out? What would you change next time?"
              disabled={instance.isComplete}
            />

            {!instance.isComplete && (
              <div className="row" style={{ gap: 8, marginTop: 8 }}>
                <button className="btn primary" onClick={handleCompleteRecipe}>
                  Save & Mark Complete
                </button>
              </div>
            )}

            {instance.isComplete && instance.completedAt && (
              <div
                className="small"
                style={{ marginTop: 8, color: "rgb(16, 185, 129)" }}
              >
                ✓ Completed {formatTime(instance.completedAt)}
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div
          className="row"
          style={{ gap: 8, justifyContent: "flex-end", marginTop: 8 }}
        >
          <button
            className="btn"
            onClick={() => onDelete(instance.id)}
            style={{ color: "rgb(239, 68, 68)" }}
          >
            {isComplete ? "Remove from list" : "Cancel recipe"}
          </button>
        </div>
      </div>
    </Card>
  );
}
