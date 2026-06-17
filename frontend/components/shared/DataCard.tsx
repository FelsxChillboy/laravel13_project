'use client'

import { Skeleton } from '@/components/ui/skeleton'
import { AlertCircle, Inbox } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface DataCardProps<T> {
  data: T | null | undefined
  isLoading: boolean
  error: Error | null
  onRetry?: () => void
  emptyMessage?: string
  children: (data: T) => React.ReactNode
}

export function DataCard<T>({
  data,
  isLoading,
  error,
  onRetry,
  emptyMessage = 'Belum ada data',
  children,
}: DataCardProps<T>) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-8 w-1/2" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border py-12 text-center">
        <AlertCircle className="size-8 text-destructive" />
        <p className="text-sm text-muted-foreground">{error.message}</p>
        {onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry}>
            Coba Lagi
          </Button>
        )}
      </div>
    )
  }

  if (!data || (Array.isArray(data) && data.length === 0)) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border py-12 text-center">
        <Inbox className="size-8 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">{emptyMessage}</p>
      </div>
    )
  }

  return <>{children(data)}</>
}
