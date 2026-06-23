import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  loading = false, 
  className, 
  ...props 
}) => {
  const variants = {
    primary: 'gradient-gold text-espresso-950 hover:opacity-90 shadow-premium',
    secondary: 'bg-espresso-800 text-cream-50 hover:bg-espresso-700',
    outline: 'border-2 border-espresso-600 text-espresso-800 hover:bg-espresso-50 dark:border-gold-400 dark:text-gold-400 dark:hover:bg-espresso-900',
    ghost: 'text-espresso-800 hover:bg-espresso-50 dark:text-cream-50 dark:hover:bg-espresso-800',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg',
    xl: 'px-10 py-4 text-xl',
  }

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={loading}
      {...props}
    >
      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </button>
  )
}

export default Button
