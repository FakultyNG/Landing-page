'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion as m } from 'framer-motion'
import Carousel from '@/components/Carousel'
import Wrapper from '@/components/Wrapper'
import { manrope_500, manrope_600, montserrat_800 } from '@/configs/fonts'

const showcaseImages = [
    { src: '/girls.png', alt: 'Friends enjoying entertainment together' },
    { src: '/night.png', alt: 'An evening entertainment experience' },
    { src: '/content-creators.png', alt: 'African storytellers creating entertainment' },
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
                        Discover carefully selected African and Black entertainment, from stories worth sharing to experiences worth remembering.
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

            <section aria-label='A glimpse of Reeplay' className='relative mx-auto max-w-[1600px] overflow-hidden py-4 sm:py-8'>
                <div className='pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-black to-transparent sm:w-28' />
                <div className='pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-black to-transparent sm:w-28' />
                <div className='embla pointer-events-none w-full'>
                    <Carousel option={{ loop: true, align: 'center', dragFree: true }} delay={4500} replaceComponent={
                        <>
                            {showcaseImages.map((image) => (
                                <div key={image.src} className='embla__slide px-2 sm:px-3'>
                                    <Image src={image.src} alt={image.alt} width={540} height={432} sizes='(max-width: 440px) 92vw, (max-width: 768px) 60vw, 40vw' className='h-[250px] w-full rounded-[24px] object-cover sm:h-[340px] lg:h-[420px]' />
                                </div>
                            ))}
                        </>
                    } />
                </div>
            </section>
        </main>
    )
}

export default HeroSection
