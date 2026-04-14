import { supabase } from '@/lib/supabase'
import { supabaseAdmin } from '@/lib/supabase-server'
import Link from 'next/link'

export default async function DescargaPage({
  params,
}: {
  params: Promise<{ token: string }>
}) {
  const { token } = await params

  const { data, error } = await supabase.rpc('get_purchase_by_token', { p_token: token })

  const purchase = data?.[0] ?? null

  if (error || !purchase) {
    return (
      <div className="fade-in flex flex-col items-center justify-center min-h-[70vh] px-6 py-20 text-center">
        <div className="max-w-md w-full">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#888888" strokeWidth="2" strokeLinecap="round">
                <line x1="7" y1="7" x2="21" y2="21" />
                <line x1="21" y1="7" x2="7" y2="21" />
              </svg>
            </div>
          </div>
          <h1 className="text-xl font-light text-white mb-3">Enlace no válido o expirado</h1>
          <p className="text-[#888888] text-sm mb-8">
            Este enlace de descarga no existe o ya ha expirado.
          </p>
          <Link
            href="/"
            className="text-[#888888] hover:text-white transition-colors duration-200 text-sm"
          >
            ← Volver al catálogo
          </Link>
        </div>
      </div>
    )
  }

  // Get file_url from product using admin client
  const { data: product } = await supabaseAdmin
    .from('products')
    .select('file_url')
    .eq('id', purchase.product_id)
    .single()

  // Generate signed URL valid for 15 minutes (single-use window)
  let downloadUrl: string | null = null
  if (product?.file_url && product.file_url !== '#') {
    const { data: signed } = await supabaseAdmin.storage
      .from('medical-files')
      .createSignedUrl(product.file_url, 60 * 15)
    downloadUrl = signed?.signedUrl ?? null
  }

  const purchaseDate = new Date(purchase.created_at).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const filename = purchase.product_title.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s]/g, '').trim()

  return (
    <div className="fade-in max-w-xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <h1 className="text-2xl font-light text-white mb-2">Tu material está listo</h1>
        <p className="text-[#888888] text-sm">{purchase.product_title}</p>
      </div>

      {/* Document preview card */}
      <div className="bg-[#111111] border border-[#1A1A1A] rounded-xl p-8 flex flex-col items-center mb-6">
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="mb-4">
          <rect x="8" y="4" width="32" height="40" rx="3" stroke="white" strokeWidth="1.5" />
          <path d="M32 4v12h12" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="16" y1="24" x2="36" y2="24" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
          <line x1="16" y1="30" x2="36" y2="30" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
          <line x1="16" y1="36" x2="28" y2="36" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
        </svg>

        <p className="text-white font-medium text-center mb-3">{filename}</p>

        <div className="flex gap-2">
          <span className="border border-[#1A1A1A] text-[#888888] text-xs px-3 py-1 rounded-full">PDF</span>
          <span className="border border-[#1A1A1A] text-[#888888] text-xs px-3 py-1 rounded-full">PPTX</span>
        </div>
      </div>

      {/* Download button */}
      {downloadUrl ? (
        <a
          href={downloadUrl}
          download={filename}
          className="block w-full bg-white text-black font-medium px-6 py-3 rounded-lg hover:bg-white/90 transition-colors duration-200 text-center"
        >
          Descargar material
        </a>
      ) : (
        <div className="w-full border border-[#1A1A1A] text-[#555555] px-6 py-3 rounded-lg text-center cursor-not-allowed text-sm">
          Archivo no disponible aún
        </div>
      )}

      <div className="text-center mt-6 space-y-1">
        <p className="text-[#888888] text-xs">Este enlace es personal e intransferible.</p>
        <p className="text-[#888888] text-xs">Comprado el {purchaseDate}</p>
      </div>
    </div>
  )
}
