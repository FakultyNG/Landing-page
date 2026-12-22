'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion as m } from 'framer-motion'
import Carousel from '@/components/Carousel'
import Wrapper from '@/components/Wrapper'
import { manrope_500, manrope_600, montserrat_800 } from '@/configs/fonts'

const showcaseImages = [
    { src: '/night.png', alt: 'An evening entertainment experience' },
    { src: '/content-creators.png', alt: 'African storytellers creating entertainment' },
    { src: '/girls.png', alt: 'Friends enjoying entertainment together' },
    { src: '/lastPic.png', alt: 'A Reeplay entertainment moment' },
]

function HeroSection() {
    return (
        <main className='overflow-hidden bg-black pb-10 pt-4 sm:pb-14 lg:pb-20'>
            <Wrapper>
                <div className='mx-auto flex max-w-[980px] flex-col items-center py-10 text-center sm:py-14 lg:py-20'>
                    <m.p initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }} className={`${manrope_600.className} text-xs font-semibold uppercase tracking-[0.26em] text-[#F69392] sm:text-sm`}>
                        Entertainment, thoughtfully selected
                    </m.p>
                    <m.h1 initial={{ y: 36, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.65, delay: 0.1 }} className={`${montserrat_800.className} mt-5 text-[34px] font-extrabold leading-[1.08] text-gray_white sm:text-5xl lg:text-[64px]`}>
                        Black entertainment,<br className='hidden sm:block' /> curated for you.
                    </m.h1>
                    <m.p initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.2 }} className={`${manrope_500.className} mt-6 max-w-[720px] text-sm font-medium leading-7 text-white_2 sm:text-base sm:leading-8`}>
                        Discover carefully curated Black and African entertainment, from stories worth sharing to experiences worth remembering. Reeplay offers Black creators priority attention, another distribution channel, access to international audiences and more ways to earn directly from their work.
                    </m.p>
                    <m.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.55, delay: 0.3 }} className='mt-8 flex flex-col items-center gap-3 sm:flex-row'>
                        <Link href='#why-reeplay' className={`${manrope_600.className} inline-flex min-h-12 items-center justify-center rounded-full bg-bgRed px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d91d1c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bgRed sm:text-base`}>
                            Discover Reeplay
                            <Image src='/arrow-left.svg' width={15} height={11} alt='' className='ml-2 h-[11px] w-[15px] object-contain' />
                        </Link>
                        <Link href='/support' className={`${manrope_600.className} inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-8 py-3 text-sm font-semibold text-gray_white transition-colors hover:border-white/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base`}>
                            Contact us
                        </Link>
                    </m.div>
                </div>
            </Wrapper>

            <section aria-label='A glimpse of Reeplay' className='relative mx-auto h-[300px] w-full overflow-hidden sm:h-[390px] lg:h-[520px]'>
                <div aria-hidden='true' className='pointer-events-none absolute left-1/2 top-[-58px] z-20 h-[88px] w-[130%] -translate-x-1/2 rounded-[50%] bg-black sm:top-[-82px] sm:h-[128px] lg:top-[-142px] lg:h-[220px]' />
                <div className='embla pointer-events-none h-full w-full'>
                    <Carousel option={{ loop: true, align: 'center', dragFree: true }} delay={4500} replaceComponent={
                        <>
                            {showcaseImages.map((image) => (
                                <div key={image.src} className='embla__slide pr-3 sm:pr-5 lg:pr-10'>
                                    <Image src={image.src} alt={image.alt} width={540} height={432} sizes='(max-width: 440px) 88vw, (max-width: 640px) 72vw, 40vw' className='h-[300px] w-full object-cover sm:h-[390px] lg:h-[520px]' />
                                </div>
                            ))}
                        </>
                    } />
                </div>
                <div aria-hidden='true' className='pointer-events-none absolute bottom-[-42px] left-1/2 z-20 h-[76px] w-[130%] -translate-x-1/2 rounded-[50%] bg-black sm:bottom-[-62px] sm:h-[112px] lg:bottom-[-150px] lg:h-[220px]' />
            </section>
        </main>
    )
}

export default HeroSection
