// src/components/blocks/Testimonial.tsx
import Image from 'next/image'

type TestimonialItem = {
  quote: string
  author: string
  designation?: string
  avatar?: {
    url: string
    alt?: string
  }
}

type TestimonialProps = {
  heading?: string
  testimonials: TestimonialItem[]
}

export function TestimonialBlock({ heading, testimonials }: TestimonialProps) {
  return (
    <section className="py-20 bg-red-500">
      <div className="container mx-auto px-4">
        {heading && <h2 className="text-3xl font-semibold text-center mb-12">{heading}</h2>}

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div key={index} className="p-6 bg-white rounded-lg shadow">
              <p className="text-gray-700 italic mb-4">“{item.quote}”</p>

              <div className="flex items-center gap-3">
                {item.avatar?.url && (
                  <div className="relative w-10 h-10 rounded-full overflow-hidden">
                    <Image src={item.avatar.url} alt={item.avatar.alt || item.author} fill />
                  </div>
                )}
                <div>
                  <p className="font-semibold">{item.author}</p>
                  {item.designation && <p className="text-sm text-gray-500">{item.designation}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
