'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import { navigation } from '@/lib/navigation'
import { useLanguage } from '@/contexts/LanguageContext'
import { translateNavigation } from '@/lib/navigation-translations'
import { loadTranslation } from '@/lib/translation-loader'
import { useEffect, useState } from 'react'

export function Navigation({
  className,
  onLinkClick,
}: {
  className?: string
  onLinkClick?: React.MouseEventHandler<HTMLAnchorElement>
}) {
  const pathname = usePathname()
  const { language } = useLanguage()
  const [overviewNav, setOverviewNav] = useState<Record<string, string> | null>(null)

  useEffect(() => {
    let cancelled = false

    async function loadNav() {
      // Only load per-page navigation map for overview pages
      if (!pathname.startsWith('/docs/overview/')) {
        setOverviewNav(null)
        return
      }

      try {
        const translation = await loadTranslation(pathname, language)
        if (!cancelled) {
          setOverviewNav(translation?.navigation || null)
        }
      } catch {
        if (!cancelled) {
          setOverviewNav(null)
        }
      }
    }

    loadNav()
    return () => {
      cancelled = true
    }
  }, [pathname, language])

  function getLabel(text: string, sectionTitle: string): string {
    // For Overview section, prefer the current page's message file navigation map
    if (sectionTitle === 'Overview' && overviewNav && overviewNav[text]) {
      return overviewNav[text]
    }
    return translateNavigation(text, language)
  }

  return (
    <nav className={clsx('text-base lg:text-sm', className)}>
      <ul role="list" className="space-y-9">
        {navigation.map((section) => (
          <li key={section.title}>
            <h2 className="font-display font-medium text-[#000000] dark:text-[#E5E5E5] dark:font-normal">
              {getLabel(section.title, section.title)}
            </h2>
            <ul
              role="list"
              className="mt-2 space-y-2 border-l-2 border-[#D3D3D3] lg:mt-4 lg:space-y-4 dark:border-[#404040]"
            >
              {section.links.map((link) => (
                <li key={link.href} className="relative">
                  <Link
                    href={link.href}
                    onClick={onLinkClick}
                    className={clsx(
                      'block w-full pl-3.5 before:pointer-events-none before:absolute before:top-1/2 before:-left-1 before:h-1.5 before:w-1.5 before:-translate-y-1/2 before:rounded-full',
                      link.href === pathname
                        ? 'font-semibold text-[#E2262F] before:bg-[#E2262F] dark:font-medium'
                        : 'text-[#3D3D3D] before:hidden before:bg-[#D3D3D3] hover:text-[#000000] hover:before:block dark:text-[#A3A3A3] dark:before:bg-[#404040] dark:hover:text-[#E5E5E5]',
                    )}
                  >
                    {getLabel(link.title, section.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  )
}
