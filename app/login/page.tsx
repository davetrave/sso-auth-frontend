// auth-app/app/login/page.tsx (New Server Component Wrapper)
import React from 'react';
import { getTranslations } from '@/lib/get-translations';
import LoginClient from '@/components/LoginClient'; // 🔑 Import the new client component
import LangSwitch from '@/components/LangSwitch'; // 🔑 Import the new switch component

// --- CONFIGURATION ---
const DEFAULT_REDIRECT_URL: string = 'https://app1.localtest.me:3001/';

// Define the expected props for the Server Component (query parameters)
type Props = {
    searchParams: { lang?: string, returnUrl?: string };
};

// 🔑 Converted to an Async Server Component
export default async function LoginPage({ searchParams }: Props): Promise<React.ReactElement> {
    
    // 1. Determine the current language from the query parameter (default to 'en')
    const params = await searchParams;
    const currentLang = params.lang === 'am' ? 'am' : 'en';
    

    
    // 2. Fetch the corresponding dictionary on the server
    const dict = await getTranslations(currentLang);

    // 3. Determine final redirect target (pass to client component)
    const returnUrl = searchParams.returnUrl;
    const redirectTarget = returnUrl ? decodeURIComponent(returnUrl) : DEFAULT_REDIRECT_URL;

    return (
        // Main container using Tailwind for centering and styling
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4 relative">
            
            {/* 🔑 Language Switch Button */}
            <LangSwitch currentLang={currentLang as 'en' | 'am'} />
            
            <div className="w-full max-w-md bg-white dark:bg-gray-800 shadow-xl rounded-xl p-8 space-y-6">
                
                {/* 🔑 Render the Client Component with the dictionary */}
                <LoginClient 
                    dict={dict} 
                    redirectTarget={redirectTarget} 
                />
                
            </div>
        </div>
    );
}