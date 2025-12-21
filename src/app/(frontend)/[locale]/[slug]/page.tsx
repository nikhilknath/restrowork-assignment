import type { Metadata } from 'next'
import { cache } from 'react'
import { notFound } from 'next/navigation'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'

const locales = ['en', 'hi']

/* ---------------------------------------------
   Cached fetcher (SSG + ISR)
---------------------------------------------- */
const getPage = cache(async (slug: string, locale: string) => {
  const res = await fetch(
    `${process.env.PAYLOAD_URL}/api/pages?where[slug][equals]=${slug}&locale=${locale}`,
    {
      next: { revalidate: 60 },
    },
  )

  if (!res.ok) return null

  const data = await res.json()
  return data.docs?.[0] ?? null
})

/* ---------------------------------------------
   Static params (SSG per locale)
---------------------------------------------- */
export async function generateStaticParams() {
  const res = await fetch(`${process.env.PAYLOAD_URL}/api/pages?limit=1000`, {
    cache: 'force-cache',
  })

  const data = await res.json()

  const params: { locale: string; slug: string }[] = []

  for (const page of data.docs) {
    for (const locale of locales) {
      params.push({
        locale,
        slug: page.slug,
      })
    }
  }

  return params
}

/* ---------------------------------------------
   SEO metadata (localized)
---------------------------------------------- */
export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string }
}): Promise<Metadata> {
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
export default async function Page({ params }: { params: { locale: string; slug: string } }) {
  const { locale, slug } = await params

  if (!locales.includes(locale)) {
    notFound()
  }

  const page = await getPage(slug, locale)

  if (!page) {
    notFound()
  }

  return <RenderBlocks locale={locale} blocks={page.layout} />
}
