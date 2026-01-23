'use client'

import {
  Label,
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/react'
import { Globe } from 'lucide-react'
import clsx from 'clsx'

import { useLanguage } from '@/contexts/LanguageContext'

const languages = [
  { name: 'English', value: 'en', code: 'EN' },
  { name: 'Deutsch', value: 'de', code: 'DE' },
]

export function LanguageSwitcher(
  props: React.ComponentPropsWithoutRef<typeof Listbox<'div'>>,
) {
  const { language, setLanguage } = useLanguage()

  const handleLanguageChange = (value: string) => {
    setLanguage(value as 'en' | 'de')
  }

  const getCurrentLanguageCode = () => {
    const current = languages.find((lang) => lang.value === language)
    return current?.code || 'EN'
  }

  return (
    <Listbox as="div" value={language} onChange={handleLanguageChange} {...props}>
      <Label className="sr-only">Language</Label>
      <ListboxButton
        className="flex h-6 items-center justify-center gap-1.5 rounded-lg px-2 shadow-md ring-1 shadow-black/5 ring-black/5 transition-all duration-200 hover:bg-[#F5F5F5] hover:shadow-md hover:ring-black/10 focus:outline-none focus:ring-2 focus:ring-[#ef4444]/20 focus:ring-offset-2 dark:bg-[#3D3D3D] dark:ring-white/5 dark:ring-inset dark:hover:bg-[#404040] dark:hover:ring-white/10 dark:focus:ring-[#ef4444]/30 dark:focus:ring-offset-[#161616]"
        aria-label="Select language"
      >
        <Globe
          className="h-3.5 w-3.5 stroke-[#ef4444] transition-all duration-200 flex-shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
        <span className="text-xs font-semibold text-[#000000] dark:text-[#E5E5E5] whitespace-nowrap">
          {getCurrentLanguageCode()}
        </span>
      </ListboxButton>
      <ListboxOptions
        className="absolute top-full right-0 mt-2 w-44 rounded-lg bg-[#1F1F1F] p-1 shadow-xl ring-1 ring-[#404040]/50 transition-all duration-200 ease-out data-[closed]:scale-95 data-[closed]:opacity-0 data-[open]:scale-100 data-[open]:opacity-100 dark:bg-[#1F1F1F] dark:ring-[#404040]/50 z-50"
      >
        {languages.map((langItem) => (
          <ListboxOption
            key={langItem.value}
            value={langItem.value}
            className={({ focus, selected }) =>
              clsx(
                'flex cursor-pointer items-center rounded-md px-3 py-2 text-sm select-none transition-colors duration-150',
                {
                  'bg-[#2A2A2A] text-[#FFFFFF] font-medium': selected,
                  'text-[#E5E5E5]': focus && !selected,
                  'text-[#A3A3A3]': !focus && !selected,
                  'bg-[#2A2A2A]': focus && !selected,
                },
              )
            }
          >
            {() => (
              <span className="w-full">
                {langItem.name} ({langItem.code})
              </span>
            )}
          </ListboxOption>
        ))}
      </ListboxOptions>
    </Listbox>
  )
}