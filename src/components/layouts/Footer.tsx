import Link from 'next/link'

export default function Footer({ data, locale }: any) {
  return (
    <footer className="bg-white">
      <div className="max-w-6xl mx-auto p-4 text-sm">
        <p>{data.copyright}</p>
        <ul className="flex gap-4 mt-2">
          {data.links?.map((link: any, i: number) => (
            <li key={i}>
              <Link href={`/${locale}${link.url}`}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
