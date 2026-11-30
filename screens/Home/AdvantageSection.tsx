import Image from 'next/image'
import Wrapper from '@/components/Wrapper'
import { advantageData } from '@/configs/data'
import { manrope_500, manrope_600, montserrat_700, montserrat_800 } from '@/configs/fonts'

function AdvantageSection() {
    return (
        <section id='why-reeplay' className='scroll-mt-24 bg-white py-16 sm:py-20 lg:py-28'>
            <Wrapper>
                <div className='mx-auto max-w-[760px] text-center'>
                    <p className={`${manrope_600.className} text-xs font-semibold uppercase tracking-[0.24em] text-bgRed sm:text-sm`}>Why Reeplay</p>
                    <h2 className={`${montserrat_800.className} mt-4 text-3xl font-extrabold leading-tight text-black_1 sm:text-4xl lg:text-[46px]`}>Entertainment with intention</h2>
                    <p className={`${manrope_500.className} mx-auto mt-5 max-w-[650px] text-sm leading-7 text-black_2 sm:text-base`}>Reeplay makes culturally relevant entertainment easier to discover and more rewarding to experience.</p>
                </div>
                <div className='mx-auto mt-12 grid max-w-[1120px] gap-5 md:grid-cols-3 lg:mt-16 lg:gap-7'>
                    {advantageData.map((item) => (
                        <article key={item.title} className='rounded-[24px] border border-black/10 bg-[#F8F8F8] p-7 sm:p-8'>
                            <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm'>
                                <Image src={item.icon} width={32} height={32} alt='' className='h-8 w-8 object-contain' />
                            </div>
                            <h3 className={`${montserrat_700.className} mt-6 text-lg font-bold text-black_1 sm:text-xl`}>{item.title}</h3>
                            <p className={`${manrope_500.className} mt-3 text-sm leading-7 text-black_2 sm:text-base`}>{item.description}</p>
                        </article>
                    ))}
                </div>
            </Wrapper>
        </section>
    )
}

export default AdvantageSection
