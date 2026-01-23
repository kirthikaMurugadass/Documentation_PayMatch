// Logo.tsx
import Image from "next/image"
import logoLight from "../public/LOGO.png"
import logoDark from "../public/LOGO-03.png"

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center ${className || ""} ml-[20px]`}>
      {/* Light mode logo */}
      <Image
        src={logoLight}
        alt="PAYMATCH Logo"
        className="object-contain dark:hidden w-auto h-auto"
        sizes="(max-width: 500px) 50vw, 200px"
      />
      {/* Dark mode logo */}
      <Image
        src={logoDark}
        alt="PAYMATCH Logo"
        className="object-contain hidden dark:block w-auto h-auto"
        sizes="(max-width: 500px) 50vw, 200px"
      />
    </div>
  )
}

export function Logomark({ className }: { className?: string }) {
  return (
    <Image
      src={logoLight} // or logoDark depending on preference
      alt="PAYMATCH Logo"
      className={`object-contain ${className || ""} w-auto h-auto`}
    />
  )
}