import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { Suspense } from 'react'
import { ArrowRight, Home as HomeIcon, Laptop, ShieldCheck, Shirt, Truck, Zap } from 'lucide-react'
import Button from '@/components/ui/Button'
import DeferredHomeSections from '@/components/home/DeferredHomeSections'
import HeroSection, { HeroCtaBanner } from '@/components/home/HeroSection'
import { ProductSpotlightSkeleton } from '@/components/home/HomeSkeletons'
import ProductSpotlightRows from '@/components/home/ProductSpotlightRows'
import { fetchCategories } from '@/lib/products'
import type { Category } from '@/types'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'ShopFlow — Tu tienda online de confianza',
  description:
    'Compra electrónica, ropa y productos para el hogar con envío rápido. Descubre las mejores ofertas en ShopFlow Perú.',
  openGraph: {
    title: 'ShopFlow — Tu tienda online de confianza',
    description:
      'Compra electrónica, ropa y productos para el hogar con envío rápido en Perú.',
    type: 'website',
    locale: 'es_PE',
    siteName: 'ShopFlow'
  }
}

const categoryIcons: Record<string, ReactNode> = {
  electronica: <Laptop className="h-8 w-8" />,
  ropa: <Shirt className="h-8 w-8" />,
  hogar: <HomeIcon className="h-8 w-8" />
}

const features = [
  {
    icon: Truck,
    title: 'Envío a todo el Perú',
    description: 'Entrega confiable en Lima y provincias con seguimiento en tiempo real.'
  },
  {
    icon: ShieldCheck,
    title: 'Compra 100% segura',
    description: 'Pagos protegidos y datos encriptados en cada transacción.'
  },
  {
    icon: Zap,
    title: 'Checkout express',
    description: 'Finaliza tu compra en minutos con un flujo optimizado.'
  }
]

function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/productos?category=${category.slug}`}
      className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-surface-elevated p-8 shadow-sm card-hover"
    >
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-neon-red/10 transition-transform group-hover:scale-150" />
      <div className="relative flex flex-col items-center text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-neon-red text-white shadow-lg shadow-neon-red/30 transition-transform group-hover:scale-110 neon-glow-red">
          {categoryIcons[category.slug] || <Laptop className="h-8 w-8" />}
        </div>
        <h3 className="mt-5 text-lg font-bold text-white">{category.name}</h3>
        <p className="mt-2 text-sm text-slate-400">Explorar colección</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-neon-cyan opacity-0 transition-opacity group-hover:opacity-100">
          Ver productos <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  )
}

export default async function Home() {
  const categories = await fetchCategories()

  return (
    <div>
      <HeroSection />

      <section className="border-b border-[var(--border)] bg-surface py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-neon-red/15 text-neon-red">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-white">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Suspense fallback={<ProductSpotlightSkeleton />}>
        <ProductSpotlightRows />
      </Suspense>

      <section className="section-gradient px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-neon-red">
              Categorías
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white">
              Compra por categoría
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-400">
              Navega por nuestras colecciones curadas para encontrar exactamente lo que buscas
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <DeferredHomeSections />

      <HeroCtaBanner />
    </div>
  )
}
