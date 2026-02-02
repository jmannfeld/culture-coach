exports.handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  try {
    const { url } = JSON.parse(event.body);

    if (!url) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "URL is required" }),
      };
    }

    // Fetch the webpage
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.statusText}`);
    }

    const html = await response.text();

    // Basic recipe extraction (can be enhanced with better parsing)
    const recipe = extractRecipeData(html, url);

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(recipe),
    };
  } catch (error) {
    console.error("Error fetching recipe:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Failed to fetch recipe",
        message: error.message,
      }),
    };
  }
};

function extractRecipeData(html, url) {
  // Look for common recipe schema (JSON-LD)
  const jsonLdMatch = html.match(
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
  );

  if (jsonLdMatch) {
    for (const match of jsonLdMatch) {
      const jsonText = match
        .replace(/<script type="application\/ld\+json"[^>]*>/i, "")
        .replace(/<\/script>/i, "");

      try {
        const data = JSON.parse(jsonText);

        // Check if it's a recipe schema
        if (
          data["@type"] === "Recipe" ||
          (Array.isArray(data["@graph"]) &&
            data["@graph"].find((item) => item["@type"] === "Recipe"))
        ) {
          const recipeData =
            data["@type"] === "Recipe"
              ? data
              : data["@graph"].find((item) => item["@type"] === "Recipe");

          return {
            name: recipeData.name || "Untitled Recipe",
            description: recipeData.description || "",
            totalTime: recipeData.totalTime || recipeData.prepTime || "",
            yield: recipeData.recipeYield || "",
            ingredients: Array.isArray(recipeData.recipeIngredient)
              ? recipeData.recipeIngredient
              : [],
            instructions: extractInstructions(recipeData.recipeInstructions),
            source: url,
          };
        }
      } catch (e) {
        console.error("Error parsing JSON-LD:", e);
      }
    }
  }

  // Fallback: basic HTML parsing
  return {
    name: extractTitle(html),
    description: extractDescription(html),
    totalTime: "",
    yield: "",
    ingredients: extractIngredients(html),
    instructions: extractInstructionsFromHTML(html),
    source: url,
  };
}

function extractInstructions(instructions) {
  if (!instructions) return [];

  if (Array.isArray(instructions)) {
    return instructions
      .map((step, index) => {
        if (typeof step === "string") {
          return step;
        }
        if (step.text) {
          return step.text;
        }
        if (step["@type"] === "HowToStep" && step.text) {
          return step.text;
        }
        return "";
      })
      .filter(Boolean);
  }

  if (typeof instructions === "string") {
    return [instructions];
  }

  return [];
}

function extractTitle(html) {
  const titleMatch = html.match(/<title[^>]*>(.*?)<\/title>/i);
  if (titleMatch) {
    return titleMatch[1]
      .replace(/ \| .+$/, "")
      .replace(/ - .+$/, "")
      .trim();
  }

  const h1Match = html.match(/<h1[^>]*>(.*?)<\/h1>/i);
  if (h1Match) {
    return h1Match[1].replace(/<[^>]+>/g, "").trim();
  }

  return "Untitled Recipe";
}

function extractDescription(html) {
  const metaMatch = html.match(
    /<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["'][^>]*>/i,
  );
  if (metaMatch) {
    return metaMatch[1];
  }
  return "";
}

function extractIngredients(html) {
  // Look for common ingredient list patterns
  const ingredientMatches = html.match(
    /<li[^>]*class=["'][^"']*ingredient[^"']*["'][^>]*>(.*?)<\/li>/gi,
  );
  if (ingredientMatches) {
    return ingredientMatches
      .map((match) => match.replace(/<[^>]+>/g, "").trim())
      .filter(Boolean);
  }
  return [];
}

function extractInstructionsFromHTML(html) {
  // Look for ordered list items in instructions section
  const instructionMatches = html.match(/<ol[^>]*>([\s\S]*?)<\/ol>/i);
  if (instructionMatches) {
    const items = instructionMatches[1].match(/<li[^>]*>(.*?)<\/li>/gi);
    if (items) {
      return items
        .map((item) => item.replace(/<[^>]+>/g, "").trim())
        .filter(Boolean);
    }
  }
  return [];
}
