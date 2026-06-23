import { useEffect } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  size = 'md',
  className 
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className={cn(
          'relative w-full rounded-2xl bg-white shadow-2xl dark:bg-espresso-900 animate-scale-in',
          sizes[size],
          className
        )}
      >
        <div className="flex items-center justify-between border-b border-espresso-100 p-6 dark:border-espresso-800">
          <h2 className="text-2xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-espresso-500 transition-colors hover:bg-espresso-100 dark:text-espresso-400 dark:hover:bg-espresso-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  )
}

export default Modal
