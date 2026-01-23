'use client'

import Image from 'next/image'

import black from '@/images/black.png'
import { Button } from '@/components/Button'
import heroImage from '@/images/image2.png'
import heroBg from '@/images/hero-bg.png'
import redGlowImage from '@/images/red-glow.svg'
import redBlack from '@/images/red-black.png'
import { useLanguage } from '@/contexts/LanguageContext'
import { translateHero } from '@/lib/navigation-translations'

export function Hero() {
  const { language } = useLanguage()
  return (
    //<div className="relative overflow-hidden bg-black dark:-mt-19 dark:-mb-32 dark:pt-19 dark:pb-32">
    <div className="relative overflow-hidden bg-black">

      {/* RIGHT BACKGROUND IMAGE */}
      <Image
        src={redBlack}
        alt=""
        aria-hidden
        fill
        className="object-cover object-right opacity-50"
        priority
      />

      {/* LEFT FADE FOR READABILITY */}
      <div className="pointer-events-none absolute inset-y-0 left-0 right-1/2 bg-gradient-to-r from-black via-black/80 to-transparent" />

      <div className="relative py-16 sm:px-2 lg:px-0 lg:py-20">
        <div className="mx-auto grid max-w-2xl grid-cols-1 items-center gap-x-8 gap-y-16 px-4 lg:max-w-8xl lg:grid-cols-2 lg:px-8 xl:gap-x-16 xl:px-12">

          {/* LEFT CONTENT */}
          <div className="relative z-10 md:text-center lg:text-left">

            {/* LEFT RED GLOW */}
            {/* <Image
              src={redGlowImage}
              alt=""
              aria-hidden
              className="
                absolute right-full bottom-full -mr-72 -mb-56
                w-[520px] h-[520px]
                blur-[120px]
                opacity-50
                mix-blend-screen
              "
              unoptimized
              priority
            /> */}

            <p className="inline bg-linear-to-r from-red-400 via-rose-600 to-red-400 bg-clip-text font-display text-5xl tracking-tight text-transparent">
            {translateHero('Payments handled before they happen.', language)}
            </p>

            <p className="mt-3 text-2xl tracking-tight text-neutral-300">
            {translateHero('PayMatch pre-orchestrates transaction flows, validations, and settlements so payment logic executes instantly and consistently at runtime.', language)}
            </p>

            {/* <div className="mt-8 flex gap-4 md:justify-center lg:justify-start">
              <Button href="/">Get started</Button>
              <Button href="/" variant="secondary">
                View on GitHub
              </Button>
            </div> */}
          </div>

          {/* RIGHT CARD */}
          <div className="relative lg:static xl:pl-10">

            {/* TOP GLOW */}
            {/* <Image
              src={redGlowImage}
              alt=""
              aria-hidden
              className="
                absolute -top-64 -right-64
                w-[520px] h-[520px]
                blur-[130px]
                opacity-40
                mix-blend-screen
              "
              unoptimized
              priority
            /> */}

            {/* BOTTOM GLOW */}
            {/* <Image
              src={redGlowImage}
              alt=""
              aria-hidden
              className="
                absolute -right-44 -bottom-40
                w-[620px] h-[620px]
                blur-[150px]
                opacity-35
                mix-blend-screen
              "
              unoptimized
              priority
            /> */}

            {/* CARD */}
            <div className="relative z-10 min-h-[360px] overflow-hidden rounded-2xl bg-black/40 ring-1 ring-white/5 backdrop-blur-lg">
              <Image
                src={heroImage}
                alt=""
                fill
                className="object-cover opacity-95"
                priority
              />
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl"
                style={{
                  background:
                    'radial-gradient(circle at 15% 15%, rgba(255,255,255,0.16), transparent 45%), radial-gradient(circle at 85% 35%, rgba(226,38,47,0.25), transparent 55%), linear-gradient(135deg, rgba(0,0,0,0.15), rgba(0,0,0,0.6))',
                  maskImage:
                    'radial-gradient(140% 140% at 50% 50%, rgba(0,0,0,0.95), transparent 90%)',
                  WebkitMaskImage:
                    'radial-gradient(140% 140% at 50% 50%, rgba(0,0,0,0.95), transparent 90%)',
                  mixBlendMode: 'screen',
                }}
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}