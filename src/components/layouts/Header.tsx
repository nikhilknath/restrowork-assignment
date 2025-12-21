import Link from 'next/link'
import { CTABlock } from '../blocks/Button'

type HeaderProps = {
  data: any
  locale: string
}

export default function Header({ data, locale }: HeaderProps) {
  console.log('locale===>', locale)

  return (
    <header>
      <nav className="flex justify-between items-baseline px-10">
        <p className="font-bold">
          <Link href={`/${locale}/home`}>{data?.logoText}</Link>
        </p>

        <ul className="flex gap-4">
          {data?.navItems?.map((item: any, i: number) => (
            <li key={i} className="pb-4">
              <CTABlock
                buttonText={item.label}
                buttonLink={item.url}
                buttonSize="sm"
                buttonType="primary"
                locale={locale}
              />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
