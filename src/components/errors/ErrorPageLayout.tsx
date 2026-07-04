import Link from 'next/link'
import { AlertTriangle, ArrowLeft, Home, Search } from 'lucide-react'
import Button from '@/components/ui/Button'

export interface ErrorPageLayoutProps {
  code: string
  title: string
  description: string
  hint?: string
  primaryHref?: string
  primaryLabel?: string
  secondaryHref?: string
  secondaryLabel?: string
  showReset?: boolean
  onReset?: () => void
}

export default function ErrorPageLayout({
  code,
  title,
  description,
  hint,
  primaryHref = '/',
  primaryLabel = 'Volver al inicio',
  secondaryHref = '/productos',
  secondaryLabel = 'Explorar catálogo',
  showReset = false,
  onReset
}: ErrorPageLayoutProps) {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-16 sm:px-6">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 30%, rgba(229,57,53,0.18) 0%, transparent 45%), radial-gradient(circle at 85% 70%, rgba(0,212,255,0.14) 0%, transparent 45%)'
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        aria-hidden
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        <p className="text-7xl font-extrabold tracking-tight text-white sm:text-8xl">
          <span className="neon-text-cyan">{code}</span>
        </p>

        <div className="mx-auto mt-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-neon-red/40 bg-neon-red/10">
          <AlertTriangle className="h-7 w-7 text-neon-red" aria-hidden />
        </div>

        <h1 className="mt-6 text-2xl font-bold text-white sm:text-3xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-slate-300">{description}</p>

        {hint && (
          <p className="mx-auto mt-3 max-w-md rounded-xl border border-[var(--border)] bg-surface-elevated/80 px-4 py-3 text-sm text-slate-400">
            {hint}
          </p>
        )}

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Link href={primaryHref}>
            <Button size="lg" className="min-w-[200px]">
              <Home className="mr-2 h-5 w-5" />
              {primaryLabel}
            </Button>
          </Link>

          {secondaryHref && (
            <Link href={secondaryHref}>
              <Button size="lg" variant="outline-light" className="min-w-[200px]">
                <Search className="mr-2 h-5 w-5" />
                {secondaryLabel}
              </Button>
            </Link>
          )}

          {showReset && onReset && (
            <Button size="lg" variant="secondary" className="min-w-[200px]" onClick={onReset}>
              <ArrowLeft className="mr-2 h-5 w-5" />
              Intentar de nuevo
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
