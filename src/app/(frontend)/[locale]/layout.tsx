import { notFound } from 'next/navigation'
import Header from '@/components/layouts/Header'
import Footer from '@/components/layouts/Footer'
import { getHeader, getFooter } from '@/lib/getGlobals'
import './globals.css'

const locales = ['en', 'hi']

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  const { locale } = await params

  if (!locales.includes(locale)) {
    notFound()
  }

  const header = await getHeader(locale)
  const footer = await getFooter(locale)

  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <Header data={header} locale={locale} />

          <main className="grow bg-gray-200">{children}</main>

          <Footer data={footer} locale={locale} />
        </div>
      </body>
    </html>
  )
}
