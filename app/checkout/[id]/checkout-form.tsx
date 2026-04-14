'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

type Product = {
  id: string
  title: string
  specialty: string
  price: number
}

export default function CheckoutForm({ product }: { product: Product }) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [confirmEmail, setConfirmEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (!name.trim() || !email.trim() || !confirmEmail.trim()) {
      setError('Por favor completa todos los campos.')
      return
    }
    if (email !== confirmEmail) {
      setError('Los correos electrónicos no coinciden.')
      return
    }

    setLoading(true)

    try {
      const downloadToken = crypto.randomUUID()

      const tokenExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()

      const { data: purchase, error: dbError } = await supabase
        .from('purchases')
        .insert({
          product_id: product.id,
          buyer_email: email,
          buyer_name: name,
          amount: product.price,
          status: 'completed',
          download_token: downloadToken,
          token_expires_at: tokenExpiresAt,
        })
        .select()
        .single()

      if (dbError || !purchase) {
        throw new Error(dbError?.message || 'Error al procesar la compra')
      }

      // Send confirmation email
      await fetch('/api/send-confirmation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buyer_name: name,
          buyer_email: email,
          product_title: product.title,
          product_id: product.id,
          download_token: downloadToken,
          purchase_id: purchase.id,
          amount: product.price,
        }),
      })

      router.push(`/confirmacion/${purchase.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado.')
      setLoading(false)
    }
  }

  const inputClass =
    'bg-[#111111] border border-[#1A1A1A] text-white rounded-lg px-4 py-3 w-full focus:border-white/40 focus:outline-none transition-colors duration-200 placeholder:text-[#444444]'

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-[#888888] text-sm mb-2">Nombre completo</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Dr. Juan Pérez"
          className={inputClass}
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-[#888888] text-sm mb-2">Correo electrónico</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="correo@ejemplo.com"
          className={inputClass}
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-[#888888] text-sm mb-2">Confirmar correo electrónico</label>
        <input
          type="email"
          value={confirmEmail}
          onChange={e => setConfirmEmail(e.target.value)}
          placeholder="correo@ejemplo.com"
          className={inputClass}
          disabled={loading}
        />
      </div>

      {error && (
        <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-white text-black font-medium py-3 rounded-lg hover:bg-white/90 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <svg className="spinner w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="60" strokeDashoffset="20" />
            </svg>
            Procesando…
          </>
        ) : (
          `Completar compra — $${product.price} MXN`
        )}
      </button>

      <p className="text-[#888888] text-xs text-center">
        Al completar tu compra recibirás el material en tu correo de inmediato.
      </p>
    </form>
  )
}
