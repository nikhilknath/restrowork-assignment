import Link from 'next/link'
import { CTABlock } from '../blocks/Button'
export default function Header({ data }: any) {
  console.log('## header data--->', data)

  return (
    <header className="">
      <nav className="flex justify-between items-baseline px-10">
        <p className="font-bold">
          <Link href={'/home'}> {data?.logoText}</Link>
        </p>
        <ul className="flex gap-4">
          {data.navItems?.map((item: any, i: number) => (
            <li key={i} className="pb-2">
              <CTABlock
                buttonText={item.label}
                buttonLink={item?.url}
                buttonSize="sm"
                buttonType="primary"
              />
              {/* <Link href={item.url}>{item.label}</Link> */}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
