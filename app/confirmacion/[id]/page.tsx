import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function ConfirmacionPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const { data: purchase, error } = await supabase
    .from('purchases')
    .select('*, products(*)')
    .eq('id', id)
    .single()

  if (error || !purchase) {
    notFound()
  }

  const product = purchase.products as {
    title: string
    specialty: string
  }

  return (
    <div className="fade-in flex flex-col items-center justify-center min-h-[70vh] px-6 py-20">
      <div className="max-w-lg w-full mx-auto text-center">
        {/* Checkmark */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 16 13 23 26 9" />
            </svg>
          </div>
        </div>

        <h1 className="text-2xl font-light text-white mb-3">¡Compra exitosa!</h1>
        <p className="text-[#888888] mb-2">Hemos enviado un enlace de descarga a:</p>
        <p className="text-white font-medium mb-8">{purchase.buyer_email}</p>

        {/* Product card */}
        <div className="bg-[#111111] border border-[#1A1A1A] rounded-lg p-4 mb-8 text-left">
          <p className="text-white font-medium">{product.title}</p>
          <span className="inline-block mt-2 text-xs uppercase tracking-wider text-[#888888] border border-[#1A1A1A] px-2 py-0.5 rounded-full">
            {product.specialty}
          </span>
        </div>

        {/* Email notice */}
        <div className="bg-[#111111] border border-[#1A1A1A] rounded-lg px-5 py-4 mb-6 flex items-start gap-3 text-left">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <p className="text-[#888888] text-sm">
            Te enviamos el enlace de descarga a <span className="text-white">{purchase.buyer_email}</span>. Revisa tu bandeja de entrada.
          </p>
        </div>

        <Link
          href="/"
          className="block w-full border border-white/20 text-white py-3 rounded-lg text-center hover:border-white/40 hover:bg-white/5 transition-colors duration-200"
        >
          Ver más materiales
        </Link>
      </div>
    </div>
  )
}
