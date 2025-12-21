// src/components/blocks/Features.tsx
import Image from 'next/image'
import { CTABlock } from '@/components/blocks/Button'
type FeatureItem = {
  title: string
  currentPrice?: string
  discountedPrice?: string
  productImage?: {
    url: string
    alt?: string
  }
}

type FeaturesProps = {
  heading?: string
  items: FeatureItem[]
}

export function FeaturesBlock({ heading, items }: FeaturesProps) {
  console.log('### items====>', items)

  return (
    <section>
      <div className="flex flex-wrap gap-10 p-10 justify-center">
        {items?.map((item, index) => (
          <div
            key={index}
            className="p-10 px-20 bg-white
     border-2 border-gray-100 rounded-lg hover:shadow-lg flex flex-col items-center"
          >
            {item?.productImage?.url && (
              <Image
                src={item.productImage.url}
                height={200}
                width={200}
                alt={item.productImage.alt || item.title}
              />
            )}
            <p className="font-semibold">{item?.title}</p>
            <p>{item?.currentPrice}</p>
            <CTABlock buttonText="Add to cart +" buttonSize="sm" buttonType="primary" />
          </div>
        ))}
      </div>
    </section>
  )
}
