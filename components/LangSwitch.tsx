// auth-app/components/LangSwitch.tsx
"use client";
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

type Props = {
    currentLang: 'en' | 'am';
};

export default function LangSwitch({ currentLang }: Props) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const switchLanguage = (newLang: 'en' | 'am') => {
        // Get existing parameters and update/set the 'lang' parameter
        const params = new URLSearchParams(searchParams.toString());
        params.set('lang', newLang);
        
        // Push the new URL with the updated query parameter
        router.push(`${pathname}?${params.toString()}`);
    };
    
    const targetLang = currentLang === 'en' ? 'am' : 'en';

    return (
        <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
            <button
                onClick={() => switchLanguage(targetLang)}
                className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-2 px-4 rounded-lg transition duration-200 text-sm"
            >
                {/* Display the target language */}
                Switch to {targetLang === 'am' ? 'Amharic' : 'English'} 
            </button>
        </div>
    );
}