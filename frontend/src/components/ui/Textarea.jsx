import { cn } from '@/lib/utils'

const Textarea = ({ 
  label, 
  error, 
  className, 
  ...props 
}) => {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-espresso-800 dark:text-cream-200">
          {label}
        </label>
      )}
      <textarea
        className={cn(
          'w-full px-4 py-2.5 rounded-lg border border-espresso-200 bg-cream-50 text-espresso-900 placeholder-espresso-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent resize-none dark:bg-espresso-900 dark:border-espresso-700 dark:text-cream-50 dark:placeholder-espresso-500',
          error && 'border-red-500 focus:ring-red-500',
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  )
}

export default Textarea
