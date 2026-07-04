'use client'

import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const CartDrawer = dynamic(() => import('@/components/cart/CartDrawer'), { ssr: false })

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAdmin = pathname.startsWith('/admin')
  const isAuth = pathname.startsWith('/auth')
  const isHome = pathname === '/'

  if (isAdmin) {
    return <>{children}</>
  }

  return (
    <>
      <Navbar />
      <main className={`flex-1 ${isHome ? '' : 'pt-16'}`}>{children}</main>
      {!isAuth && <Footer />}
      <CartDrawer />
    </>
  )
}
