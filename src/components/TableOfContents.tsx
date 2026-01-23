'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import { type Section, type Subsection } from '@/lib/sections'
import { useLanguage } from '@/contexts/LanguageContext'
import { loadTranslation } from '@/lib/translation-loader'

export function TableOfContents({
  tableOfContents,
}: {
  tableOfContents: Array<Section>
}) {
  const [currentSection, setCurrentSection] = useState(tableOfContents[0]?.id)
  const pathname = usePathname()
  const { language } = useLanguage()
  const [headingMap, setHeadingMap] = useState<Record<string, string> | null>(null)
  const [onThisPageLabel, setOnThisPageLabel] = useState('On this page')

  useEffect(() => {
    let cancelled = false

    async function loadHeadings() {
      if (language === 'en') {
        setHeadingMap(null)
        setOnThisPageLabel('On this page')
        return
      }

      try {
        const translation = await loadTranslation(pathname, language)
        if (!cancelled && translation) {
          setHeadingMap(translation.headings || null)
          setOnThisPageLabel(translation.onThisPage || 'On this page')
        }
      } catch {
        if (!cancelled) {
          setHeadingMap(null)
          setOnThisPageLabel('On this page')
        }
      }
    }

    loadHeadings()
    return () => {
      cancelled = true
    }
  }, [pathname, language])

  function translateHeading(englishTitle: string): string {
    if (!headingMap) return englishTitle
    return headingMap[englishTitle] || englishTitle
  }

  const getHeadings = useCallback((tableOfContents: Array<Section>) => {
    return tableOfContents
      .flatMap((node) => [node.id, ...node.children.map((child) => child.id)])
      .map((id) => {
        const el = document.getElementById(id)
        if (!el) return null

        const style = window.getComputedStyle(el)
        const scrollMt = parseFloat(style.scrollMarginTop)

        const top = window.scrollY + el.getBoundingClientRect().top - scrollMt
        return { id, top }
      })
      .filter((x): x is { id: string; top: number } => x !== null)
  }, [])

  useEffect(() => {
    if (tableOfContents.length === 0) return
    const headings = getHeadings(tableOfContents)
    if (headings.length === 0) return
    function onScroll() {
      const top = window.scrollY
      let current = headings[0].id
      for (const heading of headings) {
        if (top >= heading.top - 10) {
          current = heading.id
        } else {
          break
        }
      }
      setCurrentSection(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [getHeadings, tableOfContents])

  function isActive(section: Section | Subsection) {
    if (section.id === currentSection) {
      return true
    }
    if (!section.children) {
      return false
    }
    return section.children.findIndex(isActive) > -1
  }

  return (
    <div className="hidden xl:sticky xl:top-19 xl:-mr-6 xl:block xl:h-[calc(100vh-4.75rem)] xl:flex-none xl:overflow-y-auto xl:py-16 xl:pr-6">
      <nav aria-labelledby="on-this-page-title" className="w-56">
        {tableOfContents.length > 0 && (
          <>
            <h2
              id="on-this-page-title"
              className="font-display text-sm font-medium text-[#000000] dark:text-[#E5E5E5] dark:font-normal"
            >
              {onThisPageLabel}
            </h2>
            <ol role="list" className="mt-4 space-y-3 text-sm">
              {tableOfContents.map((section) => (
                <li key={section.id}>
                  <h3>
                    <Link
                      href={`#${section.id}`}
                      className={clsx(
                        isActive(section)
                          ? 'text-[#E2262F]'
                          : 'font-normal text-[#3D3D3D] hover:text-[#000000] dark:text-[#A3A3A3] dark:hover:text-[#E5E5E5]',
                      )}
                    >
                      {translateHeading(section.title)}
                    </Link>
                  </h3>
                  {section.children.length > 0 && (
                    <ol
                      role="list"
                      className="mt-2 space-y-3 pl-5 text-[#3D3D3D] dark:text-[#A3A3A3]"
                    >
                      {section.children.map((subSection) => (
                        <li key={subSection.id}>
                          <Link
                            href={`#${subSection.id}`}
                            className={
                              isActive(subSection)
                                ? 'text-[#E2262F]'
                                : 'hover:text-[#000000] dark:hover:text-[#E5E5E5]'
                            }
                          >
                            {translateHeading(subSection.title)}
                          </Link>
                        </li>
                      ))}
                    </ol>
                  )}
                </li>
              ))}
            </ol>
          </>
        )}
      </nav>
    </div>
  )
}
