'use client'

import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import type { EmblaOptionsType } from 'embla-carousel'

type CarouselProps = {
    delay: number
    replaceComponent: React.JSX.Element
    option?: EmblaOptionsType
}

function Carousel({ delay, option, replaceComponent }: CarouselProps) {
    const [emblaRef] = useEmblaCarousel(option, [
        Autoplay({ delay, stopOnInteraction: false, stopOnMouseEnter: true }),
    ])

    return (
        <div className='embla__viewport' ref={emblaRef}>
            <div className='flex'>{replaceComponent}</div>
        </div>
    )
}

export default Carousel
