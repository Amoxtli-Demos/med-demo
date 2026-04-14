import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="fade-in flex flex-col items-center justify-center min-h-[70vh] px-6 py-20 text-center">
      <p className="text-[#888888] text-xs uppercase tracking-widest mb-4">404</p>
      <h1 className="text-2xl font-light text-white mb-3">Página no encontrada</h1>
      <p className="text-[#888888] text-sm mb-8">
        El producto o página que buscas no existe.
      </p>
      <Link
        href="/"
        className="text-[#888888] hover:text-white transition-colors duration-200 text-sm"
      >
        ← Volver al catálogo
      </Link>
    </div>
  )
}
