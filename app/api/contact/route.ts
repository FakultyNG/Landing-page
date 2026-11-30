import { NextResponse } from 'next/server'

const categoryLabels: Record<string, string> = {
    account: 'Account support',
    payment: 'Payment or transaction',
    technical: 'Playback or technical issue',
    content: 'Content question',
    partnership: 'Business or partnership',
    press: 'Press and media',
    other: 'Other',
}

type ContactPayload = {
    name?: unknown
    email?: unknown
    category?: unknown
    subject?: unknown
    message?: unknown
    website?: unknown
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
    const payload = await request.json().catch(() => null) as ContactPayload | null

    if (!payload) return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
    if (payload.website) return NextResponse.json({ ok: true })

    const name = typeof payload.name === 'string' ? payload.name.trim() : ''
    const email = typeof payload.email === 'string' ? payload.email.trim() : ''
    const category = typeof payload.category === 'string' ? payload.category : ''
    const subject = typeof payload.subject === 'string' ? payload.subject.trim() : ''
    const message = typeof payload.message === 'string' ? payload.message.trim() : ''

    if (!name || name.length > 100 || !emailPattern.test(email) || email.length > 160 || !categoryLabels[category] || !subject || subject.length > 140 || message.length < 10 || message.length > 4000) {
        return NextResponse.json({ error: 'Please complete all fields with valid information.' }, { status: 400 })
    }

    const apiKey = process.env.RESEND_API_KEY
    const fromEmail = process.env.CONTACT_FROM_EMAIL
    if (!apiKey || !fromEmail) {
        console.error('Contact form email delivery is not configured.')
        return NextResponse.json({ error: 'Email delivery is temporarily unavailable. Please email we@reeplay.app directly.' }, { status: 503 })
    }

    const emailResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            from: fromEmail,
            to: ['we@reeplay.app'],
            reply_to: email,
            subject: `[Reeplay ${categoryLabels[category]}] ${subject}`,
            text: `Name: ${name}\nEmail: ${email}\nCategory: ${categoryLabels[category]}\n\n${message}`,
        }),
    }).catch(() => null)

    if (!emailResponse?.ok) {
        console.error('Contact form delivery failed.', emailResponse?.status)
        return NextResponse.json({ error: 'We could not send your message. Please email we@reeplay.app directly.' }, { status: 502 })
    }

    return NextResponse.json({ ok: true })
}
