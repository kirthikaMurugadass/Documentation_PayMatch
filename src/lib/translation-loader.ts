/**
 * Translation loader utility
 * Loads JSON translation files for the Getting Started page (and other docs) based on pathname and language.
 */

export type TranslationContent = {
  type: 'paragraph' | 'heading' | 'list' | 'table'
  text?: string
  level?: number
  items?: string[]
  id?: string
  table?: {
    headers: string[]
    rows: string[][]
  }
}

export type QuickLink = {
  title: string
  description: string
  href: string
  icon: string
}

export type TranslationFile = {
  title: string
  sectionLabel?: string
  onThisPage?: string
  headings?: Record<string, string>
  quickLinks?: QuickLink[]
  content: TranslationContent[]
}

const translationCache = new Map<string, TranslationFile | null>()

/**
 * Converts a Next.js pathname to a translation file path
 * Examples:
 * - "/" -> "overview/getting-started"
 * - "/docs/overview/what-is-paymatch" -> "overview/what-is-paymatch"
 */
function pathnameToTranslationPath(pathname: string): string {
  // Remove leading and trailing slashes
  let path = pathname.replace(/^\/|\/$/g, '')

  // Root maps to Getting Started overview
  if (path === '') {
    return 'overview/getting-started'
  }

  // Strip "docs/" prefix if present
  if (path.startsWith('docs/')) {
    path = path.replace(/^docs\//, '')
  }

  return path || 'overview/getting-started'
}

/**
 * Loads a translation file on the client using fetch.
 * Falls back to English if the requested language is missing.
 */
export async function loadTranslation(
  pathname: string,
  language: 'en' | 'de',
): Promise<TranslationFile | null> {
  const translationPath = pathnameToTranslationPath(pathname)
  const cacheKey = `${translationPath}:${language}`

  if (translationCache.has(cacheKey)) {
    return translationCache.get(cacheKey)!
  }

  async function fetchJson(lang: 'en' | 'de') {
    const res = await fetch(`/api/translations/${translationPath}/${lang}.json`)
    if (!res.ok) return null
    return (await res.json()) as TranslationFile
  }

  try {
    const current = await fetchJson(language)
    if (current) {
      translationCache.set(cacheKey, current)
      return current
    }

    if (language !== 'en') {
      const fallback = await fetchJson('en')
      translationCache.set(cacheKey, fallback)
      return fallback
    }

    translationCache.set(cacheKey, null)
    return null
  } catch (error) {
    console.error('Failed to load translation', error)

    if (language !== 'en') {
      try {
        const fallback = await fetchJson('en')
        translationCache.set(cacheKey, fallback)
        return fallback
      } catch {
        // ignore
      }
    }

    translationCache.set(cacheKey, null)
    return null
  }
}

export function getTranslationPath(pathname: string): string {
  return pathnameToTranslationPath(pathname)
}

