'use client';

import type { GenerateDailyMealSuggestionsOutput } from '@/ai/flows/generate-daily-meal-suggestions';
import { Button } from '@/components/ui/button';
import MealCard from '@/components/meal-card';
import { Loader2, RefreshCw, Upload } from 'lucide-react';

interface MealDashboardProps {
  mealSuggestions: GenerateDailyMealSuggestionsOutput;
  onRegenerate: () => void;
  onUploadNew: () => void;
  isLoading: boolean;
}

export default function MealDashboard({ mealSuggestions, onRegenerate, onUploadNew, isLoading }: MealDashboardProps) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
            <h2 className="text-3xl font-bold tracking-tight font-headline">Today's Meal Plan</h2>
            <p className="text-muted-foreground">Here are your AI-generated meal suggestions for today.</p>
        </div>
        <div className="flex gap-2 self-start sm:self-center">
            <Button variant="outline" onClick={onUploadNew}>
                <Upload className="mr-2 h-4 w-4" />
                New Plan
            </Button>
            <Button onClick={onRegenerate} disabled={isLoading} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <RefreshCw className="mr-2 h-4 w-4" />
                )}
                Regenerate
            </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <MealCard category="Breakfast" meal={mealSuggestions.breakfast} />
        <MealCard category="Lunch" meal={mealSuggestions.lunch} />
        <MealCard category="Dinner" meal={mealSuggestions.dinner} />
      </div>
    </div>
  );
}
