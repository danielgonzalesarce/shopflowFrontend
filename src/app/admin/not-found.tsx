import Link from 'next/link'
import { LayoutDashboard, ShieldAlert } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function AdminNotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-surface-elevated/50 px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-neon-red/40 bg-neon-red/10">
        <ShieldAlert className="h-7 w-7 text-neon-red" aria-hidden />
      </div>
      <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-slate-400">404 Admin</p>
      <h1 className="mt-2 text-2xl font-bold text-white">Sección no encontrada</h1>
      <p className="mt-3 max-w-md text-slate-400">
        La página del panel de administración que buscas no existe.
      </p>
      <Link href="/admin" className="mt-8">
        <Button size="lg">
          <LayoutDashboard className="mr-2 h-5 w-5" />
          Ir al dashboard
        </Button>
      </Link>
    </div>
  )
}
