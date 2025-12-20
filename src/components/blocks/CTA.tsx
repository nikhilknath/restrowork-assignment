// src/components/blocks/CTA.tsx
'use client'
import Link from 'next/link'

type CTAProps = {
  buttonSize?: string
  buttonText: string
  buttonLink: string
}

export function CTABlock({ buttonText, buttonLink, buttonSize }: CTAProps) {
  return (
    <div className="pt-4 flex justify-center">
      <button className="text text-white font-semibold bg-black hover:bg-gray-800 cursor-pointer px-4 py-2 rounded-lg">
        {buttonText}
      </button>

      <style jsx>{``}</style>
    </div>
  )
}
