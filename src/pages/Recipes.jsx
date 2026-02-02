import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card.jsx";
import RecipeCard from "../components/RecipeCard.jsx";
import RecipeStepTracker from "../components/RecipeStepTracker.jsx";
import { useRecipes } from "../hooks/useRecipes.js";

export default function Recipes({ recipesHook }) {
  const navigate = useNavigate();

  // Use the hook passed from App.jsx or create a new instance as fallback
  const hookToUse = recipesHook || useRecipes();

  const {
    templates,
    customRecipes,
    inProgress,
    completed,
    recipes,
    startRecipe,
    updateStep,
    completeRecipe,
    deleteInstance,
    deleteRecipe,
  } = hookToUse;

  const [view, setView] = React.useState("active"); // active, templates, completed

  const handleStartRecipe = (recipeId) => {
    startRecipe(recipeId);
    setView("active");
  };

  const handleUpdateStep = (instanceId, stepIndex) => {
    updateStep(instanceId, stepIndex);
  };

  const handleCompleteRecipe = (instanceId, notes) => {
    completeRecipe(instanceId, notes);
    setView("completed");
  };

  return (
    <div className="grid">
      {/* Header with view toggle */}
      <Card title="Recipe Tracker">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div className="row" style={{ gap: 8, flex: 1 }}>
            <button
              className="btn"
              style={{
                background:
                  view === "active" ? "rgb(59, 130, 246)" : "transparent",
                color: view === "active" ? "white" : "inherit",
                border:
                  view === "active" ? "none" : "1px solid rgba(0,0,0,0.2)",
              }}
              onClick={() => setView("active")}
            >
              In Progress ({inProgress.length})
            </button>
            <button
              className="btn"
              style={{
                background:
                  view === "templates" ? "rgb(59, 130, 246)" : "transparent",
                color: view === "templates" ? "white" : "inherit",
                border:
                  view === "templates" ? "none" : "1px solid rgba(0,0,0,0.2)",
              }}
              onClick={() => setView("templates")}
            >
              Recipe Library ({templates.length + customRecipes.length})
            </button>
            <button
              className="btn"
              style={{
                background:
                  view === "completed" ? "rgb(59, 130, 246)" : "transparent",
                color: view === "completed" ? "white" : "inherit",
                border:
                  view === "completed" ? "none" : "1px solid rgba(0,0,0,0.2)",
              }}
              onClick={() => setView("completed")}
            >
              Completed ({completed.length})
            </button>
          </div>
          <button
            className="btn primary"
            onClick={() => navigate("/recipes/add")}
          >
            + Add Recipe
          </button>
        </div>
      </Card>

      {/* Active recipes */}
      {view === "active" && (
        <>
          {inProgress.length === 0 ? (
            <Card title="No recipes in progress">
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>👨‍🍳</div>
                <p style={{ color: "rgba(0,0,0,0.6)", marginBottom: 16 }}>
                  Start a recipe from the library to track your progress
                </p>
                <button
                  className="btn primary"
                  onClick={() => setView("templates")}
                >
                  Browse Recipes
                </button>
              </div>
            </Card>
          ) : (
            <div className="grid">
              {inProgress.map((instance) => {
                const recipe = recipes.find((r) => r.id === instance.recipeId);
                return (
                  <RecipeStepTracker
                    key={instance.id}
                    instance={instance}
                    recipe={recipe}
                    onUpdateStep={handleUpdateStep}
                    onComplete={handleCompleteRecipe}
                    onDelete={deleteInstance}
                  />
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Recipe templates library */}
      {view === "templates" && (
        <>
          <div style={{ marginBottom: 16 }}>
            <h3 style={{ margin: 0, marginBottom: 8 }}>Built-in Recipes</h3>
            <p
              className="small"
              style={{ margin: 0, color: "rgba(0,0,0,0.6)" }}
            >
              Proven recipes to get started. Click "Start Recipe" to begin
              tracking.
            </p>
          </div>

          <div className="grid grid-2">
            {templates.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onStart={handleStartRecipe}
              />
            ))}
          </div>

          {customRecipes.length > 0 && (
            <>
              <div style={{ marginTop: 16, marginBottom: 16 }}>
                <h3 style={{ margin: 0, marginBottom: 8 }}>
                  Your Custom Recipes
                </h3>
              </div>
              <div className="grid grid-2">
                {customRecipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    onStart={handleStartRecipe}
                    onDelete={deleteRecipe}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}

      {/* Completed recipes */}
      {view === "completed" && (
        <>
          {completed.length === 0 ? (
            <Card title="No completed recipes yet">
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>📝</div>
                <p style={{ color: "rgba(0,0,0,0.6)" }}>
                  Completed recipes will appear here with your notes
                </p>
              </div>
            </Card>
          ) : (
            <div className="grid">
              {completed.map((instance) => {
                const recipe = recipes.find((r) => r.id === instance.recipeId);
                return (
                  <RecipeStepTracker
                    key={instance.id}
                    instance={instance}
                    recipe={recipe}
                    onUpdateStep={handleUpdateStep}
                    onComplete={handleCompleteRecipe}
                    onDelete={deleteInstance}
                  />
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
