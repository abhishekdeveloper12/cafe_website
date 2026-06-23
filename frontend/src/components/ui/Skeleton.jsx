import { cn } from '@/lib/utils'

const Skeleton = ({ className, ...props }) => {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-espresso-200 dark:bg-espresso-800', className)}
      {...props}
    />
  )
}

export default Skeleton
