import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { notFound } from 'next/navigation'

type Product = {
  id: string
  title: string
  description: string
  specialty: string
  price: number
  pages: number
}

function getBullets(title: string, specialty: string): string[] {
  const bulletMap: Record<string, string[]> = {
    'Cardiología': [
      'Fundamentos de electrofisiología y fisiología cardíaca aplicada',
      'Algoritmo paso a paso para lectura sistemática',
      'Identificación de patrones y alteraciones frecuentes',
      'Casos clínicos reales con resolución detallada',
      'Criterios de derivación urgente y toma de decisiones',
    ],
    'Endocrinología': [
      'Criterios diagnósticos actualizados para DM2',
      'Farmacología comparada: metformina, GLP-1, SGLT2 y más',
      'Metas glucémicas individualizadas por perfil de paciente',
      'Monitoreo y seguimiento a largo plazo',
      'Manejo de complicaciones agudas y crónicas',
    ],
    'Radiología': [
      'Método sistemático ABCDE para lectura de radiografías',
      'Anatomía radiológica normal del tórax',
      'Patologías frecuentes: neumonía, derrame, neumotórax',
      'Casos de práctica con imágenes reales comentadas',
      'Criterios para solicitud e interpretación urgente',
    ],
    'Medicina de Urgencias': [
      'Criterios diagnósticos Sepsis-3 actualizados',
      'Bundle de reanimación: fluidos, antibióticos y vasopresores',
      'Antibioticoterapia empírica por foco y riesgo',
      'Monitoreo hemodinámico no invasivo e invasivo',
      'Escalas de gravedad y pronóstico (SOFA, qSOFA)',
    ],
    'Infectología': [
      'Mecanismos de acción de los principales grupos de antibióticos',
      'Espectro antimicrobiano y cobertura clínica',
      'Dosificación ajustada a función renal y hepática',
      'Principales mecanismos de resistencia bacteriana',
      'Selección racional del antibiótico según el foco infeccioso',
    ],
    'Hematología': [
      'Abordaje diagnóstico sistematizado de la anemia',
      'Interpretación del hemograma y parámetros eritrocitarios',
      'Diagnóstico diferencial: ferropénica, megaloblástica, hemolítica',
      'Algoritmos clínicos con valores de laboratorio incluidos',
      'Orientación terapéutica y criterios de transfusión',
    ],
    'Neurología': [
      'Fisiopatología del dolor crónico y sensibilización central',
      'Clasificación IASP y tipos de dolor por mecanismo',
      'Farmacología multimodal: analgésicos, adyuvantes y opioides',
      'Escalas de evaluación y seguimiento del dolor',
      'Evidencia actualizada en medicina del dolor basada en evidencia',
    ],
  }

  return (
    bulletMap[specialty] || [
      'Contenido elaborado por especialistas con experiencia clínica',
      'Basado en guías y evidencia científica actualizada',
      'Material visual de alta calidad con esquemas y tablas',
      'Casos clínicos ilustrativos con discusión detallada',
      'Listo para usar en práctica clínica y estudio académico',
    ]
  )
}

export default async function ProductPage({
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

  const bullets = getBullets(product.title, product.specialty)

  return (
    <div className="fade-in max-w-5xl mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <Link
        href="/"
        className="text-[#888888] hover:text-white transition-colors duration-200 text-sm inline-flex items-center gap-1 mb-8"
      >
        ← Catálogo
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* LEFT — 60% */}
        <div className="lg:col-span-3">
          <span className="inline-block text-xs uppercase tracking-wider text-[#888888] border border-[#1A1A1A] px-2 py-0.5 rounded-full mb-4">
            {product.specialty}
          </span>
          <h1 className="text-3xl font-light text-white leading-snug mb-4">
            {product.title}
          </h1>
          <p className="text-[#888888] leading-relaxed mb-10">
            {product.description}
          </p>

          <div>
            <h2 className="text-white text-sm font-medium uppercase tracking-widest mb-4">
              ¿Qué incluye esta presentación?
            </h2>
            <ul className="space-y-3">
              {bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" />
                  <span className="text-[#888888] leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT — 40% */}
        <div className="lg:col-span-2">
          <div className="bg-[#111111] border border-[#1A1A1A] rounded-xl p-6 sticky top-24">
            <p className="text-4xl font-bold text-white mb-6">
              ${product.price} <span className="text-lg font-normal text-[#888888]">MXN</span>
            </p>

            {/* Stats row */}
            <div className="flex items-center justify-between mb-6">
              <div className="text-center">
                <p className="text-white text-sm font-medium">{product.pages}</p>
                <p className="text-[#888888] text-xs mt-0.5">páginas</p>
              </div>
              <div className="w-px h-8 bg-[#1A1A1A]" />
              <div className="text-center">
                <p className="text-white text-sm font-medium">PDF + PPTX</p>
                <p className="text-[#888888] text-xs mt-0.5">formatos</p>
              </div>
              <div className="w-px h-8 bg-[#1A1A1A]" />
              <div className="text-center">
                <p className="text-white text-sm font-medium">Inmediato</p>
                <p className="text-[#888888] text-xs mt-0.5">acceso</p>
              </div>
            </div>

            <Link
              href={`/checkout/${product.id}`}
              className="block w-full text-center bg-white text-black font-medium py-3 rounded-lg hover:bg-white/90 transition-colors duration-200"
            >
              Comprar ahora
            </Link>

            <p className="text-[#888888] text-xs text-center mt-3">
              Entrega inmediata por correo electrónico
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
