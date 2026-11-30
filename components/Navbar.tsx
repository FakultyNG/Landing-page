import Link from 'next/link'
import { manrope_600 } from '@/configs/fonts'

const navigation = [
    { label: 'Why Reeplay', href: '/#why-reeplay' },
    { label: 'Journal', href: 'https://reeplay.substack.com', external: true },
    { label: 'Support', href: '/support' },
]

function Navbar() {
    return (
        <nav aria-label='Main navigation'>
            <ul className='flex items-center gap-4 sm:gap-7'>
                {navigation.map((item) => (
                    <li key={item.label} className={item.label === 'Why Reeplay' ? 'hidden sm:block' : ''}>
                        <Link
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noreferrer' : undefined}
                            className={`${manrope_600.className} text-xs font-semibold text-white_2 transition-colors hover:text-[#F69392] focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bgRed sm:text-sm`}
                        >
                            {item.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Navbar
