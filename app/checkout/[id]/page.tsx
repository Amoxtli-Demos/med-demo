import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import CheckoutForm from './checkout-form'

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const { data: product, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !product) {
    notFound()
  }

  return (
    <div className="fade-in max-w-5xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* LEFT — Form */}
        <div className="lg:col-span-3">
          <h1 className="text-2xl font-light text-white mb-8">Completa tu compra</h1>
          <CheckoutForm product={product} />
        </div>

        {/* RIGHT — Order summary */}
        <div className="lg:col-span-2">
          <div className="bg-[#111111] border border-[#1A1A1A] rounded-xl p-6 sticky top-24">
            <p className="text-[#888888] text-xs uppercase tracking-widest mb-4">
              Resumen de compra
            </p>
            <p className="text-white font-medium leading-snug mb-3">
              {product.title}
            </p>
            <span className="inline-block text-xs uppercase tracking-wider text-[#888888] border border-[#1A1A1A] px-2 py-0.5 rounded-full">
              {product.specialty}
            </span>

            <div className="border-t border-[#1A1A1A] my-5" />

            <div className="flex items-center justify-between">
              <span className="text-[#888888] text-sm">Total</span>
              <span className="text-white font-bold text-xl">${product.price} MXN</span>
            </div>

            <div className="mt-4">
              <span className="inline-block border border-[#1A1A1A] text-[#888888] text-xs px-3 py-1 rounded-full">
                Entrega digital inmediata
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
