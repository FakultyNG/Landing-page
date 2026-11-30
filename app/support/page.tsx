import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import Wrapper from '@/components/Wrapper'
import { manrope_500, manrope_600, montserrat_800 } from '@/configs/fonts'

export const metadata: Metadata = {
    title: 'Contact Support',
    description: 'Contact the Reeplay team for account, payment, playback, content, media, or partnership support.',
    alternates: { canonical: '/support' },
}

type SupportPageProps = {
    searchParams: Promise<{ category?: string }>
}

export default async function SupportPage({ searchParams }: SupportPageProps) {
    const { category } = await searchParams

    return (
        <main className='bg-black py-12 sm:py-16 lg:py-24'>
            <Wrapper>
                <div className='mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16'>
                    <div>
                        <p className={`${manrope_600.className} text-xs font-semibold uppercase tracking-[0.24em] text-[#F69392] sm:text-sm`}>Contact Reeplay</p>
                        <h1 className={`${montserrat_800.className} mt-4 text-4xl font-extrabold leading-tight text-gray_white sm:text-5xl lg:text-[54px]`}>How can we help?</h1>
                        <p className={`${manrope_500.className} mt-6 max-w-[470px] text-sm leading-7 text-white_2 sm:text-base sm:leading-8`}>Tell us what you need and your message will be routed to the right Reeplay team.</p>
                        <div className='mt-8 border-l-2 border-bgRed pl-5'>
                            <p className={`${manrope_500.className} text-sm leading-7 text-grey_800`}>Prefer email?</p>
                            <a href='mailto:we@reeplay.app' className={`${manrope_600.className} mt-1 inline-block text-base font-semibold text-[#F69392] hover:text-white`}>we@reeplay.app</a>
                        </div>
                    </div>
                    <ContactForm initialCategory={category} />
                </div>
            </Wrapper>
        </main>
    )
}
