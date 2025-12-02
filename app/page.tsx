// auth-app/app/page.tsx (Fixed for Next.js 15+)
import Link from "next/link";
import React from 'react';
import { getTranslations } from '@/lib/get-translations';
import LangSwitch from '@/components/LangSwitch';

type Props = {
  searchParams: Promise<{ lang?: string }>; // Now a Promise!
};

const APPS_CONFIG = [
  {
    key: "movies",
    icon: "🎬",
    url: "http://app1.localtest.me:3001",
  },
  {
    key: "other",
    icon: "💼",
    url: "http://app2.localtest.me:3002",
  },
];

export default async function Dashboard({ searchParams }: Props) {
  // Await searchParams first!
  const params = await searchParams;
  const currentLang = params.lang === 'am' ? 'am' : 'en';

  const dict = await getTranslations(currentLang);

  const apps = APPS_CONFIG.map(app => ({
    ...app,
    name: dict[`${app.key}_app_name`],
    description: dict[`${app.key}_app_desc`],
  }));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-4 relative">
      
      <LangSwitch currentLang={currentLang as 'en' | 'am'} />

      <Link 
        href={`/profile?lang=${currentLang}`} 
        className="absolute top-20 right-8 text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition duration-200 flex items-center p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
      >
        ⚙️ {dict.dashboard_profile_link}
      </Link>

      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-3 tracking-tight interrogated">
          {dict.dashboard_title}
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          {dict.dashboard_subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
        {apps.map((app) => (
          <Link 
            key={app.url} 
            href={`${app.url}?lang=${currentLang}`}
            className="group block transition-all duration-300 ease-in-out transform hover:scale-[1.03] hover:shadow-2xl rounded-xl"
          >
            <div className="p-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg h-full flex flex-col justify-between">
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
              
              <div className="mt-auto flex items-center text-blue-600 dark:text-blue-400 font-semibold group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors duration-200">
                {dict.launch_app_button}
                <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-12 text-sm text-gray-500 dark:text-gray-500 max-w-lg text-center">
        * {dict.footer_note}
      </p>
    </div>
  );
}