import Link from 'next/link'
import { PackageX } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function ProductNotFoundPage() {
  return (
    <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 40%, rgba(229,57,53,0.15) 0%, transparent 50%)'
        }}
      />

      <div className="relative z-10 rounded-3xl border border-[var(--border)] bg-surface-elevated/90 p-10 shadow-2xl backdrop-blur-sm sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-neon-cyan/40 bg-neon-cyan/10">
          <PackageX className="h-8 w-8 text-neon-cyan" aria-hidden />
        </div>

        <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-neon-red">No encontrado</p>
        <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Producto no disponible</h1>
        <p className="mx-auto mt-4 max-w-md text-slate-300">
          Este producto no existe, fue desactivado o el enlace ya no es válido. Explora el catálogo para
          encontrar otras opciones.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/productos">
            <Button size="lg" className="min-w-[200px]">
              Ir al catálogo
            </Button>
          </Link>
          <Link href="/">
            <Button size="lg" variant="outline-light" className="min-w-[200px]">
              Volver al inicio
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
