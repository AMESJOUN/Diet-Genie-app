import { config } from 'dotenv';
config();

import '@/ai/flows/extract-dietary-information.ts';
import '@/ai/flows/generate-daily-meal-suggestions.ts';