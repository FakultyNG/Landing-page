import Image from 'next/image'
import Link from 'next/link'
import Wrapper from './Wrapper'
import { manrope_500, manrope_600, montserrat_700 } from '@/configs/fonts'

const footerGroups = [
    {
        title: 'Reeplay',
        links: [
            { label: 'About us', href: 'https://open.substack.com/pub/reeplay/p/about-reeplay?r=4tn22d&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true', external: true },
            { label: 'Journal', href: 'https://reeplay.substack.com', external: true },
        ],
    },
    {
        title: 'Support',
        links: [
            { label: 'Contact support', href: '/support' },
            { label: 'Payments & refunds', href: 'https://reeplay.substack.com/p/reeplay-payments-and-refund-policy', external: true },
        ],
    },
    {
        title: 'Legal',
        links: [
            { label: 'Terms & conditions', href: 'https://open.substack.com/pub/reeplay/p/terms-and-conditions?r=4tn22d&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true', external: true },
            { label: 'Privacy policy', href: 'https://open.substack.com/pub/reeplay/p/privacy-policy?r=4tn22d&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true', external: true },
        ],
    },
]

const socialLinks = [
    { label: 'Instagram', href: 'https://instagram.com/reeplayapp', icon: '/insta.svg' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/reeplayinc/', icon: '/linkedIn.svg' },
    { label: 'Facebook', href: 'https://facebook.com/reeplayapp', icon: '/fb.svg' },
    { label: 'X', href: 'https://twitter.com/reeplayapp', icon: '/x.svg' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@reeplayapp', icon: '/tiktok.svg' },
]

function Footer() {
    return (
        <footer className='border-t border-white/10 bg-black'>
            <Wrapper className='!pb-8 !pt-14 sm:!pt-16 lg:!pt-20'>
                <div className='grid gap-12 lg:grid-cols-[1.25fr_2fr] lg:gap-20'>
                    <div>
                        <Link href='/' aria-label='Reeplay home' className='inline-block rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bgRed'>
                            <Image src='/logo.svg' alt='Reeplay' width={144} height={48} className='h-auto w-[130px] object-contain' />
                        </Link>
                        <p className={`${manrope_500.className} mt-4 max-w-[320px] text-sm leading-7 text-white_2`}>African and Black entertainment, thoughtfully selected for discovery.</p>
                        <a href='mailto:we@reeplay.app' className={`${manrope_600.className} mt-5 inline-block text-sm text-[#F69392] hover:text-white`}>we@reeplay.app</a>
                    </div>

                    <div className='grid grid-cols-2 gap-9 sm:grid-cols-3'>
                        {footerGroups.map((group) => (
                            <div key={group.title}>
                                <h2 className={`${montserrat_700.className} text-sm font-bold text-gray_white`}>{group.title}</h2>
                                <ul className='mt-5 space-y-3'>
                                    {group.links.map((link) => (
                                        <li key={link.label}>
                                            <Link href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noreferrer' : undefined} className={`${manrope_500.className} text-sm text-grey_800 transition-colors hover:text-white focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bgRed`}>
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className='mt-12 flex flex-col gap-6 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between'>
                    <p className={`${manrope_500.className} text-xs leading-6 text-grey_800`}>© {new Date().getFullYear()} Reeplay Inc. All rights reserved.</p>
                    <div className='flex items-center gap-4'>
                        {socialLinks.map((social) => (
                            <a key={social.label} href={social.href} target='_blank' rel='noreferrer' aria-label={`Reeplay on ${social.label}`} className='flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-colors hover:border-white/35 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgRed'>
                                <Image src={social.icon} alt='' width={16} height={16} className='h-4 w-4 object-contain' />
                            </a>
                        ))}
                    </div>
                </div>
            </Wrapper>
        </footer>
    )
}

export default Footer
