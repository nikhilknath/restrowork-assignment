import React from 'react'
import './globals.css'
import { getHeader, getFooter } from '@/lib/getGlobals'
import Header from '@/components/layouts/Header'
import Footer from '@/components/layouts/Footer'

export const metadata = {
  description: 'A blank template using Payload in a Next.js app.',
  title: 'Payload Blank Template',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props
  const locale = 'en'
  const header = await getHeader(locale)
  const footer = await getFooter(locale)
  return (
    <>
      {/* <Header data={header} />
      <main className="bg-gray-200">{children}</main>
      <Footer data={footer} /> */}
      <div className="min-h-screen flex flex-col">
        <Header data={header} />

        {/* Main content grows to fill space */}
        <main className="grow bg-gray-200">{children}</main>

        <Footer data={footer} />
      </div>
    </>
  )
}
