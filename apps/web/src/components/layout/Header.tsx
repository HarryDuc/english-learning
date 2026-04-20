'use client';

import { useTheme } from 'next-themes';
import { Sun, Moon, Bell, User, Languages } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const SUPPORTED_LANGUAGES = ['en', 'vi'] as const;
const LANGUAGE_LABELS: Record<(typeof SUPPORTED_LANGUAGES)[number], string> = {
  en: 'English',
  vi: 'Tiếng Việt',
};

export default function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const languageDropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        languageDropdownRef.current &&
        !languageDropdownRef.current.contains(event.target as Node)
      ) {
        setIsLanguageMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const pathnameSegments = pathname.split('/').filter(Boolean);
  const currentLanguage = SUPPORTED_LANGUAGES.includes(
    pathnameSegments[0] as (typeof SUPPORTED_LANGUAGES)[number],
  )
    ? (pathnameSegments[0] as (typeof SUPPORTED_LANGUAGES)[number])
    : 'vi';

  const handleLanguageChange = (
    nextLanguage: (typeof SUPPORTED_LANGUAGES)[number],
  ) => {
    const nextSegments = [...pathnameSegments];

    if (
      nextSegments.length > 0 &&
      SUPPORTED_LANGUAGES.includes(
        nextSegments[0] as (typeof SUPPORTED_LANGUAGES)[number],
      )
    ) {
      nextSegments[0] = nextLanguage;
    } else {
      nextSegments.unshift(nextLanguage);
    }

    const searchQuery = searchParams.toString();
    const nextPathname = `/${nextSegments.join('/')}`;
    const nextUrl = searchQuery ? `${nextPathname}?${searchQuery}` : nextPathname;

    router.push(nextUrl);
    setIsLanguageMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm border-b border-zinc-200 dark:border-zinc-800">
      <div className="flex items-center justify-between px-6 py-4 lg:ml-64">
        {/* Search bar - can be added later */}
        <div className="flex-1 max-w-xl">
          <input
            type="text"
            placeholder={
              // Change placeholder color based on theme using Tailwind utility
              "Search words, sentences..."
            }
            className="w-full px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-zinc-500 dark:placeholder-zinc-400 text-zinc-900 dark:text-zinc-100"
          />
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-4">
          {/* Language switcher */}
          <div ref={languageDropdownRef} className="relative">
            <button
              onClick={() => setIsLanguageMenuOpen((previousValue) => !previousValue)}
              className="flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium uppercase text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-950 dark:text-white dark:hover:bg-zinc-900"
            >
              <Languages className="h-3.5 w-3.5" />
              {currentLanguage}
            </button>

            {isLanguageMenuOpen && (
              <div className="absolute right-0 mt-2 w-36 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-700 dark:bg-zinc-950">
                {SUPPORTED_LANGUAGES.map((language) => (
                  <button
                    key={language}
                    onClick={() => handleLanguageChange(language)}
                    className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                      currentLanguage === language
                        ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-200'
                        : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-900'
                    }`}
                  >
                    {LANGUAGE_LABELS[language]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
            <Bell className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Theme toggle */}
          {mounted && resolvedTheme && (
            <button
              onClick={() =>
                setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
              }
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              {resolvedTheme === 'light' ? (
                <Moon className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
              ) : (
                <Sun className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
              )}
            </button>
          )}

          {/* User profile */}
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
            <div className="w-8 h-8 rounded-full bg-linear-to-r from-blue-500 to-purple-500 flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="hidden md:block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              User
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

