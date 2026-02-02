import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card.jsx";

export default function AddRecipe({ recipes, onAddRecipe }) {
  const navigate = useNavigate();
  const [url, setUrl] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [manualMode, setManualMode] = React.useState(false);

  // Manual entry fields
  const [name, setName] = React.useState("");
  const [type, setType] = React.useState("bread");
  const [description, setDescription] = React.useState("");
  const [totalTime, setTotalTime] = React.useState("");
  const [difficulty, setDifficulty] = React.useState("Easy");
  const [yieldAmount, setYieldAmount] = React.useState("");
  const [ingredients, setIngredients] = React.useState("");
  const [steps, setSteps] = React.useState("");

  const handleFetchRecipe = async () => {
    if (!url.trim()) {
      setError("Please enter a URL");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/.netlify/functions/fetch-recipe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: url.trim() }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to fetch recipe");
      }

      const recipeData = await response.json();

      // Pre-fill the form with fetched data
      setName(recipeData.name || "");
      setDescription(recipeData.description || "");
      setTotalTime(recipeData.totalTime || "");
      setYieldAmount(recipeData.yield || "");
      setIngredients(
        Array.isArray(recipeData.ingredients)
          ? recipeData.ingredients.join("\n")
          : "",
      );
      setSteps(
        Array.isArray(recipeData.instructions)
          ? recipeData.instructions.join("\n")
          : "",
      );

      setManualMode(true);
      setError("");
    } catch (err) {
      setError(
        "Failed to fetch recipe: " +
          err.message +
          ". Please use manual entry below.",
      );
      setManualMode(true);
    } finally {
      setLoading(false);
    }
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Recipe name is required");
      return;
    }

    // Parse ingredients (one per line)
    const ingredientList = ingredients
      .split("\n")
      .filter((line) => line.trim())
      .map((line) => line.trim());

    // Parse steps (one per line or numbered)
    const stepList = steps
      .split("\n")
      .filter((line) => line.trim())
      .map((line, index) => {
        // Remove leading numbers like "1. " or "1) "
        const cleaned = line.trim().replace(/^\d+[\.)]\s*/, "");
        return {
          id: index + 1,
          title: `Step ${index + 1}`,
          duration: 0,
          description: cleaned,
        };
      });

    const newRecipe = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      type,
      description: description.trim(),
      totalTime: totalTime.trim() || "Variable",
      difficulty,
      yield: yieldAmount.trim() || "Not specified",
      ingredients: ingredientList,
      steps: stepList,
      isTemplate: false,
      source: url.trim() || undefined,
    };

    onAddRecipe(newRecipe);
    navigate("/recipes");
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <Card title="Add Recipe">
        <div className="grid" style={{ gap: 16 }}>
          {!manualMode && (
            <>
              <div>
                <label>Recipe URL</label>
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    className="input"
                    type="url"
                    placeholder="https://example.com/recipe"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleFetchRecipe();
                    }}
                    style={{ flex: 1 }}
                  />
                  <button
                    className="btn primary"
                    onClick={handleFetchRecipe}
                    disabled={loading}
                  >
                    {loading ? "Fetching..." : "Fetch Recipe"}
                  </button>
                </div>
              </div>

              <button
                className="btn"
                onClick={() => setManualMode(true)}
                style={{ justifyContent: "center" }}
              >
                Or enter manually
              </button>
            </>
          )}

          {error && (
            <div
              style={{
                padding: 12,
                background: "rgba(239, 68, 68, 0.1)",
                borderRadius: 8,
                color: "rgb(185, 28, 28)",
                fontSize: 14,
              }}
            >
              {error}
            </div>
          )}

          {manualMode && (
            <form onSubmit={handleManualSubmit}>
              <div className="grid" style={{ gap: 12 }}>
                <div>
                  <label>Recipe Name *</label>
                  <input
                    className="input"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                  }}
                >
                  <div>
                    <label>Type</label>
                    <select
                      className="input"
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                    >
                      <option value="bread">Bread</option>
                      <option value="yogurt">Yogurt</option>
                      <option value="cream">Cream</option>
                      <option value="butter">Butter</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label>Difficulty</label>
                    <select
                      className="input"
                      value={difficulty}
                      onChange={(e) => setDifficulty(e.target.value)}
                    >
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                  }}
                >
                  <div>
                    <label>Total Time</label>
                    <input
                      className="input"
                      type="text"
                      placeholder="e.g., 24-30 hours"
                      value={totalTime}
                      onChange={(e) => setTotalTime(e.target.value)}
                    />
                  </div>

                  <div>
                    <label>Yield</label>
                    <input
                      className="input"
                      type="text"
                      placeholder="e.g., 1 large loaf"
                      value={yieldAmount}
                      onChange={(e) => setYieldAmount(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label>Description</label>
                  <textarea
                    className="input"
                    rows={2}
                    placeholder="Brief description of the recipe"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    style={{ resize: "vertical" }}
                  />
                </div>

                <div>
                  <label>Ingredients (one per line)</label>
                  <textarea
                    className="input"
                    rows={6}
                    placeholder="500g bread flour&#10;350g water&#10;100g active starter&#10;10g salt"
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    style={{ resize: "vertical", fontFamily: "monospace" }}
                  />
                </div>

                <div>
                  <label>Steps (one per line)</label>
                  <textarea
                    className="input"
                    rows={8}
                    placeholder="Mix flour and water, rest 30 min&#10;Add starter and salt, mix well&#10;Bulk ferment 4-6 hours with stretch and folds&#10;Shape and place in banneton&#10;Cold proof overnight&#10;Bake at 450°F"
                    value={steps}
                    onChange={(e) => setSteps(e.target.value)}
                    style={{ resize: "vertical", fontFamily: "monospace" }}
                  />
                </div>

                <div className="row" style={{ gap: 8, marginTop: 8 }}>
                  <button type="submit" className="btn primary">
                    Add Recipe
                  </button>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => navigate("/recipes")}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </Card>

      {manualMode && (
        <div style={{ marginTop: 16, fontSize: 13, color: "#6b7280" }}>
          <strong>Tip:</strong> Recipe data has been pre-filled from the URL (if
          found). Review and edit as needed before saving.
        </div>
      )}
    </div>
  );
}
