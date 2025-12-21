'use client'

import { useState } from 'react'

type Props = {
  heading: string
  description?: string
  submitButtonText: string
  successMessage: string
}

export function ContactFormBlock({
  heading,
  description,
  submitButtonText,
  successMessage,
}: Props) {
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)

    const payload = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      message: formData.get('message') as string,
    }

    try {
      console.log('##URL HIT===>', `${process.env.NEXT_PUBLIC_PAYLOAD_URL}/api/contact-submissions`)
      const res = await fetch(`${process.env.NEXT_PUBLIC_PAYLOAD_URL}/api/contact-submissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        throw new Error('Failed to submit form')
      }

      setSuccess(true)
      e.currentTarget.reset()
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <section className="max-w-xl mx-auto py-12">
        <h2 className="text-2xl font-bold">{heading}</h2>

        {description && <p className="mt-2 text-gray-600">{description}</p>}

        {success ? (
          <p className="mt-6 text-green-600 font-medium">{successMessage}</p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              name="name"
              required
              placeholder="Name"
              className="w-full border rounded-md px-3 py-2"
            />

            <input
              name="email"
              type="email"
              required
              placeholder="Email"
              className="w-full border rounded-md px-3 py-2"
            />

            <textarea
              name="message"
              required
              placeholder="Message"
              rows={8}
              className="w-full border rounded-md px-3 py-2"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-black text-white px-4 py-2 rounded-md disabled:opacity-50"
            >
              {loading ? 'Sending...' : submitButtonText}
            </button>

            {error && <p className="text-red-600">{error}</p>}
          </form>
        )}
      </section>
      <style jsx>{`
        input,
        textarea {
          background-color: white;
        }
      `}</style>
    </>
  )
}
