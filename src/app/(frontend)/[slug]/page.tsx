import { RenderBlocks } from '@/components/blocks/RenderBlocks'

async function getPage(slug: string, locale: string) {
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
  return data.docs?.[0]
}

async function getAllSlugs() {
  const res = await fetch(`${process.env.PAYLOAD_URL}/api/pages?limit=100`, {
    cache: 'force-cache',
  })

  const data = await res.json()
  return data.docs.map((page: any) => ({
    slug: page.slug,
  }))
}

export async function generateStaticParams() {
  return await getAllSlugs()
}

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
