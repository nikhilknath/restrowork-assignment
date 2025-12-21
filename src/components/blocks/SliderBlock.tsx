'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

type Slide = {
  image: {
    url: string
    alt?: string
  }
  description?: string
}

type Props = {
  slides: Slide[]
  autoPlay?: boolean
  interval?: number
}

export function SliderBlock({ slides, autoPlay = true, interval = 3000 }: Props) {
  const [current, setCurrent] = useState(0)
  console.log('slides===>', slides)

  useEffect(() => {
    if (!autoPlay) return

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, interval)

    return () => clearInterval(timer)
  }, [autoPlay, interval, slides.length])

  const slide = slides[current]

  return (
    <section className="max-w-4xl mx-auto py-12 text-center">
      <div className="w-full flex justify-center">
        <Image
          src={slide.image.url}
          alt={slide.image.alt || ''}
          // fill
          height={800}
          width={800}
          className="object-cover rounded-xl"
        />
      </div>

      {slide.description && <p className="mt-4 text-gray-700">{slide.description}</p>}

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 w-2 rounded-full ${i === current ? 'bg-black' : 'bg-gray-300'}`}
          />
        ))}
      </div>
    </section>
  )
}
