import React from "react";
import Card from "./Card.jsx";

export default function RecipeCard({ recipe, onStart, onDelete }) {
  const [showDetails, setShowDetails] = React.useState(false);

  const difficultyColor = {
    Easy: "rgb(16, 185, 129)",
    Medium: "rgb(59, 130, 246)",
    Hard: "rgb(239, 68, 68)",
  };

  return (
    <Card
      title={recipe.name}
      right={
        <div className="row" style={{ gap: 6 }}>
          <span
            className="badge"
            style={{
              background:
                recipe.type === "bread"
                  ? "rgb(245, 158, 11)"
                  : "rgb(139, 92, 246)",
              color: "white",
            }}
          >
            {recipe.type === "bread"
              ? "🍞"
              : recipe.type === "butter"
                ? "🧈"
                : recipe.type === "cheese"
                  ? "🧀"
                  : "🥛"}{" "}
            {recipe.type}
          </span>
          <span
            className="badge"
            style={{
              background:
                difficultyColor[recipe.difficulty] || "rgb(156, 163, 175)",
              color: "white",
            }}
          >
            {recipe.difficulty.toLowerCase()}
          </span>
        </div>
      }
    >
      <div className="grid" style={{ gap: 10 }}>
        <p style={{ margin: 0, color: "rgba(0,0,0,0.6)" }}>
          {recipe.description}
        </p>

        <div className="column" style={{ gap: 16, fontSize: 13 }}>
          {recipe.yield && (
            <div>
              <strong>📊 Yield:</strong> {recipe.yield}
            </div>
          )}
          <div>
            <strong>⏱️ Total time:</strong> {recipe.totalTime}
          </div>
          <div>
            <strong>📋 Steps:</strong> {recipe.steps?.length || 0}
          </div>
        </div>

        <button
          className="btn"
          onClick={() => setShowDetails(!showDetails)}
          style={{ alignSelf: "flex-start" }}
        >
          {showDetails ? "Hide details" : "View details"}
        </button>

        {showDetails && (
          <div
            style={{
              borderTop: "1px solid rgba(0,0,0,0.1)",
              paddingTop: 12,
              marginTop: 8,
            }}
          >
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>
                Ingredients
              </div>
              <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13 }}>
                {recipe.ingredients?.map((ing, i) => (
                  <li key={i} style={{ marginBottom: 4 }}>
                    {ing}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>Steps</div>
              <div style={{ display: "grid", gap: 8 }}>
                {recipe.steps?.map((step, i) => (
                  <div
                    key={step.id}
                    style={{
                      padding: 10,
                      background: "rgba(0,0,0,0.02)",
                      borderRadius: 6,
                      fontSize: 13,
                    }}
                  >
                    <div
                      className="row"
                      style={{
                        justifyContent: "space-between",
                        marginBottom: 4,
                      }}
                    >
                      <strong>
                        Step {i + 1}: {step.title}
                      </strong>
                      {step.duration && (
                        <span className="badge">
                          {step.duration < 60
                            ? `${step.duration}m`
                            : `${Math.floor(step.duration / 60)}h ${step.duration % 60 > 0 ? `${step.duration % 60}m` : ""}`}
                        </span>
                      )}
                    </div>
                    <div style={{ color: "rgba(0,0,0,0.6)" }}>
                      {step.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="row" style={{ gap: 8, marginTop: 8 }}>
          {onStart && (
            <button className="btn primary" onClick={() => onStart(recipe.id)}>
              Start Recipe
            </button>
          )}
          {onDelete && !recipe.isTemplate && (
            <button
              className="btn"
              onClick={() => onDelete(recipe.id)}
              style={{ color: "rgb(239, 68, 68)" }}
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </Card>
  );
}
