'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'
import logoImage from '@/public/LOGO-04.png'
import { Hero } from '@/components/Hero'
import { Logo, Logomark } from '@/components/Logo'
import { MobileNavigation } from '@/components/MobileNavigation'
import { Navigation } from '@/components/Navigation'
import { Search } from '@/components/Search'
import { ThemeSelector } from '@/components/ThemeSelector'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'



function Header() {
  let [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header
      className={clsx(
        'sticky top-0 z-50 flex flex-none flex-wrap items-center justify-between bg-[#FFFFFF] px-4 py-5 transition duration-500 sm:px-6 lg:px-8',
        isScrolled
          ? 'dark:bg-[#161616]/95 dark:backdrop-blur-sm dark:[@supports(backdrop-filter:blur(0))]:bg-[#161616]/75'
          : 'dark:bg-transparent',
      )}
    >
      <div className="mr-6 flex lg:hidden">
        <MobileNavigation />
      </div>
      <div className="relative flex grow basis-0 items-center">
        <Link href="/" aria-label="Home page">
          <Logomark className="h-9 w-9 lg:hidden" />
          <Logo className="hidden h-9 w-auto fill-[#000000] lg:block dark:fill-[#E5E5E5]" />
        </Link>
      </div>
      <div className="-my-5 mr-6 sm:mr-8 md:mr-0">
        <Search />
      </div>
      <div className="relative flex basis-0 justify-end gap-6 sm:gap-8 md:grow">
        <LanguageSwitcher className="relative z-10" />
        <ThemeSelector className="relative z-10" />
        <Link 
          href="https://staging.paymatch.app/en" 
          className="group relative flex items-center transition-opacity duration-200 hover:opacity-80 dark:hover:opacity-90" 
          aria-label="PayMatch"
        >
          <Image
            src={logoImage}
            alt="PayMatch"
            width={24}
            height={24}
            className="h-6 w-6 transition-all duration-200 group-hover:brightness-110 dark:brightness-90 dark:group-hover:brightness-100"
          />
        </Link>
      </div>
    </header>
  )
}

export function Layout({ children }: { children: React.ReactNode }) {
  let pathname = usePathname()
  // Only show Hero on the exact home page, not on any documentation pages
  let isHomePage = pathname === '/' || pathname === ''

  return (
    <div className="flex w-full flex-col">
      <Header />

      {isHomePage && <Hero />}

      <div className={clsx(
        'relative mx-auto flex w-full max-w-8xl flex-auto justify-center sm:px-2 lg:px-8 xl:px-12',
        !isHomePage && 'pt-0'
      )}>
        <div className="hidden lg:relative lg:block lg:flex-none">
          <div className="absolute inset-y-0 right-0 w-[50vw] bg-[#FFFFFF] dark:hidden" />
          <div className="absolute top-16 right-0 bottom-0 hidden h-12 w-px bg-[#404040] dark:block" />
          <div className="absolute top-28 right-0 bottom-0 hidden w-px bg-[#404040] dark:block" />
          <div className="sticky top-19 -ml-0.5 h-[calc(100vh-4.75rem)] w-64 overflow-x-hidden overflow-y-auto py-16 pr-8 pl-0.5 xl:w-72 xl:pr-16">
            <Navigation />
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}
