import Image from 'next/image'
import Link from 'next/link'
import Navbar from './Navbar'
import Wrapper from './Wrapper'

function Header() {
    return (
        <header className='sticky top-0 z-50 border-b border-white/10 bg-black/95 backdrop-blur-md'>
            <Wrapper className='!py-3 sm:!py-4'>
                <div className='flex items-center justify-between gap-6'>
                    <Link href='/' aria-label='Reeplay home' className='shrink-0 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bgRed'>
                        <Image src='/logo.svg' alt='Reeplay' width={144} height={48} priority className='h-auto w-[104px] object-contain sm:w-[124px] lg:w-[138px]' />
                    </Link>
                    <Navbar />
                </div>
            </Wrapper>
        </header>
    )
}

export default Header
