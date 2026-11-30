import Link from 'next/link'
import Wrapper from '@/components/Wrapper'
import { manrope_500, manrope_600, montserrat_800 } from '@/configs/fonts'

export default function NotFound() {
    return (
        <main className='flex min-h-[62vh] items-center bg-black py-20 text-center'>
            <Wrapper>
                <p className={`${manrope_600.className} text-sm uppercase tracking-[0.24em] text-[#F69392]`}>404</p>
                <h1 className={`${montserrat_800.className} mt-4 text-4xl font-extrabold text-gray_white sm:text-5xl`}>This page could not be found.</h1>
                <p className={`${manrope_500.className} mx-auto mt-5 max-w-[520px] text-sm leading-7 text-white_2 sm:text-base`}>The page may have moved, or the link may no longer be available.</p>
                <Link href='/' className={`${manrope_600.className} mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-bgRed px-8 py-3 text-sm font-semibold text-white hover:bg-[#d91d1c]`}>Return home</Link>
            </Wrapper>
        </main>
    )
}
