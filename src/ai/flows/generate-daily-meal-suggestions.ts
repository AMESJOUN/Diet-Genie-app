'use server';
/**
 * @fileOverview Generates daily meal suggestions based on a user's diet plan.
 *
 * - generateDailyMealSuggestions - A function that generates daily meal suggestions.
 * - GenerateDailyMealSuggestionsInput - The input type for the generateDailyMealSuggestions function.
 * - GenerateDailyMealSuggestionsOutput - The return type for the generateDailyMealSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MealSchema = z.object({
  name: z.string().describe('The name of the meal.'),
  ingredients: z.array(z.string()).describe('List of ingredients in the meal.'),
  calories: z.number().optional().describe('The number of calories in the meal.'),
  protein: z.number().optional().describe('The amount of protein in grams.'),
  fat: z.number().optional().describe('The amount of fat in grams.'),
  carbs: z.number().optional().describe('The amount of carbohydrates in grams.'),
});

const GenerateDailyMealSuggestionsInputSchema = z.object({
  meals: z.array(MealSchema).describe('An array of meal objects extracted from the user\'s diet plan.'),
});
export type GenerateDailyMealSuggestionsInput = z.infer<typeof GenerateDailyMealSuggestionsInputSchema>;

const GenerateDailyMealSuggestionsOutputSchema = z.object({
  breakfast: MealSchema.describe('A suggestion for breakfast.'),
  lunch: MealSchema.describe('A suggestion for lunch.'),
  dinner: MealSchema.describe('A suggestion for dinner.'),
});
export type GenerateDailyMealSuggestionsOutput = z.infer<typeof GenerateDailyMealSuggestionsOutputSchema>;

export async function generateDailyMealSuggestions(
  input: GenerateDailyMealSuggestionsInput
): Promise<GenerateDailyMealSuggestionsOutput> {
  return generateDailyMealSuggestionsFlow(input);
}

const generateDailyMealSuggestionsPrompt = ai.definePrompt({
  name: 'generateDailyMealSuggestionsPrompt',
  input: {schema: GenerateDailyMealSuggestionsInputSchema},
  output: {schema: GenerateDailyMealSuggestionsOutputSchema},
  prompt: `Given the following list of meals, suggest one for breakfast, one for lunch and one for dinner. Return ONLY the meals from the provided list.

Meals:
{{#each meals}}
- Name: {{this.name}}, Ingredients: {{this.ingredients}}, Calories: {{this.calories}}, Protein: {{this.protein}}, Fat: {{this.fat}}, Carbs: {{this.carbs}}
{{/each}}

Breakfast:`, // The rest of the prompt will be completed by the model to suggest meals.
});

const generateDailyMealSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateDailyMealSuggestionsFlow',
    inputSchema: GenerateDailyMealSuggestionsInputSchema,
    outputSchema: GenerateDailyMealSuggestionsOutputSchema,
  },
  async input => {
    const {meals} = input;
    // Simple random selection for each meal type
    const breakfast = meals[Math.floor(Math.random() * meals.length)];
    const lunch = meals[Math.floor(Math.random() * meals.length)];
    const dinner = meals[Math.floor(Math.random() * meals.length)];

    return {breakfast, lunch, dinner};
  }
);
