'use client'

import React, { useEffect, useState, ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/contexts/LanguageContext'
import { loadTranslation, TranslationContent, QuickLink } from '@/lib/translation-loader'
import { Prose } from '@/components/Prose'
import { QuickLinks, QuickLink as QuickLinkComponent } from '@/components/QuickLinks'
import { slugifyWithCounter } from '@sindresorhus/slugify'

/**
 * Renders a single translation content item as a React component
 */
function renderTranslationItem(
  item: TranslationContent,
  slugify: ReturnType<typeof slugifyWithCounter>,
  index: number
): ReactNode {
  if (item.type === 'heading' && item.text) {
    const level = item.level || 2
    const HeadingTag = `h${level}` as keyof JSX.IntrinsicElements
    const id = item.id || slugify(item.text)
    
    return (
      <HeadingTag key={`heading-${index}`} id={id}>
        {parseMarkdownText(item.text)}
      </HeadingTag>
    )
  } else if (item.type === 'paragraph' && item.text) {
    return (
      <p key={`paragraph-${index}`}>
        {parseMarkdownText(item.text)}
      </p>
    )
  } else if (item.type === 'list' && item.items) {
    return (
      <ul key={`list-${index}`}>
        {item.items.map((listItem, itemIndex) => (
          <li key={`list-item-${itemIndex}`}>
            {parseMarkdownText(listItem)}
          </li>
        ))}
      </ul>
    )
  } else if (item.type === 'table' && item.table) {
    return (
      <div key={`table-${index}`} className="my-8 overflow-x-auto">
        <table className="min-w-full divide-y divide-[#D3D3D3] dark:divide-[#404040] border border-[#D3D3D3] dark:border-[#404040] rounded-lg">
          <thead className="bg-[#F5F5F5] dark:bg-[#1F1F1F]">
            <tr>
              {item.table.headers.map((header, headerIndex) => (
                <th
                  key={`header-${headerIndex}`}
                  className={`px-4 py-3 text-left text-sm font-semibold text-[#000000] dark:text-[#E5E5E5] ${
                    headerIndex === 0 ? '' : 'text-center'
                  } ${headerIndex > 0 ? 'border-l border-[#D3D3D3] dark:border-[#404040]' : ''}`}
                >
                  {parseMarkdownText(header)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-[#FFFFFF] dark:bg-[#161616] divide-y divide-[#D3D3D3] dark:divide-[#404040]">
            {item.table.rows.map((row, rowIndex) => (
              <tr key={`row-${rowIndex}`} className="hover:bg-[#F5F5F5] dark:hover:bg-[#1F1F1F]">
                {row.map((cell, cellIndex) => (
                  <td
                    key={`cell-${cellIndex}`}
                    className={`px-4 py-3 text-sm text-[#3D3D3D] dark:text-[#A3A3A3] ${
                      cellIndex === 0 ? 'font-medium text-[#000000] dark:text-[#E5E5E5]' : 'text-center'
                    } ${cellIndex > 0 ? 'border-l border-[#D3D3D3] dark:border-[#404040]' : ''}`}
                  >
                    {parseMarkdownText(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  
  return null
}

/**
 * Parses markdown-like text (links, bold) and converts to React nodes
 */
function parseMarkdownText(text: string): ReactNode {
  const parts: ReactNode[] = []
  let lastIndex = 0
  
  // Match markdown links: [text](url)
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g
  // Match bold text: **text**
  const boldRegex = /\*\*([^*]+)\*\*/g
  
  // Combine all matches with their positions
  const matches: Array<{
    index: number
    length: number
    type: 'link' | 'bold'
    content: string
    url?: string
  }> = []
  
  let match
  while ((match = linkRegex.exec(text)) !== null) {
    matches.push({
      index: match.index,
      length: match[0].length,
      type: 'link',
      content: match[1],
      url: match[2],
    })
  }
  
  while ((match = boldRegex.exec(text)) !== null) {
    matches.push({
      index: match.index,
      length: match[0].length,
      type: 'bold',
      content: match[1],
    })
  }
  
  // Sort matches by index
  matches.sort((a, b) => a.index - b.index)
  
  // Build React nodes
  matches.forEach((match, matchIndex) => {
    // Add text before match
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index))
    }
    
    // Add match content
    if (match.type === 'link' && match.url) {
      parts.push(
        <a
          key={`link-${matchIndex}`}
          href={match.url}
          className="font-medium text-[#E2262F] underline underline-offset-2 decoration-[#E2262F]/30 decoration-1 hover:decoration-[#E2262F]/60 hover:decoration-2 dark:text-[#E2262F] dark:decoration-[#E2262F]/40 dark:hover:decoration-[#E2262F]/70"
        >
          {match.content}
        </a>
      )
    } else if (match.type === 'bold') {
      parts.push(<strong key={`bold-${matchIndex}`}>{match.content}</strong>)
    }
    
    lastIndex = match.index + match.length
  })
  
  // Add remaining text
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex))
  }
  
  return parts.length > 0 ? <>{parts}</> : text
}

/**
 * Component that wraps Prose and translates content based on current language
 * Falls back to original children if translation is not available
 */
export function TranslatedContent({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const { language } = useLanguage()
  const [contentItems, setContentItems] = useState<ReactNode[]>([])
  const [quickLinks, setQuickLinks] = useState<QuickLink[] | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasTranslation, setHasTranslation] = useState(false)

  useEffect(() => {
    async function loadTranslatedContent() {
      setIsLoading(true)
      
      // Only translate if language is not English (English is the default)
      if (language === 'en') {
        setHasTranslation(false)
        setIsLoading(false)
        return
      }

      try {
        const translation = await loadTranslation(pathname, language)
        
        if (translation && translation.content) {
          const slugify = slugifyWithCounter()
          const rendered = translation.content.map((item, index) =>
            renderTranslationItem(item, slugify, index)
          )
          
          setContentItems(rendered)
          setQuickLinks(translation.quickLinks || null)
          setHasTranslation(true)
        } else {
          setHasTranslation(false)
        }
      } catch (error) {
        console.error('Failed to load translation:', error)
        setHasTranslation(false)
      } finally {
        setIsLoading(false)
      }
    }

    loadTranslatedContent()
  }, [pathname, language])

  // Show loading state (or original content) while loading
  if (isLoading) {
    return <Prose>{children}</Prose>
  }

  // If translation exists, render it; otherwise render original content
  if (hasTranslation && contentItems.length > 0) {
    // Render first paragraph (welcome text), then quickLinks, then rest of content
    const firstParagraph = contentItems[0]
    const restContent = contentItems.slice(1)
    
    return (
      <Prose>
        {/* Render first paragraph (welcome text) before quickLinks */}
        {firstParagraph}
        {/* Render quickLinks after first paragraph */}
        {quickLinks && quickLinks.length > 0 && (
          <QuickLinks>
            {quickLinks.map((link, index) => (
              <QuickLinkComponent
                key={index}
                title={link.title}
                description={link.description}
                href={link.href}
                icon={link.icon as any}
              />
            ))}
          </QuickLinks>
        )}
        {/* Render rest of content after quickLinks */}
        {restContent}
      </Prose>
    )
  }

  // Fallback to original content
  return <Prose>{children}</Prose>
}
