'use server';

/**
 * @fileOverview Extracts dietary information from a PDF document.
 *
 * - extractDietaryInformation - A function that handles the extraction of dietary information.
 * - ExtractDietaryInformationInput - The input type for the extractDietaryInformation function.
 * - ExtractDietaryInformationOutput - The return type for the extractDietaryInformation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { readPdf } from '@/services/pdf-reader';

const ExtractDietaryInformationInputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      "A PDF document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractDietaryInformationInput = z.infer<typeof ExtractDietaryInformationInputSchema>;

const MealSchema = z.object({
  name: z.string().describe('The name of the meal.'),
  ingredients: z.array(z.string()).describe('A list of ingredients in the meal.'),
  calories: z.number().optional().describe('The number of calories in the meal.'),
  protein: z.number().optional().describe('The amount of protein in grams.'),
  fat: z.number().optional().describe('The amount of fat in grams.'),
  carbs: z.number().optional().describe('The amount of carbohydrates in grams.'),
});

const ExtractDietaryInformationOutputSchema = z.object({
  meals: z.array(MealSchema).describe('A list of meals extracted from the diet plan.'),
});
export type ExtractDietaryInformationOutput = z.infer<typeof ExtractDietaryInformationOutputSchema>;

export async function extractDietaryInformation(input: ExtractDietaryInformationInput): Promise<ExtractDietaryInformationOutput> {
  return extractDietaryInformationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractDietaryInformationPrompt',
  input: {schema: z.object({ dietPlanText: z.string() })},
  output: {schema: ExtractDietaryInformationOutputSchema},
  prompt: `You are a dietary expert. Extract the meals, ingredients, calories, and macros (protein, fat, carbs) from the following diet plan.  Pay close attention to the formatting of the meal plan and extract the appropriate information.  If calorie and macro information is not available for a given meal, omit those fields.

Diet plan: {{{ dietPlanText }}}`,
});

const extractDietaryInformationFlow = ai.defineFlow(
  {
    name: 'extractDietaryInformationFlow',
    inputSchema: ExtractDietaryInformationInputSchema,
    outputSchema: ExtractDietaryInformationOutputSchema,
  },
  async input => {
    const pdfText = await readPdf(input.pdfDataUri);
    const {output} = await prompt({dietPlanText: pdfText});
    return output!;
  }
);
