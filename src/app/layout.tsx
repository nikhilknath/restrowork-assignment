export const metadata = {
  title: 'My Website',
  description: 'CMS powered website',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
