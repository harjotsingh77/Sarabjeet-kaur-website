'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from './ui/button'
import { ArrowUpRight, CheckCircle } from 'lucide-react'

const schema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.string().email('Enter a valid email.'),
  subject: z.string().min(3, 'Please enter a subject.'),
  message: z.string().min(20, 'Please add a little more detail.'),
})

type Form = z.infer<typeof schema>

export function ContactForm() {
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Form>({ resolver: zodResolver(schema) })

  return (
    <form
      onSubmit={handleSubmit(() => setSent(true))}
      className="space-y-6"
      noValidate
    >
      {sent ? (
        <div
          className="rounded-card border border-border bg-card p-8 lg:p-10 shadow-premium"
          role="status"
        >
          <CheckCircle className="mb-6 text-accent" size={32} />
          <h3 className="text-h3 text-ink">Thank you for reaching out.</h3>
          <p className="mt-4 text-body text-muted leading-relaxed">
            This portfolio is not yet connected to an email service. Please
            continue the conversation on LinkedIn for a prompt response.
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2">
            <Field label="Name" error={errors.name?.message}>
              <input
                {...register('name')}
                placeholder="Your full name"
              />
            </Field>
            <Field label="Email" error={errors.email?.message}>
              <input
                type="email"
                {...register('email')}
                placeholder="your@email.com"
              />
            </Field>
          </div>
          <Field label="Subject" error={errors.subject?.message}>
            <input
              {...register('subject')}
              placeholder="Collaboration, research enquiry, invited talk..."
            />
          </Field>
          <Field label="Message" error={errors.message?.message}>
            <textarea
              rows={5}
              {...register('message')}
              placeholder="Tell me about your proposal or enquiry..."
            />
          </Field>
          <Button type="submit" className="w-full sm:w-auto">
            Send Enquiry <ArrowUpRight size={17} />
          </Button>
        </>
      )}
    </form>
  )
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactElement
}) {
  return (
    <label className="block text-small font-semibold text-ink">
      {label}
      <div className="mt-3 [&>*]:w-full [&>*]:rounded-[16px] [&>*]:border [&>*]:border-border [&>*]:bg-bg [&>*]:px-5 [&>*]:py-4 [&>*]:text-small [&>*]:font-normal [&>*]:outline-none [&>*]:transition-all [&>*]:placeholder:text-muted/60 focus-within:[&>*]:border-accent focus-within:[&>*]:bg-card focus-within:[&>*]:ring-1 focus-within:[&>*]:ring-accent">
        {children}
      </div>
      {error && (
        <span className="mt-2 block text-xs font-semibold text-red-500">{error}</span>
      )}
    </label>
  )
}
