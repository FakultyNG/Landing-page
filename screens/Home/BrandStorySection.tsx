import Image from 'next/image'
import Link from 'next/link'
import Wrapper from '@/components/Wrapper'
import { manrope_500, manrope_600, montserrat_800 } from '@/configs/fonts'

function BrandStorySection() {
    return (
        <section className='bg-black py-16 sm:py-20 lg:py-28'>
            <Wrapper>
                <div className='mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16'>
                    <div>
                        <p className={`${manrope_600.className} text-xs font-semibold uppercase tracking-[0.24em] text-[#F69392] sm:text-sm`}>Our point of view</p>
                        <h2 className={`${montserrat_800.className} mt-4 max-w-[620px] text-3xl font-extrabold leading-tight text-gray_white sm:text-4xl lg:text-[46px]`}>Stories worth discovering deserve a place to be seen.</h2>
                        <p className={`${manrope_500.className} mt-6 max-w-[620px] text-sm leading-7 text-white_2 sm:text-base sm:leading-8`}>Reeplay exists to make remarkable African and Black entertainment easier to discover, access, and enjoy. Every experience is shaped around culture, connection, and the pleasure of finding something worth watching.</p>
                        <div className='mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center'>
                            <Link href='/support' className={`${manrope_600.className} inline-flex min-h-12 items-center justify-center rounded-full bg-bgRed px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d91d1c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bgRed sm:text-base`}>Contact Reeplay</Link>
                            <Link href='/support?category=partnership' className={`${manrope_600.className} text-sm font-semibold text-[#F69392] underline decoration-[#F69392]/40 underline-offset-8 hover:decoration-[#F69392] sm:text-base`}>Business and partnerships</Link>
                        </div>
                    </div>
                    <div className='relative'>
                        <div className='absolute -inset-4 rounded-[32px] bg-bgRed/10 blur-2xl' />
                        <Image src='/man-glasses.png' width={600} height={415} sizes='(max-width: 1024px) 100vw, 45vw' alt='A viewer enjoying Reeplay entertainment' className='relative aspect-[4/3] w-full rounded-[28px] object-cover' />
                    </div>
                </div>
            </Wrapper>
        </section>
    )
}

export default BrandStorySection
