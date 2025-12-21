export async function getHeader(locale: string) {
  const res = await fetch(`${process.env.PAYLOAD_URL}/api/globals/header?locale=${locale}`, {
    next: { revalidate: 300 },
  })
  return res.json()
}

export async function getFooter(locale: string) {
  const res = await fetch(`${process.env.PAYLOAD_URL}/api/globals/footer?locale=${locale}`, {
    next: { revalidate: 300 },
  })
  return res.json()
}
