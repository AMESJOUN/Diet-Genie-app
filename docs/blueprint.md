# **App Name**: Diet Genie

## Core Features:

- Diet Plan Upload: Users can upload a PDF of their diet plan.  The app only needs to handle the pdf for one plan.
- Dietary Extraction: The app uses an AI tool to parse the diet PDF, extracting meal names, ingredients, calories, and macros, and making this available as a basis for its recipe suggestions
- Daily Meal Suggestions: The app generates 3 daily meal suggestions (Breakfast, Lunch, Dinner) from the parsed data, displaying recipe name, ingredients (if available), calories, and macros. It uses a tool to make a random, constrained choice that fulfills the requirements of the dietary data
- Meal Display: Display a simple dashboard with today’s meals, showing name, ingredients, calories and macros.
- Meal Regeneration: Allow user to refresh/regenerate daily meal suggestions if they're not happy with a given choice

## Style Guidelines:

- Primary color: A light and fresh green (#A7D1AB), evokes health and vitality.
- Background color: A very light desaturated green (#F2F7F2), creates a clean, calm feel.
- Accent color: A muted yellow (#D4AC0D) to highlight key actions, drawing user attention.
- Body and headline font: 'Inter', sans-serif for a clean, objective and easily readable interface.
- Use clean, simple icons for navigation and meal categories (breakfast, lunch, dinner).
- Dashboard layout should be clean and intuitive, presenting meals in a clear, card-based format.
- Subtle transitions and animations when refreshing meals for a smooth user experience.