import { cn } from '@/lib/utils'

const Card = ({ children, className, ...props }) => {
  return (
    <div
      className={cn(
        'rounded-2xl bg-white shadow-premium dark:bg-espresso-900 dark:shadow-premium',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

const CardHeader = ({ children, className }) => {
  return (
    <div className={cn('p-6 pb-4', className)}>
      {children}
    </div>
  )
}

const CardContent = ({ children, className }) => {
  return (
    <div className={cn('p-6 pt-0', className)}>
      {children}
    </div>
  )
}

const CardFooter = ({ children, className }) => {
  return (
    <div className={cn('p-6 pt-4', className)}>
      {children}
    </div>
  )
}

export { Card, CardHeader, CardContent, CardFooter }
export default Card
