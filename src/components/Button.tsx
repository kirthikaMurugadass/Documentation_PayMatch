import Link from 'next/link'
import clsx from 'clsx'

const variantStyles = {
  primary:
    'rounded-lg bg-[#E2262F] py-2 px-4 text-sm font-semibold text-[#FFFFFF] hover:bg-[#E2262F]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2262F]/50 active:bg-[#E2262F]/80',
  secondary:
    'rounded-lg bg-[#000000] py-2 px-4 text-sm font-medium text-[#FFFFFF] hover:bg-[#3D3D3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]/50 active:text-[#3D3D3D]',
}

type ButtonProps = {
  variant?: keyof typeof variantStyles
} & (
  | React.ComponentPropsWithoutRef<typeof Link>
  | (React.ComponentPropsWithoutRef<'button'> & { href?: undefined })
)

export function Button({
  variant = 'primary',
  className,
  ...props
}: ButtonProps) {
  className = clsx(variantStyles[variant], className)

  return typeof props.href === 'undefined' ? (
    <button className={className} {...props} />
  ) : (
    <Link className={className} {...props} />
  )
}
