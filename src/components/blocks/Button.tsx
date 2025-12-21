'use client'

import Link from 'next/link'
import clsx from 'clsx'
import { useMemo } from 'react'

type ButtonType = 'primary' | 'secondary' | 'link'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = {
  buttonText: string
  buttonLink?: string
  buttonType?: ButtonType
  buttonSize?: ButtonSize
  locale?: string
}

export function CTABlock({
  buttonText,
  buttonLink,
  buttonType = 'primary',
  buttonSize = 'md',
  locale,
}: ButtonProps) {
  const memoisedLocale = useMemo(() => {
    if (locale) return locale
  }, [locale])
  const baseClasses =
    'inline-flex items-center justify-center font-semibold rounded-lg transition-colors duration-200'

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  const typeClasses = {
    primary: 'bg-black text-white hover:bg-white hover:text-black border-black border-[2px]',
    secondary: 'border border-black border-[2px] hover:bg-black hover:text-white text-black',
    link: 'text-blue-600 hover:text-blue-800 underline-offset-4 hover:underline',
  }

  const className = clsx(baseClasses, sizeClasses[buttonSize], typeClasses[buttonType])

  const content = <span>{buttonText}</span>

  console.log('### locale in button==>', locale)

  console.log('## BUTTON URL----->', `/${locale}${buttonLink}`)

  return (
    <>
      <div className="pt-4 flex justify-center">
        {buttonLink ? (
          <Link href={`/${locale}/${buttonLink}`} className={className}>
            {content}
          </Link>
        ) : (
          <button className={className}>{content}</button>
        )}
      </div>
      <style jsx>{`
        button,
        link {
          cursor: pointer;
        }
      `}</style>
    </>
  )
}
