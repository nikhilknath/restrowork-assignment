'use client'

import { useMemo, useState } from 'react'
import { CTABlock } from './Button'

type Props = {
  heading: string
  description?: string
  submitButtonText: string
  successMessage: string
}

type FormData = {
  name: string
  email: string
  message: string
}

type FormErrors = {
  [key in keyof FormData]?: string
}

export function ContactFormBlock({
  heading,
  description,
  submitButtonText,
  successMessage,
}: Props) {
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})

  const hasErrorsOrEmpty = useMemo(() => {
    const hasErrors = Object.values(errors).some((error) => !!error)

    const hasEmptyFields = Object.values(formData).some((value) => !value.trim())

    return hasErrors || hasEmptyFields
  }, [errors, formData])

  const validateField = (name: keyof FormData, value: string): string | null => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Please enter your name'
        if (value.length < 2) return 'Name must be at least 2 characters'
        return null
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!value.trim()) return 'Please enter your email'
        if (!emailRegex.test(value)) return 'Please enter a valid email'
        return null
      case 'message':
        if (!value.trim()) return 'Please enter a message'
        if (value.length < 5) return 'Message must be at least 5 characters'
        return null
      default:
        return null
    }
  }

  // Generic handleChange for any input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target

    setFormData((prev) => ({ ...prev, [name]: value }))

    const error = validateField(name as keyof FormData, value)
    setErrors((prev) => ({ ...prev, [name]: error || undefined }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const errorsFound: FormErrors = {}

    for (const fieldName of Object.keys(formData) as (keyof FormData)[]) {
      const fieldValue = formData[fieldName]
      const errorMessage = validateField(fieldName, fieldValue)

      if (errorMessage) {
        errorsFound[fieldName] = errorMessage
      }
    }

    // If we found any errors, show them and stop the form submission
    if (Object.keys(errorsFound).length > 0) {
      setErrors(errorsFound)
      setLoading(false)
      return
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_PAYLOAD_URL}/api/contact-submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) throw new Error('Failed to submit form')

      setSuccess(true)
      setFormData({ name: '', email: '', message: '' })
      setErrors({})
    } catch (err) {
      setErrors({ name: 'Something went wrong. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="max-w-xl mx-auto py-12">
      <h2 className="text-2xl font-bold">{heading}</h2>
      {description && <p className="mt-2 text-gray-600">{description}</p>}

      {success ? (
        <p className="mt-6 text-green-600 font-medium">{successMessage}</p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <input
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
            {errors.name && <p className="text-red-600 mt-1">{errors.name}</p>}
          </div>

          <div>
            <input
              name="email"
              type="text"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
            {errors.email && <p className="text-red-600 mt-1">{errors.email}</p>}
          </div>

          <div>
            <textarea
              name="message"
              placeholder="Message"
              rows={8}
              value={formData.message}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
            {errors.message && <p className="text-red-600 mt-1">{errors.message}</p>}
          </div>

          <CTABlock buttonText={loading ? 'Sending...' : submitButtonText} buttonType="primary" />
        </form>
      )}
      <style jsx>{`
        input,
        textarea {
          background-color: white;
        }
      `}</style>
    </section>
  )
}
