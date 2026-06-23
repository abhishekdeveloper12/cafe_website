import { cn } from '@/lib/utils'

const Badge = ({ children, variant = 'default', className }) => {
  const variants = {
    default: 'bg-espresso-100 text-espresso-800 dark:bg-espresso-800 dark:text-cream-200',
    primary: 'bg-gold-100 text-gold-800 dark:bg-gold-900 dark:text-gold-200',
    success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    warning: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    danger: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}

export default Badge
