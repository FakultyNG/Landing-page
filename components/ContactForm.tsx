'use client'

import { FormEvent, useState } from 'react'
import { manrope_500, manrope_600 } from '@/configs/fonts'

const categories = [
    { value: 'account', label: 'Account support' },
    { value: 'payment', label: 'Payment or transaction' },
    { value: 'technical', label: 'Playback or technical issue' },
    { value: 'content', label: 'Content question' },
    { value: 'partnership', label: 'Business or partnership' },
    { value: 'press', label: 'Press and media' },
    { value: 'other', label: 'Other' },
]

type ContactFormProps = {
    initialCategory?: string
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

function ContactForm({ initialCategory }: ContactFormProps) {
    const validInitialCategory = categories.some((category) => category.value === initialCategory) ? initialCategory : 'account'
    const [status, setStatus] = useState<FormStatus>('idle')
    const [message, setMessage] = useState('')

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setStatus('submitting')
        setMessage('')

        const form = event.currentTarget
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(Object.fromEntries(new FormData(form))),
        }).catch(() => null)

        if (response?.ok) {
            form.reset()
            setStatus('success')
            setMessage('Thank you. Your message has been sent to the Reeplay team.')
            return
        }

        const result = response ? await response.json().catch(() => null) : null
        setStatus('error')
        setMessage(result?.error || 'We could not send your message. Please email we@reeplay.app directly.')
    }

    const fieldClass = `${manrope_500.className} mt-2 min-h-12 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-[#F69392] focus:ring-2 focus:ring-[#F69392]/20`

    return (
        <form onSubmit={handleSubmit} className='rounded-[24px] border border-white/10 bg-white/[0.05] p-5 sm:p-8'>
            <div className='grid gap-5 sm:grid-cols-2'>
                <label className={`${manrope_600.className} text-sm font-semibold text-gray_white`}>
                    Name
                    <input name='name' type='text' autoComplete='name' required maxLength={100} className={fieldClass} placeholder='Your name' />
                </label>
                <label className={`${manrope_600.className} text-sm font-semibold text-gray_white`}>
                    Email address
                    <input name='email' type='email' autoComplete='email' required maxLength={160} className={fieldClass} placeholder='you@example.com' />
                </label>
            </div>

            <label className={`${manrope_600.className} mt-5 block text-sm font-semibold text-gray_white`}>
                How can we help?
                <select name='category' defaultValue={validInitialCategory} className={fieldClass}>
                    {categories.map((category) => <option key={category.value} value={category.value} className='bg-black'>{category.label}</option>)}
                </select>
            </label>

            <label className={`${manrope_600.className} mt-5 block text-sm font-semibold text-gray_white`}>
                Subject
                <input name='subject' type='text' required maxLength={140} className={fieldClass} placeholder='A short summary' />
            </label>

            <label className={`${manrope_600.className} mt-5 block text-sm font-semibold text-gray_white`}>
                Message
                <textarea name='message' required minLength={10} maxLength={4000} rows={7} className={`${fieldClass} resize-y`} placeholder='Tell us what you need help with' />
            </label>

            <div className='hidden' aria-hidden='true'>
                <label>Website<input name='website' type='text' tabIndex={-1} autoComplete='off' /></label>
            </div>

            <div className='mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                <button type='submit' disabled={status === 'submitting'} className={`${manrope_600.className} inline-flex min-h-12 items-center justify-center rounded-full bg-bgRed px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d91d1c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bgRed disabled:cursor-not-allowed disabled:bg-grey_800 sm:text-base`}>
                    {status === 'submitting' ? 'Sending…' : 'Send message'}
                </button>
                <p className={`${manrope_500.className} text-xs leading-5 text-grey_800`}>Your details are used only to respond to this request.</p>
            </div>

            {message ? (
                <p role='status' aria-live='polite' className={`${manrope_500.className} mt-5 rounded-xl border px-4 py-3 text-sm leading-6 ${status === 'success' ? 'border-green-500/30 bg-green-500/10 text-green-200' : 'border-red-400/30 bg-red-400/10 text-red-200'}`}>
                    {message}
                </p>
            ) : null}
        </form>
    )
}

export default ContactForm
