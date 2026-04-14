import { supabase } from '@/lib/supabase'
import CatalogClient from './catalog-client'

export const revalidate = 60

export default async function CatalogPage() {
  const { data: products, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching products:', error)
  }

  return <CatalogClient products={products || []} />
}
