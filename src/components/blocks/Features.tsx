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
    // <section className="py-20">
    //   <div className="container mx-auto px-4">
    //     {heading && <h2 className="text-3xl font-semibold text-center mb-12">{heading}</h2>}

    //     <div className="grid md:grid-cols-3 gap-8">
    //       {items.map((item, index) => (
    //         <div
    //           key={index}
    //           className="p-6 border-black border-2 rounded-lg text-center hover:shadow-lg transition"
    //         >
    //           {item.icon?.url && (
    //             <div className="mx-auto mb-4 relative h-34 w-34">
    //               <Image src={item.icon.url} alt={item.icon.alt || item.title} fill />
    //             </div>
    //           )}
    //           <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
    //           {item.description && <p className="text-gray-600 text-sm">{item.description}</p>}
    //         </div>
    //       ))}
    //     </div>
    //   </div>
    // </section>
    <section>
      <div className="flex flex-wrap gap-4 p-10">
        {items?.map((item, index) => (
          <div
            key={index}
            className="p-10 px-20 bg-white
     border-2 border-black rounded-lg shadow-lg flex flex-col items-center"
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
