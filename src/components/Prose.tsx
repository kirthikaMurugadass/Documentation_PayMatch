import clsx from 'clsx'

export function Prose<T extends React.ElementType = 'div'>({
  as,
  className,
  ...props
}: React.ComponentPropsWithoutRef<T> & {
  as?: T
}) {
  let Component = as ?? 'div'

  return (
    <Component
      className={clsx(
        className,
        'prose max-w-none text-[#000000] dark:text-[#E5E5E5] dark:prose-invert',
        // headings
        'prose-headings:scroll-mt-28 prose-headings:font-display prose-headings:font-normal prose-headings:text-[#000000] dark:prose-headings:text-[#E5E5E5] dark:prose-headings:font-medium lg:prose-headings:scroll-mt-34',
        // lead
        'prose-lead:text-[#3D3D3D] dark:prose-lead:text-[#A3A3A3]',
        // links
        'prose-a:font-semibold prose-a:text-[#E2262F] dark:prose-a:text-[#E2262F] dark:prose-a:font-medium',
        // link underline
        'dark:[--tw-prose-background:#161616] prose-a:no-underline prose-a:shadow-[inset_0_-2px_0_0_var(--tw-prose-background,#fff),inset_0_calc(-1*(var(--tw-prose-underline-size,4px)+2px))_0_0_var(--tw-prose-underline,#E2262F)] prose-a:hover:[--tw-prose-underline-size:6px] dark:prose-a:shadow-[inset_0_calc(-1*var(--tw-prose-underline-size,2px))_0_0_var(--tw-prose-underline,#E2262F)] dark:prose-a:hover:[--tw-prose-underline-size:6px]',
        // pre
        'prose-pre:rounded-xl prose-pre:bg-[#000000] prose-pre:shadow-lg dark:prose-pre:bg-[#1F1F1F] dark:prose-pre:shadow-none dark:prose-pre:ring-1 dark:prose-pre:ring-[#404040]/50',
        // hr
        'prose-hr:border-[#D3D3D3] dark:prose-hr:border-[#404040]',
      )}
      {...props}
    />
  )
}
