'use client'

import { useEffect } from 'react'
import ErrorPageLayout from '@/components/errors/ErrorPageLayout'

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error('[ShopFlow]', error)
  }, [error])

  return (
    <ErrorPageLayout
      code="500"
      title="Algo salió mal"
      description="Ocurrió un error inesperado al cargar esta página. Puedes intentar de nuevo o volver al inicio."
      hint={error.digest ? `Referencia: ${error.digest}` : undefined}
      primaryHref="/"
      primaryLabel="Volver al inicio"
      secondaryHref="/productos"
      secondaryLabel="Ver catálogo"
      showReset
      onReset={reset}
    />
  )
}
