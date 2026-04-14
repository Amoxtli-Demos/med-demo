'use client'

import { useState } from 'react'
import Link from 'next/link'

type Product = {
  id: string
  title: string
  description: string
  specialty: string
  price: number
  pages: number
  file_url: string
  preview_url: string
  created_at: string
}

export default function CatalogClient({ products }: { products: Product[] }) {
  const specialties = ['Todos', ...Array.from(new Set(products.map(p => p.specialty)))]
  const [active, setActive] = useState('Todos')

  const filtered = active === 'Todos' ? products : products.filter(p => p.specialty === active)

  return (
    <div className="fade-in">
      {/* Hero */}
      <section className="px-6 pt-16 pb-12 max-w-5xl mx-auto">
        <p className="text-[#888888] text-xs uppercase tracking-widest mb-4">
          Material Clínico Digital
        </p>
        <h1 className="text-3xl md:text-5xl font-light text-white leading-tight mb-4 max-w-2xl">
          Presentaciones médicas elaboradas por especialistas.
        </h1>
        <p className="text-[#888888] text-base max-w-xl leading-relaxed">
          Descarga material académico de alta calidad. Actualizado, verificado, listo para usar.
        </p>
      </section>

      {/* Specialty filter */}
      <section className="px-6 pb-8 max-w-5xl mx-auto">
        <div className="flex flex-wrap gap-2">
          {specialties.map(spec => (
            <button
              key={spec}
              onClick={() => setActive(spec)}
              className={`px-3 py-1 rounded-full text-sm border transition-all duration-200 ${
                active === spec
                  ? 'bg-white text-black border-white'
                  : 'bg-transparent text-[#888888] border-[#1A1A1A] hover:text-white hover:border-white/20'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </section>

      {/* Product grid */}
      <section className="px-6 pb-20 max-w-5xl mx-auto">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[#888888] text-sm">No hay productos en esta categoría.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((product) => (
              <Link
                key={product.id}
                href={`/producto/${product.id}`}
                className="group block bg-[#111111] border border-[#1A1A1A] rounded-lg p-5 hover:border-white/20 transition-all duration-200"
              >
                <span className="inline-block text-xs uppercase tracking-wider text-[#888888] border border-[#1A1A1A] px-2 py-0.5 rounded-full">
                  {product.specialty}
                </span>
                <h2 className="text-white font-medium mt-3 leading-snug">
                  {product.title}
                </h2>
                <p className="text-[#888888] text-sm mt-1">
                  {product.pages} páginas
                </p>
                <div className="mt-auto pt-4 flex items-end justify-between">
                  <span className="text-white text-2xl font-bold">
                    ${product.price}
                  </span>
                </div>
                <button className="w-full mt-3 border border-white/20 text-white text-sm py-2 rounded-lg hover:bg-white hover:text-black transition-all duration-200">
                  Ver material →
                </button>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
