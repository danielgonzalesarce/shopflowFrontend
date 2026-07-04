'use client'

import dynamic from 'next/dynamic'

const HowItWorks = dynamic(() => import('./HowItWorks'))
const StatsBanner = dynamic(() => import('./StatsBanner'))
const Testimonials = dynamic(() => import('./Testimonials'))
const FaqSection = dynamic(() => import('./FaqSection'))
const NewsletterSection = dynamic(() => import('./NewsletterSection'))

export default function DeferredHomeSections() {
  return (
    <>
      <HowItWorks />
      <StatsBanner />
      <Testimonials />
      <FaqSection />
      <NewsletterSection />
    </>
  )
}
