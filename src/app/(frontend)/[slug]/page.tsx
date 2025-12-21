import type { Metadata } from 'next'
import { cache } from 'react'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'

/* ---------------------------------------------
   Cached fetcher (shared)
---------------------------------------------- */
const getPage = cache(async (slug: string, locale: string) => {
  const res = await fetch(
    `${process.env.PAYLOAD_URL}/api/pages?where[slug][equals]=${slug}&locale=${locale}`,
    {
      next: { revalidate: 60 }, // ISR
    },
  )

  if (!res.ok) {
    throw new Error('Failed to fetch page')
  }

  const data = await res.json()
  return data.docs?.[0] ?? null
})

/* ---------------------------------------------
   Generate static params (SSG)
---------------------------------------------- */
export async function generateStaticParams() {
  const locale = 'en'

  const res = await fetch(`${process.env.PAYLOAD_URL}/api/pages?locale=${locale}&limit=1000`, {
    cache: 'force-cache',
  })

  if (!res.ok) {
    throw new Error('Failed to fetch page slugs')
  }

  const data = await res.json()

  return data.docs.map((page: any) => ({
    slug: page.slug,
  }))
}

/* ---------------------------------------------
   Metadata (SEO)
---------------------------------------------- */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const locale = 'en'

  const page = await getPage(slug, locale)

  return {
    title: page?.seo?.metaTitle || page?.title,
    description: page?.seo?.metaDescription,
  }
}

/* ---------------------------------------------
   Page component
---------------------------------------------- */
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const locale = 'en'

  const page = await getPage(slug, locale)

  if (!page) {
    return <div>Page not found</div>
  }

  return (
    <main>
      <RenderBlocks blocks={page.layout} />
    </main>
  )
}
