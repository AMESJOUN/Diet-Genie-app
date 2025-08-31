'use client';

import type { GenerateDailyMealSuggestionsOutput } from '@/ai/flows/generate-daily-meal-suggestions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Sun, Moon, Sunrise, Flame, Beef, Droplets, Wheat } from 'lucide-react';

type Meal = GenerateDailyMealSuggestionsOutput['breakfast'];

interface MealCardProps {
  category: 'Breakfast' | 'Lunch' | 'Dinner';
  meal: Meal;
}

const categoryIcons = {
  Breakfast: <Sunrise className="h-6 w-6 text-primary" />,
  Lunch: <Sun className="h-6 w-6 text-primary" />,
  Dinner: <Moon className="h-6 w-6 text-primary" />,
};

export default function MealCard({ category, meal }: MealCardProps) {
  return (
    <Card className="flex flex-col shadow-md hover:shadow-lg transition-shadow duration-300 bg-white">
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-muted-foreground">{category}</h3>
          {categoryIcons[category]}
        </div>
        <CardTitle className="text-2xl font-headline pt-2">{meal.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        <div>
          {meal.ingredients && meal.ingredients.length > 0 && (
            <>
              <p className="font-semibold mb-2">Ingredients:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
                {meal.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </>
          )}
        </div>
        
        {(meal.calories != null || meal.protein != null || meal.fat != null || meal.carbs != null) && (
            <>
            <Separator className="my-4" />
            <div className="grid grid-cols-2 gap-4 text-sm">
                {meal.calories != null && (
                <div className="flex items-center gap-2">
                    <Flame className="h-4 w-4 text-chart-1" />
                    <div>
                    <p className="font-semibold">{meal.calories.toFixed(0)}</p>
                    <p className="text-xs text-muted-foreground">Calories</p>
                    </div>
                </div>
                )}
                {meal.protein != null && (
                <div className="flex items-center gap-2">
                    <Beef className="h-4 w-4 text-chart-2" />
                    <div>
                    <p className="font-semibold">{meal.protein.toFixed(1)}g</p>
                    <p className="text-xs text-muted-foreground">Protein</p>
                    </div>
                </div>
                )}
                {meal.fat != null && (
                <div className="flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-chart-4" />
                    <div>
                    <p className="font-semibold">{meal.fat.toFixed(1)}g</p>
                    <p className="text-xs text-muted-foreground">Fat</p>
                    </div>
                </div>
                )}
                {meal.carbs != null && (
                <div className="flex items-center gap-2">
                    <Wheat className="h-4 w-4 text-chart-5" />
                    <div>
                    <p className="font-semibold">{meal.carbs.toFixed(1)}g</p>
                    <p className="text-xs text-muted-foreground">Carbs</p>
                    </div>
                </div>
                )}
            </div>
            </>
        )}
      </CardContent>
    </Card>
  );
}
