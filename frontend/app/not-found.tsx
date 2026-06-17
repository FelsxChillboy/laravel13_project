import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-display text-hero text-primary">404</h1>
      <p className="text-lg text-muted-foreground">Halaman tidak ditemukan</p>
      <Link
        href="/"
        className="inline-flex h-10 items-center justify-center rounded-lg bg-accent px-6 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
      >
        Kembali ke Beranda
      </Link>
    </div>
  )
}
