# Culture Coach 🍞

A fermentation tracking dashboard for sourdough bread, yogurt, and other cultured foods. Track recipes, monitor fermentation timers, and log your batches all in one place.

## Features

### 🎯 Dashboard Tools

- **Starter Peak Timer** - Smart calculator that predicts when your sourdough starter will peak based on temperature, ratio, and rye percentage
- **Jar Size Checker** - Calculate the perfect jar size for your starter with headroom recommendations
- **Yogurt Incubation Timer** - Tang-level presets (mild, medium, tangy) with temperature adjustments
- **Batch Logger** - Track your fermentation history with detailed notes

### 📖 Recipe Tracker

- **Built-in Recipes** - Sourdough bread, pizza dough, yogurt, cultured cream, butter, tortillas, and more
- **Step-by-Step Progress** - Track your position in multi-step recipes
- **Timer Support** - Built-in timers for long fermentation steps with adjustment capability
- **Custom Recipes** - Add your own recipes with manual entry
- **Recipe States** - In Progress, Library, and Completed views

### 💾 Persistence

- All data stored locally using localStorage
- Timers persist across page refreshes
- Recipe progress saved automatically

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/culture-coach.git
cd culture-coach

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

## Usage

### Dashboard

Navigate to the home page to access fermentation calculators and timers. Input your parameters to get predictions and recommendations.

### Recipes

Click "Recipes" in the navigation to:

- View recipes in progress
- Browse the recipe library
- Add custom recipes
- Track completed recipes

### Adding Custom Recipes

1. Go to Recipe Library
2. Click "+ Add Recipe"
3. Enter recipe details manually or paste from a website
4. Click "Add Recipe" to save

### Logbook

View your fermentation history and notes from completed batches.

## Tech Stack

- **React 18** - UI framework
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server
- **localStorage** - Data persistence

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Card.jsx
│   ├── Nav.jsx
│   ├── RecipeCard.jsx
│   ├── RecipeStepTracker.jsx
│   └── ...
├── hooks/           # Custom React hooks
│   ├── useRecipes.js
│   ├── useBatches.js
│   └── useLocalStorage.js
├── pages/           # Page components
│   ├── Dashboard.jsx
│   ├── Recipes.jsx
│   ├── AddRecipe.jsx
│   └── ...
├── lib/             # Utility functions
└── App.jsx          # Main app component
```

## Contributing

This is a personal project, but suggestions and feedback are welcome! Feel free to open an issue or submit a pull request.

## License

MIT

## Acknowledgments

Built for home bakers and fermentation enthusiasts who want to track their sourdough, yogurt, and cultured food adventures.
