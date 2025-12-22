// export const dynamicParams = true
// export const revalidate = 60 // Revalidate cached pages every 60 seconds (ISR)

import type { Metadata } from 'next'
import { cache } from 'react'
import { notFound } from 'next/navigation'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'

const locales = ['en', 'hi'] as const

type Params = {
  locale: string
  slug: string
}

/* ---------------------------------------------
   Cached fetcher (runtime + ISR)
---------------------------------------------- */
const getPage = cache(async (slug: string, locale: string) => {
  const res = await fetch(
    `${process.env.PAYLOAD_URL}/api/pages?where[slug][equals]=${slug}&locale=${locale}`,
    { next: { revalidate: 60 } },
  )

  if (!res.ok) return null

  const data = await res.json()
  return data.docs?.[0] ?? null
})

/* ---------------------------------------------
   SEO metadata (localized) - runs at request time or on revalidation
---------------------------------------------- */
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params

  const page = await getPage(slug, locale)

  if (!page) return {}

  return {
    title: page.seo?.metaTitle || page.title,
    description: page.seo?.metaDescription,
  }
}

/* ---------------------------------------------
   Page Component
---------------------------------------------- */
export default async function Page({ params }: { params: Promise<Params> }) {
  const { locale, slug }: any = await params

  if (!locales.includes(locale)) {
    notFound()
  }

  const page = await getPage(slug, locale)

  if (!page) {
    notFound()
  }

  return <RenderBlocks locale={locale} blocks={page.layout} />
}
