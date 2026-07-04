import type { Metadata } from 'next'
import ErrorPageLayout from '@/components/errors/ErrorPageLayout'

export const metadata: Metadata = {
  title: '404 — Página no encontrada',
  description: 'La página que buscas no existe en ShopFlow.'
}

export default function NotFoundPage() {
  return (
    <ErrorPageLayout
      code="404"
      title="Página no encontrada"
      description="La ruta que intentas abrir no existe o fue movida. Revisa la URL o vuelve al inicio para seguir comprando."
      hint="Error 404 — recurso no disponible en el servidor."
      primaryHref="/"
      primaryLabel="Volver al inicio"
      secondaryHref="/productos"
      secondaryLabel="Ver catálogo"
    />
  )
}
