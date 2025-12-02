// auth-app/app/page.tsx (Complete, Copy-Paste Replacement)
import Link from "next/link";
import React from 'react';
import { getTranslations } from '@/lib/get-translations';
import LangSwitch from '@/components/LangSwitch'; // 🔑 Import the new switch component

// Define the expected props for the Server Component (query parameters)
type Props = {
    searchParams: { lang?: string };
};

// Configuration for your two applications (using generic keys for translation)
const APPS_CONFIG = [
    {
        key: "movies", // Used for translation lookup
        icon: "🎬",
        url: "http://app1.localtest.me:3001",
    },
    {
        key: "other", // Used for translation lookup
        icon: "💼",
        url: "http://app2.localtest.me:3002",
    },
];

// 🔑 Make the component async to fetch translations
export default async function Dashboard({ searchParams }: Props) {
    // 1. Determine the current language from the query parameter (default to 'en')
    const currentLang = searchParams.lang === 'am' ? 'am' : 'en'; 
    
    // 2. Fetch the corresponding dictionary
    const dict = await getTranslations(currentLang);

    // 3. Create app details using fetched translations
    const apps = APPS_CONFIG.map(app => ({
        ...app,
        name: dict[`${app.key}_app_name`],
        description: dict[`${app.key}_app_desc`],
    }));

    return (
        // Main container
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-4 relative">
            
            {/* 🔑 Language Switch Button */}
            <LangSwitch currentLang={currentLang as 'en' | 'am'} />

            {/* Profile Link (Modified to include current language parameter) */}
            <Link 
                href={`/profile?lang=${currentLang}`} 
                className="absolute top-20 right-8 text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition duration-200 flex items-center p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
                ⚙️ {dict.dashboard_profile_link}
            </Link>

            {/* Header Section */}
            <div className="text-center mb-12">
                <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-3 tracking-tight">
                    {dict.dashboard_title}
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                    {dict.dashboard_subtitle}
                </p>
            </div>

            {/* Application Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
                {apps.map((app, index) => (
                    // Link wrapper for navigation (pass language to the app URL)
                    <Link 
                        key={app.url} 
                        href={`${app.url}?lang=${currentLang}`} // 🔑 Pass language as query param
                        className="group block transition-all duration-300 ease-in-out transform hover:scale-[1.03] hover:shadow-2xl rounded-xl"
                    >
                        <div className="p-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg h-full flex flex-col justify-between">
                            
                            {/* Card Content */}
                            <div>
                                <div className="text-5xl mb-4 transition-all duration-300 group-hover:rotate-6">
                                    {app.icon}
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                    {app.name}
                                </h2>
                                <p className="text-gray-600 dark:text-gray-400 mb-6">
                                    {app.description}
                                </p>
                            </div>
                            
                            {/* Action Link Text */}
                            <div className="mt-auto flex items-center text-blue-600 dark:text-blue-400 font-semibold group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors duration-200">
                                {dict.launch_app_button}
                                <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">→</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Footer Note */}
            <p className="mt-12 text-sm text-gray-500 dark:text-gray-500 max-w-lg text-center">
                * {dict.footer_note}
            </p>
        </div>
    );
}