import { Star, StarHalf } from 'lucide-react'
import { cn } from '@/lib/utils'

const Rating = ({ value, count, className }) => {
  const fullStars = Math.floor(value)
  const hasHalfStar = value % 1 >= 0.5
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex">
        {[...Array(fullStars)].map((_, i) => (
          <Star
            key={`full-${i}`}
            className="h-4 w-4 fill-gold-500 text-gold-500"
          />
        ))}
        {hasHalfStar && (
          <StarHalf className="h-4 w-4 fill-gold-500 text-gold-500" />
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <Star
            key={`empty-${i}`}
            className="h-4 w-4 fill-none text-espresso-300 dark:text-espresso-600"
          />
        ))}
      </div>
      {count !== undefined && (
        <span className="text-sm text-espresso-600 dark:text-espresso-400">
          ({count})
        </span>
      )}
    </div>
  )
}

export default Rating
