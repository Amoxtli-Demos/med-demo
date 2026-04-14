import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'MedDemo — Material Clínico Digital',
  description: 'Presentaciones médicas elaboradas por especialistas. Descarga material académico de alta calidad.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col bg-black text-white">
        <header className="border-b border-[#1A1A1A] px-6 py-4 flex items-center justify-between sticky top-0 z-50 bg-black/95 backdrop-blur-sm">
          <Link href="/" className="text-white font-medium tracking-tight text-lg hover:opacity-80 transition-opacity duration-200">
            MedDemo
          </Link>
          <nav>
            <Link
              href="/"
              className="text-[#888888] hover:text-white transition-colors duration-200 text-sm"
            >
              Catálogo
            </Link>
          </nav>
        </header>

        <main className="flex-1">
          {children}
        </main>

        <footer className="border-t border-[#1A1A1A] py-8 px-6">
          <p className="text-center text-[#888888] text-sm">
            MedDemo — Material clínico elaborado por especialistas.
          </p>
        </footer>
      </body>
    </html>
  )
}
