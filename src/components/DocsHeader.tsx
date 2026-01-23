'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

import { navigation } from '@/lib/navigation'
import { useLanguage } from '@/contexts/LanguageContext'
import { translateNavigation } from '@/lib/navigation-translations'
import { loadTranslation } from '@/lib/translation-loader'

export function DocsHeader({ title }: { title?: string }) {
  const pathname = usePathname()
  const { language } = useLanguage()
  const [translatedTitle, setTranslatedTitle] = useState<string | undefined>(title)
  const section = navigation.find((section) =>
    section.links.find((link) => link.href === pathname),
  )

  useEffect(() => {
    let cancelled = false

    async function loadTitle() {
      if (language === 'en') {
        setTranslatedTitle(title)
        return
      }

      try {
        const translation = await loadTranslation(pathname, language)
        if (!cancelled && translation) {
          setTranslatedTitle(translation.title || title)
        }
      } catch {
        if (!cancelled) {
          setTranslatedTitle(title)
        }
      }
    }

    loadTitle()
    return () => {
      cancelled = true
    }
  }, [pathname, language, title])

  if (!translatedTitle && !section) {
    return null
  }

  return (
    <header className="mb-9 space-y-1">
      {section && (
        <p className="font-display text-sm font-medium text-[#E2262F]">
          {translateNavigation(section.title, language)}
        </p>
      )}
      {translatedTitle && (
        <h1 className="font-display text-3xl tracking-tight text-[#000000] dark:text-[#E5E5E5] dark:font-medium">
          {translatedTitle}
        </h1>
      )}
    </header>
  )
}
