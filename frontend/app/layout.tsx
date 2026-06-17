import type { Metadata } from 'next'
import { Inter, Instrument_Serif } from 'next/font/google'
import './globals.css'
import { Providers } from '@/app/providers'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-display',
})

export async function generateMetadata(): Promise<Metadata> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'
  const baseUrl = apiUrl.replace('/api', '')

  try {
    const res = await fetch(`${apiUrl}/profile`, { next: { revalidate: 300 } })
    const json = await res.json()
    const profile = json?.data

    if (!profile) throw new Error('No profile data')

    return {
      title: profile.nama_organisasi,
      description: `Profil resmi ${profile.nama_organisasi} — ${profile.visi || 'Wadah kaderisasi mahasiswa Islam.'}`,
      icons: {
        icon: profile.favicon ? `${baseUrl}/storage/${profile.favicon}` : '/favicon.svg',
      },
    }
  } catch {
    return {
      title: 'PMII — Pergerakan Mahasiswa Islam Indonesia',
      description:
        'Wadah kaderisasi mahasiswa Islam yang melahirkan pemimpin intelektual dan berakhlak mulia.',
      icons: { icon: '/favicon.svg' },
    }
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var t = localStorage.getItem('theme');
                  var m = window.matchMedia('(prefers-color-scheme: dark)');
                  if (t === 'dark' || (!t && m.matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} ${instrumentSerif.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
