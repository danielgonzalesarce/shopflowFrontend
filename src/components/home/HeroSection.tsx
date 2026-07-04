import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'

const HERO_BG = '/images/hero-ecommerce.jpg'

const stats = [
  { value: '20+', label: 'Productos' },
  { value: '3', label: 'Categorías' },
  { value: '24/7', label: 'Disponible' },
  { value: '100%', label: 'Satisfacción' }
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <Image
        src={HERO_BG}
        alt=""
        fill
        priority
        fetchPriority="high"
        quality={75}
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 z-[1] bg-black/50" aria-hidden />
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-t from-black/80 via-neon-red/10 to-neon-cyan/10"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/40 bg-neon-cyan/10 px-4 py-1.5 text-sm font-semibold text-neon-cyan backdrop-blur-md">
            E-commerce de nueva generación
          </span>
          <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Compra smart.
            <br />
            <span className="neon-text-cyan">Vive mejor.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-200">
            Descubre más de 20 productos seleccionados en electrónica, moda y hogar. Precios en
            soles, experiencia premium y envío confiable.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/productos">
              <Button size="lg" className="min-w-[220px]">
                Explorar catálogo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button size="lg" variant="outline-light" className="min-w-[220px]">
                Crear cuenta gratis
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-neon-red/30 bg-black/30 px-4 py-5 text-center backdrop-blur-md"
            >
              <p className="text-2xl font-extrabold text-white sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-sm font-medium text-slate-200">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HeroCtaBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="relative min-h-[320px] overflow-hidden rounded-3xl px-8 py-14 text-center shadow-2xl sm:min-h-[360px] sm:px-16">
        <Image
          src={HERO_BG}
          alt=""
          fill
          loading="lazy"
          quality={60}
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-r from-neon-red/20 via-transparent to-neon-cyan/20"
          aria-hidden
        />
        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">¿Listo para empezar?</h2>
          <p className="mx-auto mt-4 max-w-lg text-slate-200">
            Regístrate gratis, explora el catálogo y realiza tu primera compra hoy mismo.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/productos">
              <Button size="lg" className="min-w-[180px]">
                Ir al catálogo
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button size="lg" variant="outline-light" className="min-w-[180px]">
                Crear cuenta
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
