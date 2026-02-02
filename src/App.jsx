import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Logbook from "./pages/Logbook.jsx";
import Coach from "./pages/Coach.jsx";
import Recipes from "./pages/Recipes.jsx";
import AddRecipe from "./pages/AddRecipe.jsx";
import { useRecipes } from "./hooks/useRecipes.js";

export default function App() {
  const recipesHook = useRecipes();

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route
          path="/recipes"
          element={<Recipes recipesHook={recipesHook} />}
        />
        <Route
          path="/recipes/add"
          element={
            <AddRecipe
              recipes={recipesHook.recipes}
              onAddRecipe={recipesHook.addRecipe}
            />
          }
        />
        <Route path="/logbook" element={<Logbook />} />
        <Route path="/coach" element={<Coach />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
