import type { ResourceLoader } from 'next-i18next/proxy'
export const supportedLngs = ['en', 'vi'] as const
export const fallbackLng = 'vi'
export const defaultNS = 'common'
export const ns = ['common', 'home', 'dashboard', 'ai-coach', 'profile'] as const
type SupportedLanguage = (typeof supportedLngs)[number]
type Namespace = (typeof ns)[number]
const localeLoaders: Record<
  SupportedLanguage,
  Record<Namespace, () => Promise<unknown>>
> = {
  en: {
    common: () => import('./locales/en/common.json'),
    home: () => import('./locales/en/home.json'),
    dashboard: () => import('./locales/en/dashboard.json'),
    'ai-coach': () => import('./locales/en/ai-coach.json'),
    profile: () => import('./locales/en/profile.json'),
  },
  vi: {
    common: () => import('./locales/vi/common.json'),
    home: () => import('./locales/vi/home.json'),
    dashboard: () => import('./locales/vi/dashboard.json'),
    'ai-coach': () => import('./locales/vi/ai-coach.json'),
    profile: () => import('./locales/vi/profile.json'),
  },
}
export const resourceLoader: ResourceLoader = async (
  language,
  namespace,
) => {
  const languageLoaders = localeLoaders[language as SupportedLanguage]
  const loader = languageLoaders?.[namespace as Namespace]
  if (!loader) {
    throw new Error(
      `Unsupported i18n resource request: ${language}/${namespace}`,
    )
  }
  return loader()
}