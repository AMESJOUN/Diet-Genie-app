'use client';

import { useState } from 'react';
import { extractDietaryInformation } from '@/ai/flows/extract-dietary-information';
import type { ExtractDietaryInformationOutput } from '@/ai/flows/extract-dietary-information';
import { generateDailyMealSuggestions } from '@/ai/flows/generate-daily-meal-suggestions';
import type { GenerateDailyMealSuggestionsOutput } from '@/ai/flows/generate-daily-meal-suggestions';
import UploadDietPlan from '@/components/upload-diet-plan';
import MealDashboard from '@/components/meal-dashboard';
import { useToast } from '@/hooks/use-toast';
import { Leaf } from 'lucide-react';

type Meal = ExtractDietaryInformationOutput['meals'][number];

export default function Home() {
  const [dietaryInfo, setDietaryInfo] = useState<ExtractDietaryInformationOutput | null>(null);
  const [mealSuggestions, setMealSuggestions] = useState<GenerateDailyMealSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileUpload = async (file: File) => {
    setIsLoading(true);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const pdfDataUri = reader.result as string;
        const extractedInfo = await extractDietaryInformation({ pdfDataUri });
        
        if (!extractedInfo || !extractedInfo.meals || extractedInfo.meals.length === 0) {
            toast({
                variant: "destructive",
                title: "Extraction Failed",
                description: "We couldn't find any meals in your diet plan. Please try another file.",
            });
            setIsLoading(false);
            return;
        }

        setDietaryInfo(extractedInfo);
        generateSuggestions(extractedInfo);
      };
      reader.onerror = (error) => {
        console.error('Error reading file:', error);
        toast({
          variant: "destructive",
          title: "File Read Error",
          description: "There was a problem reading your file. Please try again.",
        });
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Error processing PDF:', error);
      toast({
        variant: "destructive",
        title: "Processing Error",
        description: "Something went wrong while processing your PDF. Please ensure it's a valid diet plan.",
      });
      setIsLoading(false);
    }
  };

  const generateSuggestions = async (info: ExtractDietaryInformationOutput) => {
    setIsLoading(true);
    try {
      const suggestions = await generateDailyMealSuggestions({ meals: info.meals as Meal[] });
      setMealSuggestions(suggestions);
    } catch (error) {
      console.error('Error generating suggestions:', error);
      toast({
        variant: "destructive",
        title: "Suggestion Error",
        description: "We couldn't generate meal suggestions at this time. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = () => {
    if (dietaryInfo) {
      generateSuggestions(dietaryInfo);
    }
  };

  const handleUploadNew = () => {
    setDietaryInfo(null);
    setMealSuggestions(null);
  };

  return (
    <div className="flex flex-col min-h-screen">
        <header className="py-6 px-4 sm:px-6 lg:px-8 border-b">
            <div className="container mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Leaf className="h-8 w-8 text-primary" />
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">Diet Genie</h1>
                </div>
            </div>
        </header>

        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            {dietaryInfo && mealSuggestions ? (
                <MealDashboard
                    mealSuggestions={mealSuggestions}
                    onRegenerate={handleRegenerate}
                    onUploadNew={handleUploadNew}
                    isLoading={isLoading}
                />
            ) : (
                <UploadDietPlan onFileUpload={handleFileUpload} isLoading={isLoading} />
            )}
        </main>
        
        <footer className="py-6 px-4 sm:px-6 lg:px-8 text-center text-muted-foreground text-sm">
            <p>&copy; {new Date().getFullYear()} Diet Genie. Your AI Diet Rival.</p>
        </footer>
    </div>
  );
}
