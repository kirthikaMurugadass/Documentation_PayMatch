import clsx from 'clsx'

import { Icon } from '@/components/Icon'

const styles = {
  note: {
    container:
      'bg-[#BFDBDD] dark:bg-[#000000]/60 dark:ring-1 dark:ring-[#D3D3D3]/10',
    title: 'text-[#000000] dark:text-[#E2262F]',
    body: 'text-[#000000] [--tw-prose-background:#BFDBDD] prose-a:text-[#E2262F] prose-code:text-[#000000] dark:text-[#FFFFFF] dark:prose-code:text-[#FFFFFF]',
  },
  warning: {
    container:
      'bg-[#BFDBDD] dark:bg-[#000000]/60 dark:ring-1 dark:ring-[#D3D3D3]/10',
    title: 'text-[#000000] dark:text-[#E2262F]',
    body: 'text-[#000000] [--tw-prose-underline:#E2262F] [--tw-prose-background:#BFDBDD] prose-a:text-[#E2262F] prose-code:text-[#000000] dark:text-[#FFFFFF] dark:[--tw-prose-underline:#E2262F] dark:prose-code:text-[#FFFFFF]',
  },
}

const icons = {
  note: (props: { className?: string }) => <Icon icon="lightbulb" {...props} />,
  warning: (props: { className?: string }) => (
    <Icon icon="warning" color="amber" {...props} />
  ),
}

export function Callout({
  title,
  children,
  type = 'note',
}: {
  title: string
  children: React.ReactNode
  type?: keyof typeof styles
}) {
  let IconComponent = icons[type]

  return (
    <div className={clsx('my-8 flex rounded-3xl p-6', styles[type].container)}>
      <IconComponent className="h-8 w-8 flex-none" />
      <div className="ml-4 flex-auto">
        <p
          className={clsx('not-prose font-display text-xl', styles[type].title)}
        >
          {title}
        </p>
        <div className={clsx('prose mt-2.5', styles[type].body)}>
          {children}
        </div>
      </div>
    </div>
  )
}
