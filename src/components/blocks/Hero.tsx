// src/components/blocks/Hero.tsx
import Image from 'next/image'

type HeroProps = {
  heading: string
  subheading?: string
  image?: {
    url: string
    alt?: string
  }
}

export function HeroBlock({ heading, subheading, image }: HeroProps) {
  return (
    <section className="py-20 bg-gray-300">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Text */}
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-green-400 p-2 inline-block italic">{heading}</span>
            </h1>

            {subheading && <p className="text-lg text-gray-600">{subheading}</p>}
          </div>

          {/* Image */}
          {image?.url && (
            <div className="relative w-full md:w-1/2 h-64 md:h-96">
              <Image
                src={image.url}
                alt={image.alt || heading}
                fill
                className="object-contain"
                priority
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
