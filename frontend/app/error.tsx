'use client'

export default function Error({
  reset,
}: {
  error?: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-display text-h1 text-destructive">Terjadi Kesalahan</h1>
      <p className="text-muted-foreground">Maaf, terjadi kesalahan yang tidak terduga.</p>
      <button
        onClick={reset}
        className="inline-flex h-10 items-center justify-center rounded-lg bg-accent px-6 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
      >
        Coba Lagi
      </button>
    </div>
  )
}
