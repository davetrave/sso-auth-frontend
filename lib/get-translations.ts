// auth-app/lib/get-translations.ts
import 'server-only';

// 🔑 FIX: Use static top-level imports for known JSON files
import en from '@/locales/en.json';
import am from '@/locales/am.json';

// Define the shape of the dictionary for type safety
export type Dictionary = { [key: string]: string };

// 🔑 Store the imported objects directly in a map
const dictionaries: { [key: string]: Dictionary } = {
  en: en as Dictionary,
  am: am as Dictionary,
};

// Function to fetch the correct dictionary based on the locale string
export const getTranslations = async (locale: string): Promise<Dictionary> => {
    // Default to 'en' if locale is not 'am'
    const finalLocale = locale === 'am' ? 'am' : 'en'; 
    
    // Return the statically imported object
    return dictionaries[finalLocale] || dictionaries.en;
};