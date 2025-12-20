// src/components/blocks/Features.tsx
import Image from 'next/image'

type FeatureItem = {
  title: string
  description?: string
  icon?: {
    url: string
    alt?: string
  }
}

type FeaturesProps = {
  heading?: string
  items: FeatureItem[]
}

export function FeaturesBlock({ heading, items }: FeaturesProps) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {heading && <h2 className="text-3xl font-semibold text-center mb-12">{heading}</h2>}

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="p-6 border rounded-lg text-center hover:shadow-lg transition"
            >
              {item.icon?.url && (
                <div className="mx-auto mb-4 relative h-12 w-12">
                  <Image src={item.icon.url} alt={item.icon.alt || item.title} fill />
                </div>
              )}
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              {item.description && <p className="text-gray-600 text-sm">{item.description}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
